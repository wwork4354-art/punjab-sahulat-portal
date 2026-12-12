import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RawAnnouncement {
  titleEn?: string;
  titleUr?: string;
  categoryLabelEn?: string;
  categoryLabelUr?: string;
  dateLabel?: string;
  summaryEn?: string;
  summaryUr?: string;
  officialUrl?: string;
}

interface ParsedAnnouncement {
  id: string;
  titleEn: string;
  titleUr: string;
  categoryLabelEn: string;
  categoryLabelUr: string;
  dateLabel: string;
  summaryEn: string;
  summaryUr: string;
  officialUrl: string;
  officialDomain: string;
}

interface GroundingSource {
  title: string;
  uri: string;
}

function normalizeOfficialUrl(rawUrl?: string): { url: string; domain: string } {
  const candidate = (rawUrl || '').trim();
  if (!candidate) {
    return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
  }
  const withProto = /^https?:\/\//i.test(candidate)
    ? candidate
    : `https://${candidate}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
    }
    return {
      url: parsed.toString(),
      domain: parsed.hostname.replace(/^www\./, ''),
    };
  } catch {
    return { url: 'https://www.punjab.gov.pk', domain: 'punjab.gov.pk' };
  }
}

function safeExtractJsonArray(rawText: string): RawAnnouncement[] | null {
  if (!rawText || typeof rawText !== 'string') return null;

  const stripped = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```/g, '')
    .trim();

  const startIdx = stripped.indexOf('[');
  const endIdx = stripped.lastIndexOf(']');
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return null;
  }

  try {
    const parsed = JSON.parse(stripped.slice(startIdx, endIdx + 1));
    return Array.isArray(parsed) ? (parsed as RawAnnouncement[]) : null;
  } catch {
    return null;
  }
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/announcements/search', async (_req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured. Please check Settings > Secrets.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const todayLabel = new Date().toISOString().slice(0, 10);
      const prompt = [
        `Today's date is ${todayLabel}. Search the web for the latest official Pakistani Federal and Punjab Government relief schemes, subsidies, interest-free loans, BISP 8171, Nigehban Ramazan/Relief, Himmat Card, Kisan Card, Green Tractor Scheme, 9771 Petrol/Fuel relief, Maryam Ko Batayn, Roshan Gharana Solar Panels, CM Laptop Scheme, E-Bikes, and Sehat Insaf Card announcements.`,
        `Focus on currently active or newly announced official schemes and policy updates.`,
        `Return ONLY a valid JSON array of 4 to 6 objects with these exact keys:`,
        `- "titleEn": short clear title in English`,
        `- "titleUr": short clear title in simple Roman Urdu`,
        `- "categoryLabelEn": one of "Interest-Free Loans", "Cash & Rashan", "Fuel & Transport", "Energy & Agriculture", "Youth & Health"`,
        `- "categoryLabelUr": Roman Urdu label matching the category`,
        `- "dateLabel": date or status (e.g. "Active · ${todayLabel}" or announcement month/year)`,
        `- "summaryEn": concise 1-2 sentence summary in English including key benefit/eligibility`,
        `- "summaryUr": concise 1-2 sentence summary in simple natural Roman Urdu`,
        `- "officialUrl": official .gov.pk portal URL (or closest official government URL found in search)`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const rawText = response.text ?? '';
      const rawChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

      const sources: GroundingSource[] = [];
      const seenUris = new Set<string>();
      for (const chunk of rawChunks) {
        const uri = chunk.web?.uri;
        const title = chunk.web?.title;
        if (uri && !seenUris.has(uri)) {
          seenUris.add(uri);
          sources.push({ uri, title: title || uri });
        }
      }

      const parsedArray = safeExtractJsonArray(rawText);
      const nowStamp = Date.now();
      let announcements: ParsedAnnouncement[] = [];

      if (parsedArray && parsedArray.length > 0) {
        announcements = parsedArray
          .filter((item) => item && (item.titleEn || item.summaryEn))
          .slice(0, 6)
          .map((item, idx) => {
            const { url, domain } = normalizeOfficialUrl(item.officialUrl);
            return {
              id: `ai-${nowStamp}-${idx}`,
              titleEn: (item.titleEn || 'Government Scheme Update').trim(),
              titleUr: (
                item.titleUr ||
                item.titleEn ||
                'Sarkari Scheme Update'
              ).trim(),
              categoryLabelEn: (
                item.categoryLabelEn || 'Govt Announcement'
              ).trim(),
              categoryLabelUr: (
                item.categoryLabelUr ||
                item.categoryLabelEn ||
                'Sarkari Elan'
              ).trim(),
              dateLabel: (item.dateLabel || `Live · ${todayLabel}`).trim(),
              summaryEn: (item.summaryEn || '').trim(),
              summaryUr: (item.summaryUr || item.summaryEn || '').trim(),
              officialUrl: url,
              officialDomain: domain,
            };
          });
      } else if (rawText.trim()) {
        const firstGovSource =
          sources.find((s) => s.uri.includes('.gov.pk')) ?? sources[0];
        const { url, domain } = normalizeOfficialUrl(firstGovSource?.uri);
        const cleanedSummary = rawText
          .replace(/```json\s*/gi, '')
          .replace(/```/g, '')
          .slice(0, 420)
          .trim();

        announcements = [
          {
            id: `ai-${nowStamp}-0`,
            titleEn: 'Latest Pakistan & Punjab Govt Announcements',
            titleUr: 'Taza Pakistan aur Punjab Sarkari Elanat',
            categoryLabelEn: 'Live Search Summary',
            categoryLabelUr: 'Taza Search Khulasa',
            dateLabel: `Live · ${todayLabel}`,
            summaryEn: cleanedSummary,
            summaryUr: cleanedSummary,
            officialUrl: url,
            officialDomain: domain,
          },
        ];
      }

      res.json({
        announcements,
        sources: sources.slice(0, 8),
        searchedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to fetch live government announcements.';
      res.status(502).json({ error: message });
    }
  });

  // Always return JSON 404 for unknown /api routes rather than HTML
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Sahulat Portal server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
