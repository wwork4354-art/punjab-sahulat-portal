import { useEffect, useMemo, useState } from 'react';
import { AdminPolicyModal } from './components/AdminPolicyModal';
import { AlertsBanner } from './components/AlertsBanner';
import { AlertsModal } from './components/AlertsModal';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SchemeCard } from './components/SchemeCard';
import { SearchFilterBar } from './components/SearchFilterBar';
import { SmsCodeBuilder } from './components/SmsCodeBuilder';
import { TopBar } from './components/TopBar';
import { TrustAndSafetySection } from './components/TrustAndSafetySection';
import { ALERTS as INITIAL_ALERTS, SCHEMES as INITIAL_SCHEMES } from './data/schemes';
import { UI_COPY } from './data/uiCopy';
import type {
  AlertItem,
  CategoryId,
  GroundingSource,
  Language,
  SchemeItem,
} from './types/scheme';

const STORAGE_LANG_KEY = 'sahulat_portal_lang';
const STORAGE_SAVED_KEY = 'sahulat_portal_saved';
const STORAGE_DOCS_KEY = 'sahulat_portal_docs';
const STORAGE_CUSTOM_SCHEMES_KEY = 'sahulat_portal_custom_schemes';
const STORAGE_CUSTOM_ALERTS_KEY = 'sahulat_portal_custom_alerts';
const STORAGE_UNREAD_KEY = 'sahulat_portal_unread_count';

interface ApiSearchAnnouncement {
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

interface ApiSearchResponse {
  announcements?: ApiSearchAnnouncement[];
  sources?: GroundingSource[];
  searchedAt?: string;
  error?: string;
}

function getInitialPushPermission(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return window.Notification.permission;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'ur-roman' ? 'ur-roman' : 'en';
    } catch {
      return 'en';
    }
  });

  const [customSchemes, setCustomSchemes] = useState<SchemeItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_CUSTOM_SCHEMES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [customAlerts, setCustomAlerts] = useState<AlertItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_CUSTOM_ALERTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [aiAnnouncements, setAiAnnouncements] = useState<AlertItem[]>([]);
  const [aiSources, setAiSources] = useState<GroundingSource[]>([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiSearchError, setAiSearchError] = useState<string | null>(null);
  const [lastAiSearchTime, setLastAiSearchTime] = useState<string | null>(null);

  const [unreadCount, setUnreadCount] = useState<number>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_UNREAD_KEY);
      if (raw !== null) {
        const parsed = Number(raw);
        if (!Number.isNaN(parsed) && parsed >= 0) return parsed;
      }
      return INITIAL_ALERTS.filter((a) => a.isNew).length || 1;
    } catch {
      return 3;
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [checkedDocsMap, setCheckedDocsMap] = useState<Record<string, number[]>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_DOCS_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  const [pushPermission, setPushPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => getInitialPushPermission());

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [smsOnly, setSmsOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const [isAlertsModalOpen, setIsAlertsModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [highlightedSchemeId, setHighlightedSchemeId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const allSchemes = useMemo(
    () => [...customSchemes, ...INITIAL_SCHEMES],
    [customSchemes],
  );

  const allAlerts = useMemo(
    () => [...aiAnnouncements, ...customAlerts, ...INITIAL_ALERTS],
    [aiAnnouncements, customAlerts],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(checkedDocsMap));
    } catch {
      // Ignore
    }
  }, [checkedDocsMap]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CUSTOM_SCHEMES_KEY,
        JSON.stringify(customSchemes),
      );
    } catch {
      // Ignore
    }
  }, [customSchemes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_CUSTOM_ALERTS_KEY,
        JSON.stringify(customAlerts),
      );
    } catch {
      // Ignore
    }
  }, [customAlerts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_UNREAD_KEY, String(unreadCount));
    } catch {
      // Ignore
    }
  }, [unreadCount]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const triggerBrowserNotification = (title: string, body: string) => {
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      window.Notification.permission === 'granted'
    ) {
      try {
        new window.Notification(title, { body });
      } catch {
        // Ignore if blocked in embedded context
      }
    }
  };

  const handleRunAiSearch = async () => {
    if (isAiSearching) return;
    setIsAiSearching(true);
    setAiSearchError(null);

    try {
      const response = await fetch('/api/announcements/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang }),
      });

      const data = (await response.json()) as ApiSearchResponse;

      if (!response.ok) {
        throw new Error(
          data.error || `Request failed with status ${response.status}`,
        );
      }

      const items = data.announcements ?? [];
      const mappedAlerts: AlertItem[] = items.map((item) => ({
        id: item.id,
        isNew: true,
        isAiGrounded: true,
        date: {
          en: item.dateLabel,
          'ur-roman': item.dateLabel,
        },
        categoryLabel: {
          en: item.categoryLabelEn,
          'ur-roman': item.categoryLabelUr,
        },
        title: {
          en: item.titleEn,
          'ur-roman': item.titleUr,
        },
        detail: {
          en: item.summaryEn,
          'ur-roman': item.summaryUr,
        },
        externalUrl: item.officialUrl,
        externalDomain: item.officialDomain,
      }));

      if (mappedAlerts.length === 0) {
        setAiSearchError(UI_COPY[lang].aiSearch.emptyResult);
      } else {
        setAiAnnouncements(mappedAlerts);
        setAiSources(data.sources ?? []);
        setLastAiSearchTime(
          new Date(data.searchedAt || Date.now()).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        );
        setUnreadCount((prev) => prev + mappedAlerts.length);
        showToast(
          lang === 'en'
            ? `Found ${mappedAlerts.length} live government updates.`
            : `${mappedAlerts.length} taza sarkari elanat mil gaye.`,
        );
        triggerBrowserNotification(
          mappedAlerts[0].title[lang],
          mappedAlerts[0].detail[lang],
        );
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach live search.';
      setAiSearchError(message);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleRequestPushPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPushPermission('unsupported');
      return;
    }

    if (window.Notification.permission === 'granted') {
      setPushPermission('granted');
      triggerBrowserNotification(
        'Punjab & Pakistan Sahulat Portal',
        lang === 'en'
          ? 'Scheme alerts are active on this device.'
          : 'Nayi schemes ke alerts is device par chalu hain.',
      );
      showToast(
        lang === 'en'
          ? 'Scheme alerts are enabled on this browser.'
          : 'Is browser par scheme alerts chalu hain.',
      );
      return;
    }

    try {
      const result = await window.Notification.requestPermission();
      setPushPermission(result);
      if (result === 'granted') {
        triggerBrowserNotification(
          'Punjab & Pakistan Sahulat Portal',
          lang === 'en'
            ? 'You will now receive alerts for newly announced schemes.'
            : 'Ab aap ko nayi sarkari schemes ke alerts barwaqt mileinge.',
        );
        showToast(
          lang === 'en'
            ? 'New Scheme Alerts enabled!'
            : 'Nayi Schemes Ke Alerts chalu ho gaye!',
        );
      }
    } catch {
      setPushPermission(window.Notification.permission);
    }
  };

  const handleSendTestNotification = () => {
    const latest = allAlerts[0];
    if (!latest) return;
    triggerBrowserNotification(latest.title[lang], latest.detail[lang]);
    showToast(
      lang === 'en'
        ? 'Push alert triggered for latest scheme.'
        : 'Taza scheme ka alert bhej diya gaya.',
    );
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleDoc = (schemeId: string, docIndex: number) => {
    setCheckedDocsMap((prev) => {
      const existing = prev[schemeId] ?? [];
      const updated = existing.includes(docIndex)
        ? existing.filter((idx) => idx !== docIndex)
        : [...existing, docIndex];
      return { ...prev, [schemeId]: updated };
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSmsOnly(false);
    setSavedOnly(false);
  };

  const handleJumpToScheme = (schemeId?: string) => {
    if (!schemeId) return;
    handleResetFilters();
    setHighlightedSchemeId(schemeId);
    window.setTimeout(() => {
      const el = document.getElementById(`scheme-${schemeId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 70);
    window.setTimeout(() => {
      setHighlightedSchemeId((current) =>
        current === schemeId ? null : current,
      );
    }, 2600);
  };

  const handlePublishPolicy = (
    scheme: SchemeItem,
    alert: AlertItem,
    sendPush: boolean,
  ) => {
    setCustomSchemes((prev) => [scheme, ...prev]);
    setCustomAlerts((prev) => [alert, ...prev]);
    setUnreadCount((prev) => prev + 1);
    handleResetFilters();
    showToast(UI_COPY[lang].adminModal.publishedSuccess);

    if (sendPush) {
      triggerBrowserNotification(alert.title[lang], alert.detail[lang]);
    }
    handleJumpToScheme(scheme.id);
  };

  const handleRemoveCustomScheme = (id: string) => {
    setCustomSchemes((prev) => prev.filter((s) => s.id !== id));
    setCustomAlerts((prev) => prev.filter((a) => a.schemeId !== id));
  };

  const filteredSchemes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return allSchemes.filter((scheme) => {
      if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
        return false;
      }
      if (smsOnly && !scheme.smsConfig) {
        return false;
      }
      if (savedOnly && !savedIds.includes(scheme.id)) {
        return false;
      }
      if (!query) {
        return true;
      }

      const haystack = [
        scheme.title.en,
        scheme.title['ur-roman'],
        scheme.subtitle.en,
        scheme.subtitle['ur-roman'],
        scheme.authority.en,
        scheme.authority['ur-roman'],
        scheme.benefitSummary.en,
        scheme.benefitSummary['ur-roman'],
        scheme.smsConfig?.shortCode ?? '',
        scheme.helpline ?? '',
        ...scheme.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [allSchemes, searchQuery, selectedCategory, smsOnly, savedOnly, savedIds]);

  const copy = UI_COPY[lang];

  return (
    <div className="min-h-screen bg-[#F6F8F7] pb-16 text-[#111827] md:pb-10">
      <TopBar
        lang={lang}
        unreadCount={unreadCount}
        onOpenAlerts={() => {
          setIsAlertsModalOpen(true);
        }}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onResetAll={handleResetFilters}
      />

      <AlertsBanner
        lang={lang}
        onChangeLang={setLang}
        alerts={allAlerts}
        aiAnnouncements={aiAnnouncements}
        aiSources={aiSources}
        isAiSearching={isAiSearching}
        aiSearchError={aiSearchError}
        lastAiSearchTime={lastAiSearchTime}
        onRunAiSearch={handleRunAiSearch}
        pushPermission={pushPermission}
        onRequestPushPermission={handleRequestPushPermission}
        onOpenAllAlerts={() => setIsAlertsModalOpen(true)}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onJumpToScheme={handleJumpToScheme}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-16 z-50 rounded-xl border border-[#0B5D3B]/30 bg-[#0B5D3B] px-4 py-2.5 text-xs font-semibold text-white shadow-lg md:bottom-6"
        >
          {toastMessage}
        </div>
      )}

      <main>
        <HeroSection lang={lang} totalSchemes={allSchemes.length} />

        {/* Dedicated On-Device 9771 SMS Code Builder Section */}
        <section
          id="sms-builder"
          aria-label={copy.smsBuilder.heading}
          className="mx-auto max-w-6xl px-4 py-2 sm:px-6"
        >
          <SmsCodeBuilder lang={lang} />
        </section>

        <SearchFilterBar
          lang={lang}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          smsOnly={smsOnly}
          onToggleSmsOnly={() => {
            setSmsOnly((prev) => !prev);
            setSavedOnly(false);
          }}
          savedOnly={savedOnly}
          onToggleSavedOnly={() => {
            setSavedOnly((prev) => !prev);
            setSmsOnly(false);
          }}
          savedCount={savedIds.length}
          resultCount={filteredSchemes.length}
        />

        {/* Schemes Grid */}
        <section
          aria-label="Government schemes directory"
          className="mx-auto max-w-6xl px-4 py-2 sm:px-6"
        >
          {filteredSchemes.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
              {filteredSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  lang={lang}
                  isSaved={savedIds.includes(scheme.id)}
                  onToggleSave={handleToggleSave}
                  checkedDocs={checkedDocsMap[scheme.id] ?? []}
                  onToggleDoc={handleToggleDoc}
                  isHighlighted={highlightedSchemeId === scheme.id}
                  canRemoveCustom={isAdminUnlocked}
                  onRemoveCustom={handleRemoveCustomScheme}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center sm:p-12">
              <h3 className="text-lg font-bold text-stone-900">
                {copy.filters.emptyTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                {copy.filters.emptyBody}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl bg-[#0B5D3B] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#08472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D3B]"
              >
                {copy.filters.resetFilters}
              </button>
            </div>
          )}
        </section>

        <TrustAndSafetySection lang={lang} />
      </main>

      <footer className="mx-auto mt-4 max-w-6xl border-t border-stone-200 px-4 pt-6 pb-8 sm:px-6">
        <div className="flex flex-col justify-between gap-3 text-xs text-stone-600 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-stone-900">{copy.footer.title}</p>
            <p className="mt-1 max-w-2xl leading-relaxed">
              {copy.footer.disclaimer}
            </p>
          </div>
          <p className="shrink-0 font-mono font-medium text-[#0B5D3B]">
            {copy.footer.shortcodes}
          </p>
        </div>
      </footer>

      <MobileBottomNav
        lang={lang}
        smsOnly={smsOnly}
        unreadCount={unreadCount}
        onSelectAll={() => {
          handleResetFilters();
          document
            .getElementById('schemes-directory')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenSmsBuilder={() => {
          document
            .getElementById('sms-builder')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenAlerts={() => setIsAlertsModalOpen(true)}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      <AlertsModal
        isOpen={isAlertsModalOpen}
        lang={lang}
        alerts={allAlerts}
        aiSources={aiSources}
        isAiSearching={isAiSearching}
        onRunAiSearch={handleRunAiSearch}
        unreadCount={unreadCount}
        pushPermission={pushPermission}
        onRequestPushPermission={handleRequestPushPermission}
        onSendTestNotification={handleSendTestNotification}
        onMarkAllRead={() => setUnreadCount(0)}
        onClose={() => setIsAlertsModalOpen(false)}
        onJumpToScheme={handleJumpToScheme}
      />

      <AdminPolicyModal
        isOpen={isAdminModalOpen}
        lang={lang}
        isUnlocked={isAdminUnlocked}
        onUnlock={() => setIsAdminUnlocked(true)}
        onClose={() => setIsAdminModalOpen(false)}
        onPublish={handlePublishPolicy}
      />
    </div>
  );
}
