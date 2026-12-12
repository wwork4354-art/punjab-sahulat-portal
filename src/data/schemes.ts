import type { AlertItem, SchemeItem } from '../types/scheme';

export const ALERTS: AlertItem[] = [
  {
    id: 'alert-9771-petrol',
    schemeId: 'petrol-relief-9771',
    isNew: true,
    date: {
      en: 'Active Policy · Fuel & Transport',
      'ur-roman': 'Faal Policy · Fuel & Transport',
    },
    categoryLabel: {
      en: '9771 Petrol Relief',
      'ur-roman': '9771 Petrol Relief',
    },
    title: {
      en: '9771 Petrol Relief & E-Bike subsidies open — generate REG SMS locally with CNIC & Vehicle No',
      'ur-roman': '9771 Petrol Relief aur E-Bike subsidy jari — CNIC aur Gari No ke sath local REG SMS banayein',
    },
    detail: {
      en: 'Use the on-device 9771 SMS Code Builder to prepare your REG SMS string and launch your messaging app with zero server storage.',
      'ur-roman': '9771 SMS Code Builder se apna REG SMS phone par tayyar karein aur seedha Messages app se 9771 par bhejein.',
    },
    actionLabel: {
      en: 'Open 9771 Petrol Card',
      'ur-roman': '9771 Petrol Card Dekhein',
    },
  },
  {
    id: 'alert-kisan-tractor',
    schemeId: 'green-tractor-punjab',
    isNew: true,
    date: {
      en: 'Agriculture & Energy · Punjab',
      'ur-roman': 'Ziraat aur Tawanai · Punjab',
    },
    categoryLabel: {
      en: 'Energy & Agriculture',
      'ur-roman': 'Energy & Agriculture',
    },
    title: {
      en: 'CM Punjab Green Tractor Scheme (PKR 1M subsidy) & Kisan Card (8070) input loans active',
      'ur-roman': 'CM Green Tractor Scheme (10 lakh subsidy) aur Kisan Card (8070) bila-sood ziraat qarzay jari',
    },
    detail: {
      en: 'Verified farmers with 1–12.5 acres (Kisan Card) or 1–50 acres (Green Tractor) can apply via kisan.punjab.gov.pk and gts.punjab.gov.pk.',
      'ur-roman': '1 se 12.5 acre walay kisan Kisan Card (8070) aur 1 se 50 acre walay Green Tractor Scheme par online apply karein.',
    },
    actionLabel: {
      en: 'View Tractor Scheme',
      'ur-roman': 'Green Tractor Dekhein',
    },
  },
  {
    id: 'alert-bisp-himmat',
    schemeId: 'himmat-card-punjab',
    isNew: true,
    date: {
      en: 'Cash & Rashan · Punjab & Federal',
      'ur-roman': 'Cash & Rashan · Punjab aur Wifaq',
    },
    categoryLabel: {
      en: 'Cash & Rashan',
      'ur-roman': 'Cash & Rashan',
    },
    title: {
      en: 'BISP 8171 Kafalat, Nigehban Ramazan/Relief & Himmat Card PKR 10,500 quarterly disbursements live',
      'ur-roman': 'BISP 8171 Kafalat, Nigehban Rashan aur Himmat Card 10,500 seh-mahi imdad ki tasdeeq jari',
    },
    detail: {
      en: 'Check BISP status via 8171, verify PSER for Nigehban Relief, or confirm DPMIS registration for Himmat Card.',
      'ur-roman': '8171 par BISP status check karein, Nigehban ke liye PSER survey aur Himmat Card ke liye DPMIS tasdeeq karein.',
    },
    actionLabel: {
      en: 'View Cash & Rashan',
      'ur-roman': 'Cash & Rashan Dekhein',
    },
  },
  {
    id: 'alert-youth-health',
    schemeId: 'sehat-insaf-health-card',
    isNew: false,
    date: {
      en: 'Youth & Health · Punjab & Federal',
      'ur-roman': 'Youth & Sehat · Punjab aur Wifaq',
    },
    categoryLabel: {
      en: 'Youth & Health',
      'ur-roman': 'Youth & Health',
    },
    title: {
      en: 'Sehat Insaf Card (SMS 8500) PKR 1M hospitalization cover & CM Laptop merit portal open',
      'ur-roman': 'Sehat Insaf Card (SMS 8500) 10 lakh muft ilaj aur CM Laptop merit portal faal hain',
    },
    detail: {
      en: 'Send your CNIC to 8500 for Health Card verification or visit cmlaptophed.punjab.gov.pk for merit laptop enrollment.',
      'ur-roman': 'Sehat Card check karne ke liye 8500 par CNIC SMS karein ya cmlaptophed.punjab.gov.pk par apply karein.',
    },
    actionLabel: {
      en: 'View Sehat Insaf Card',
      'ur-roman': 'Sehat Card Dekhein',
    },
  },
];

export const SCHEMES: SchemeItem[] = [
  {
    id: 'asaan-karobar-finance',
    category: 'loans',
    scope: { en: 'Punjab Province', 'ur-roman': 'Suba Punjab' },
    authority: { en: 'PSIC & Bank of Punjab', 'ur-roman': 'PSIC aur Bank of Punjab' },
    title: {
      en: 'Asaan Karobar Finance & Asaan Karobar Card',
      'ur-roman': 'Asaan Karobar Finance aur Karobar Card',
    },
    subtitle: {
      en: 'Interest-free & low-markup business loans (PKR 100K to 30M) for startups, shops, freelancers & SMEs in Punjab.',
      'ur-roman': 'Punjab mein naye karobar, dukandaron, freelancers aur SMEs ke liye 1 lakh se 3 crore rupay tak bila-sood / kam markup qarza.',
    },
    benefitSummary: {
      en: '0% Markup Card up to PKR 1M · Loans up to 30M',
      'ur-roman': '10 Lakh Tak 0% Card · 3 Crore Tak Qarza',
    },
    statusText: {
      en: 'Open for Applications',
      'ur-roman': 'Darkhwastein Jari Hain',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Pakistani citizen aged 21–57 years residing in Punjab (CNIC Punjab address).',
        'ur-roman': 'Punjab ka rehaishi Pakistani shehri jis ki umar 21 se 57 saal ke darmiyan ho.',
      },
      {
        en: 'Owns a small/medium business, shop, skilled trade, or viable startup plan in Punjab.',
        'ur-roman': 'Punjab mein chhota/darmiyana karobar, dukan, hunar ya naye karobar ka plan rakhta ho.',
      },
      {
        en: 'Clean e-CIB credit history with no active bank loan defaults.',
        'ur-roman': 'Saaf bank/e-CIB record ho aur kisi bank ka defaulter na ho.',
      },
    ],
    documents: [
      {
        en: 'Valid CNIC & Punjab domicile / residence proof',
        'ur-roman': 'Asli CNIC aur Punjab rehaish / domicile ka saboot',
      },
      {
        en: 'FBR NTN registration (active tax filer or online registration)',
        'ur-roman': 'FBR NTN registration (tax filer ya portal par asaan indraj)',
      },
      {
        en: 'Business proof / shop rent agreement & 6-month bank statement',
        'ur-roman': 'Karobar ya dukan ka kiraya-nama aur 6 maah ki bank statement',
      },
    ],
    steps: [
      {
        en: 'Visit akf.punjab.gov.pk and choose Asaan Karobar Card (up to 1M) or Finance (up to 30M).',
        'ur-roman': 'Official portal akf.punjab.gov.pk kholein aur Karobar Card (10 lakh) ya Finance (3 crore) chunein.',
      },
      {
        en: 'Create your PITB account, upload business details, and pay the nominal processing fee.',
        'ur-roman': 'PITB account banayein, karobar ki tafseelat darj karein aur processing fee jama karwayein.',
      },
      {
        en: 'Complete Bank of Punjab & PSIC verification to receive card or loan disbursement.',
        'ur-roman': 'Bank of Punjab aur PSIC ki tasdeeq ke baad Karobar Card ya qarza mil jayega.',
      },
    ],
    helpline: '1786',
    officialPortalUrl: 'https://akf.punjab.gov.pk',
    officialPortalDomain: 'akf.punjab.gov.pk',
    keywords: ['asaan', 'karobar', 'loan', 'qarza', 'business', 'sme', 'bop', 'card'],
  },
  {
    id: 'apni-chhat-apna-ghar',
    category: 'loans',
    scope: { en: 'Punjab Province', 'ur-roman': 'Suba Punjab' },
    authority: { en: 'PHATA (Punjab Housing)', 'ur-roman': 'PHATA Punjab Housing' },
    title: {
      en: 'Apni Chhat Apna Ghar Housing Loan',
      'ur-roman': 'Apni Chhat Apna Ghar Qarza Scheme',
    },
    subtitle: {
      en: 'Interest-free home construction loans up to PKR 1.5 Million repayable in easy 9-year monthly installments.',
      'ur-roman': 'Apni zameen par ghar tameer karne ke liye 15 lakh rupay tak bila-sood qarza, asaan 9 saal ki mahana aqsaat mein.',
    },
    benefitSummary: {
      en: 'Up to PKR 1.5 Million · 0% Interest (9 Years)',
      'ur-roman': '15 Lakh Rupay Tak · 0% Sood (9 Saal)',
    },
    statusText: {
      en: 'Open for Applications',
      'ur-roman': 'Darkhwastein Khuli Hain',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Permanent resident of Punjab and head of nuclear family as per NADRA & PSER survey.',
        'ur-roman': 'Punjab ka mustaqil rehaishi aur NADRA / PSER ke mutabiq gharane ka sarbarah.',
      },
      {
        en: 'Sole owner of a residential plot: up to 5 Marla urban OR up to 10 Marla rural.',
        'ur-roman': 'Shehri ilaqay mein 5 Marla tak ya dehati ilaqay mein 10 Marla tak apni rehaishi zameen ka malik.',
      },
      {
        en: 'No prior house owned anywhere in Pakistan and clean financial record.',
        'ur-roman': 'Pakistan mein pehle se koi ghar naam na ho aur bank defaulter na ho.',
      },
    ],
    documents: [
      {
        en: 'Applicant CNIC + PSER survey registration number',
        'ur-roman': 'Darkhwast guzar ka CNIC aur PSER survey number',
      },
      {
        en: 'Verified Fard / Registry / Allotment letter of the plot',
        'ur-roman': 'Plot ki tasdeeq shuda Fard, Registry ya Allotment letter',
      },
      {
        en: 'Recent photograph & monthly household income statement',
        'ur-roman': 'Taza tasweer aur mahana aamdani ka bayan',
      },
    ],
    steps: [
      {
        en: 'Complete your PSER household survey, then visit acag.punjab.gov.pk.',
        'ur-roman': 'Pehle PSER survey mukammal karwayein, phir acag.punjab.gov.pk kholein.',
      },
      {
        en: 'Register with CNIC, fill the form, and upload your plot ownership Fard/Registry.',
        'ur-roman': 'CNIC se register karein, form bharein aur plot ki Fard ya Registry upload karein.',
      },
      {
        en: 'Track district balloting & plot inspection status on your ACAG dashboard.',
        'ur-roman': 'Portal dashboard par qurra-andazi aur muainay ka status check karein.',
      },
    ],
    helpline: '0800-09100',
    officialPortalUrl: 'https://acag.punjab.gov.pk',
    officialPortalDomain: 'acag.punjab.gov.pk',
    keywords: ['apni', 'chhat', 'ghar', 'housing', 'loan', 'qarza', 'phata', 'acag', 'marla'],
  },
  {
    id: 'bisp-8171-kafaalat',
    category: 'cash-rashan',
    scope: { en: 'All Pakistan (Federal)', 'ur-roman': 'Poora Pakistan (Wifaqi)' },
    authority: { en: 'Benazir Income Support Programme', 'ur-roman': 'BISP Wifaqi Hukumat' },
    title: {
      en: 'BISP 8171 Kafalat & Taleemi Wazaif',
      'ur-roman': 'BISP 8171 Kafalat aur Taleemi Wazaif',
    },
    subtitle: {
      en: 'Quarterly cash stipend, children school stipends & subsidized utility ration check via official 8171 portal.',
      'ur-roman': 'Seh-mahi naqad imdad, bachon ke liye Taleemi Wazaif aur sasta rashan check karne ki 8171 sahulat.',
    },
    benefitSummary: {
      en: 'Quarterly Cash Relief · SMS 8171',
      'ur-roman': 'Seh-Mahi Naqad Imdad · SMS 8171',
    },
    statusText: {
      en: 'Rolling Registration',
      'ur-roman': 'Musalsal Registration',
    },
    statusTone: 'rolling',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Low-income Pakistani households meeting the NSER Dynamic Survey PMT poverty threshold.',
        'ur-roman': 'Kam-aamdani Pakistani gharane jo NSER Dynamic Survey ke PMT miyar par pooray utrein.',
      },
      {
        en: 'Issued in the name of the female head of the household.',
        'ur-roman': 'Kafalat ki raqam gharane ki khatoon sarbarah ke naam par jari hoti hai.',
      },
      {
        en: 'School-going children (70%+ attendance) qualify for extra Taleemi Wazaif.',
        'ur-roman': 'School jane wale bachon (70% hazri) ko izafi Taleemi Wazaif miltay hain.',
      },
    ],
    documents: [
      {
        en: 'Female applicant original CNIC',
        'ur-roman': 'Khatoon darkhwast guzar ka asli CNIC',
      },
      {
        en: 'NADRA B-Form of school-going children',
        'ur-roman': 'Bachon ke NADRA B-Form',
      },
      {
        en: 'Latest electricity/gas bill for NSER dynamic survey counter',
        'ur-roman': 'NSER dynamic survey ke liye bijli ya gas ka bill',
      },
    ],
    steps: [
      {
        en: 'Send your 13-digit CNIC (without dashes) via SMS to 8171 or check online at 8171.bisp.gov.pk.',
        'ur-roman': 'Apna 13 hindsi CNIC baghair dash ke 8171 par SMS karein ya 8171.bisp.gov.pk kholein.',
      },
      {
        en: 'If marked "Survey Required", visit your Tehsil BISP Dynamic Registration Desk with documents.',
        'ur-roman': 'Agar "Survey Zaroori" likha aye to qareebi Tehsil BISP daftar mein kaghazat le kar jayein.',
      },
      {
        en: 'Collect quarterly cash via biometric ATM or designated camp site after 8171 confirmation.',
        'ur-roman': '8171 tasdeeq ke baad biometric ATM ya camp site se apni qist wasool karein.',
      },
    ],
    smsConfig: {
      shortCode: '8171',
      keyword: '',
      smsUri: 'sms:8171?body=',
      sampleBody: '3520212345671',
      instruction: {
        en: 'Opens SMS to 8171 — type your 13-digit CNIC without dashes and send.',
        'ur-roman': '8171 par SMS khulega — sirf apna 13 hindsi CNIC baghair dash ke likh kar bhejein.',
      },
    },
    officialPortalUrl: 'https://8171.bisp.gov.pk',
    officialPortalDomain: '8171.bisp.gov.pk',
    keywords: ['8171', 'bisp', 'kafalat', 'kafaalat', 'benazir', 'cash', 'rashan', 'wazaif'],
  },
  {
    id: 'nigehban-rashan-punjab',
    category: 'cash-rashan',
    scope: { en: 'Punjab Province', 'ur-roman': 'Suba Punjab' },
    authority: { en: 'PSER & District Administration', 'ur-roman': 'PSER aur Zilayi Intizamiya' },
    title: {
      en: 'Nigehban Ramazan & Relief Rashan Program',
      'ur-roman': 'Nigehban Ramazan aur Relief Rashan Program',
    },
    subtitle: {
      en: 'Doorstep ration hampers and seasonal Ramazan cash/food relief packages distributed to PSER-verified households.',
      'ur-roman': 'PSER mein tasdeeq shuda gharanon ko ghar ki dehleez par Ramazan rashan hampers aur cash/food relief.',
    },
    benefitSummary: {
      en: 'Free Ration Hampers / Relief · PSER Based',
      'ur-roman': 'Muft Rashan aur Imdad · PSER Record Par',
    },
    statusText: {
      en: 'PSER Survey Open',
      'ur-roman': 'PSER Survey Jari Hai',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Permanent resident of Punjab registered in the Punjab Socio-Economic Registry (PSER).',
        'ur-roman': 'Punjab ka rehaishi jis ka indraj Punjab Socio-Economic Registry (PSER) mein mukammal ho.',
      },
      {
        en: 'Low-income family earning under PKR 60,000/month with PMT poverty score below cutoff.',
        'ur-roman': 'Gharane ki mahana aamdani 60,000 rupay se kam aur PMT score muqarrar had se kam ho.',
      },
      {
        en: 'No family member serving in senior government grades or owning commercial property/4-wheelers.',
        'ur-roman': 'Gharane ka koi fard bara sarkari afsar na ho aur na hi gari ya tijarti jaidad ka malik ho.',
      },
    ],
    documents: [
      {
        en: 'Head of family original CNIC',
        'ur-roman': 'Ghar ke sarbarah ka asli CNIC',
      },
      {
        en: 'PSER registration receipt / mobile number linked to CNIC',
        'ur-roman': 'PSER registration raseed aur CNIC se link mobile number',
      },
      {
        en: 'Electricity & gas meter reference numbers for household verification',
        'ur-roman': 'Gharane ki tasdeeq ke liye bijli aur gas bill reference number',
      },
    ],
    steps: [
      {
        en: 'Register or update your household data online at pser.punjab.gov.pk or via Union Council PSER center.',
        'ur-roman': 'pser.punjab.gov.pk par online ya qareebi Union Council mein apna PSER survey darj karwayein.',
      },
      {
        en: 'Eligible families are automatically shortlisted without middlemen or registration fees.',
        'ur-roman': 'Mustahiq gharanon ka intekhab khud-ba-khud baghair kisi sifarish ya fees ke hota hai.',
      },
      {
        en: 'If missed despite eligibility, call 1000 (Maryam Ko Batayn) for immediate re-verification.',
        'ur-roman': 'Agar ahliyat ke bawajood naam na aye to 1000 par call karke dobara tasdeeq karwayein.',
      },
    ],
    helpline: '1000',
    officialPortalUrl: 'https://pser.punjab.gov.pk',
    officialPortalDomain: 'pser.punjab.gov.pk',
    keywords: ['nigehban', 'rashan', 'ration', 'pser', 'atta', 'ramazan', 'cash', 'punjab'],
  },
  {
    id: 'himmat-card-punjab',
    category: 'cash-rashan',
    scope: { en: 'Punjab Province', 'ur-roman': 'Suba Punjab' },
    authority: { en: 'Social Welfare & Bait-ul-Maal Punjab', 'ur-roman': 'Mehkma Social Welfare Punjab' },
    title: {
      en: 'Punjab Himmat Card (PKR 10,500 Stipend)',
      'ur-roman': 'Punjab Himmat Card (10,500 Seh-Mahi Wazifa)',
    },
    subtitle: {
      en: 'Dedicated Bank of Punjab ATM card providing PKR 10,500 every quarter plus assistive devices for Persons with Disabilities.',
      'ur-roman': 'Mazoor afrad ke liye Bank of Punjab ATM card jis ke zariye har 3 maah baad 10,500 rupay naqad aur sahulat aalat miltay hain.',
    },
    benefitSummary: {
      en: 'PKR 10,500 Quarterly Cash · BoP ATM Card',
      'ur-roman': '10,500 Rupay Har 3 Maah · BoP ATM Card',
    },
    statusText: {
      en: 'Open · DPMIS Verification',
      'ur-roman': 'Jari · DPMIS Tasdeeq',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Resident of Punjab certified as a Person with Disability (unable to work) by the District Disability Assessment Board.',
        'ur-roman': 'Punjab ka rehaishi jis ke paas District Disability Board ka mazoori certificate (Special CNIC) ho.',
      },
      {
        en: 'Registered in the Disabled Persons Management Information System (DPMIS) and PSER survey.',
        'ur-roman': 'DPMIS aur PSER survey mein darj ho aur rozgar se qasir ho.',
      },
      {
        en: 'Not receiving any other regular government pension or monthly welfare salary.',
        'ur-roman': 'Kisi aur sarkari pension ya mahana tankhwah ka mustahiq na ho.',
      },
    ],
    documents: [
      {
        en: 'NADRA Special CNIC (with wheelchair/disability symbol) or CRC B-Form',
        'ur-roman': 'NADRA ka makhsoos mazoori wala CNIC ya B-Form',
      },
      {
        en: 'District Assessment Board Disability Certificate',
        'ur-roman': 'Zilayi Medical Board ka Disability Certificate',
      },
      {
        en: 'PSER household registration & active mobile number',
        'ur-roman': 'PSER gharana indraj aur active mobile number',
      },
    ],
    steps: [
      {
        en: 'Ensure your disability certificate is entered in DPMIS via your District Social Welfare Office or dpmis.punjab.gov.pk.',
        'ur-roman': 'Apne zilayi Social Welfare daftar ya dpmis.punjab.gov.pk par mazoori certificate ka indraj karwayein.',
      },
      {
        en: 'Complete biometric verification at the Social Welfare / Bank of Punjab desk once SMS alert arrives.',
        'ur-roman': 'SMS milne par Social Welfare ya Bank of Punjab desk par biometric tasdeeq mukammal karein.',
      },
      {
        en: 'Receive your Himmat Card ATM and withdraw PKR 10,500 every quarter.',
        'ur-roman': 'Apna Himmat Card ATM hasil karein aur har 3 maah baad 10,500 rupay nikalwayein.',
      },
    ],
    helpline: '1312',
    officialPortalUrl: 'https://dpmis.punjab.gov.pk',
    officialPortalDomain: 'dpmis.punjab.gov.pk',
    keywords: ['himmat', 'card', 'disability', '10500', 'social welfare', 'bop', 'cash', 'dpmis'],
  },
  {
    id: 'kisan-card-punjab',
    category: 'cash-rashan',
    scope: { en: 'Punjab Farmers', 'ur-roman': 'Punjab Kisan' },
    authority: { en: 'Agriculture Dept. & Bank of Punjab', 'ur-roman': 'Mehkma Ziraat aur Bank of Punjab' },
    title: {
      en: 'CM Punjab Kisan Card (Interest-Free Crop Card)',
      'ur-roman': 'CM Punjab Kisan Card (Bila-Sood Zarai Card)',
    },
    subtitle: {
      en: 'Up to PKR 150,000–300,000 per crop interest-free financing for seeds, fertilizers & pesticides via Bank of Punjab Kisan Card.',
      'ur-roman': 'Beej, khaad aur zarai adwiyaat khareedne ke liye har fasal par 1.5 se 3 lakh rupay tak bila-sood Bank of Punjab Kisan Card.',
    },
    benefitSummary: {
      en: 'Up to PKR 300,000/Crop · 0% Interest · SMS 8070',
      'ur-roman': '3 Lakh Tak Bila-Sood Zarai Qarza · SMS 8070',
    },
    statusText: {
      en: 'Open · SMS 8070 Active',
      'ur-roman': 'Faal · SMS 8070 Jari',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Farmer residing in Punjab owning 1 to 12.5 acres of agricultural land registered in PLRA (Arazi Record Center).',
        'ur-roman': 'Punjab ka kisan jo PLRA (Arazi Record Center) mein 1 se 12.5 acre zarai zameen ka malik ho.',
      },
      {
        en: 'SIM card registered on applicant CNIC and clean Bank of Punjab / financial record.',
        'ur-roman': 'Darkhwast guzar ke apne CNIC par register mobile SIM aur saaf bank record ho.',
      },
      {
        en: 'Verified through Agriculture Department Punjab biometric & land record check.',
        'ur-roman': 'Mehkma Ziraat Punjab ke zameen record aur biometric se tasdeeq shuda ho.',
      },
    ],
    documents: [
      {
        en: 'Original CNIC of farmer + registered personal mobile SIM',
        'ur-roman': 'Kisan ka asli CNIC aur apne naam register SIM',
      },
      {
        en: 'PLRA computerized Fard / land ownership record (1–12.5 acres)',
        'ur-roman': 'Arazi Record Center ki computerized Fard (1 se 12.5 acre)',
      },
      {
        en: 'Biometric verification at Tehsil Agriculture / BoP Kisan counter',
        'ur-roman': 'Tehsil Ziraat ya Bank of Punjab counter par biometric tasdeeq',
      },
    ],
    steps: [
      {
        en: 'Send SMS "PKC <space> your 13-digit CNIC" to 8070 from your own SIM or visit kisan.punjab.gov.pk.',
        'ur-roman': 'Apni SIM se "PKC <space> 13 hindsi CNIC" likh kar 8070 par SMS karein ya kisan.punjab.gov.pk dekhein.',
      },
      {
        en: 'Wait for PLRA land & NADRA verification SMS confirmation from 8070.',
        'ur-roman': '8070 se zameen aur NADRA ki tasdeeq ka jawabi SMS anay ka intezar karein.',
      },
      {
        en: 'Collect your Kisan Card from Tehsil Agriculture / Bank of Punjab center to buy subsidized fertilizers & seeds.',
        'ur-roman': 'Tehsil Ziraat ya Bank of Punjab se Kisan Card hasil karke dealer se beej aur khaad khareedein.',
      },
    ],
    smsConfig: {
      shortCode: '8070',
      keyword: 'PKC',
      smsUri: 'sms:8070?body=PKC ',
      sampleBody: 'PKC 3520212345671',
      instruction: {
        en: 'Opens SMS to 8070 with "PKC " pre-filled — add your 13-digit CNIC (no dashes) before sending.',
        'ur-roman': '8070 par "PKC " ke sath SMS khulega — apna 13 hindsi CNIC baghair dash ke likh kar bhejein.',
      },
    },
    helpline: '0800-17000',
    officialPortalUrl: 'https://kisan.punjab.gov.pk',
    officialPortalDomain: 'kisan.punjab.gov.pk',
    keywords: ['kisan', 'card', '8070', 'pkc', 'farmer', 'agriculture', 'seed', 'fertilizer', 'bop'],
  },
  {
    id: 'petrol-relief-9771',
    category: 'fuel-transport',
    scope: { en: 'Punjab / Pakistan Fuel Relief', 'ur-roman': 'Punjab / Pakistan Petrol Relief' },
    authority: { en: 'Govt Relief & Transport Wing', 'ur-roman': 'Sarkari Relief & Transport' },
    title: {
      en: '9771 Petrol Relief Scheme',
      'ur-roman': '9771 Petrol Relief Scheme',
    },
    subtitle: {
      en: 'Targeted monthly petrol subsidy for registered low-income motorcycle riders, rickshaw drivers & deserving commuters.',
      'ur-roman': 'Mustahiq motorcycle sawaron, rickshaw drivers aur kam-aamdani gharanon ke liye mahana petrol subsidy.',
    },
    benefitSummary: {
      en: 'Direct Fuel Subsidy · SMS 9771',
      'ur-roman': 'Barah-e-Rast Petrol Subsidy · SMS 9771',
    },
    statusText: {
      en: 'SMS Verification Active',
      'ur-roman': 'SMS Tasdeeq Jari',
    },
    statusTone: 'verification',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Pakistani citizen with a valid 13-digit CNIC and mobile SIM registered in their own name.',
        'ur-roman': 'Pakistani shehri jis ke paas asli 13-hindsi CNIC aur apne naam par register SIM ho.',
      },
      {
        en: 'Registered 70cc–150cc motorcycle/rickshaw owner or low-income household verified in PSER / BISP.',
        'ur-roman': 'Registered 70cc–150cc bike/rickshaw malik ya PSER / BISP mein tasdeeq shuda kam-aamdani gharana.',
      },
      {
        en: 'Not a Grade-17+ government officer or high-bracket income tax filer.',
        'ur-roman': 'Grade-17 ya upar ka sarkari mulazim ya zyada aamdani wala tax filer na ho.',
      },
    ],
    documents: [
      {
        en: 'Original 13-digit CNIC (without dashes for SMS)',
        'ur-roman': 'Asli 13-hindsi CNIC (SMS ke liye baghair dash ke)',
      },
      {
        en: 'Motorcycle / Rickshaw Registration Plate Number (Excise record)',
        'ur-roman': 'Motorcycle ya Rickshaw ka Registration Number (Excise record)',
      },
      {
        en: 'Active SIM registered against applicant CNIC',
        'ur-roman': 'Darkhwast guzar ke apne CNIC par register active SIM',
      },
    ],
    steps: [
      {
        en: 'Use the interactive 9771 SMS Code Builder below: enter your CNIC, Vehicle No, and Date locally on your device.',
        'ur-roman': 'Neechay diye gaye 9771 SMS Code Builder mein apna CNIC, Gari Number aur Tareekh likhein.',
      },
      {
        en: 'Tap "Open SMS App & Send to 9771" to launch your phone Messages app with the exact REG string pre-filled.',
        'ur-roman': '"Messages App Kholein (9771)" button dabayein — tayyar shuda REG message khud khul jayega.',
      },
      {
        en: 'Send the SMS to 9771 and keep the confirmation reply for subsidized fuel disbursement.',
        'ur-roman': '9771 par SMS bhejein aur jawabi tasdeeqi message mehfooz rakhein.',
      },
    ],
    smsConfig: {
      shortCode: '9771',
      keyword: 'REG',
      smsUri: 'sms:9771?body=REG ',
      sampleBody: 'REG 3520212345671 LEA-4821 2026-12-12',
      supportsVehicleBuilder: true,
      instruction: {
        en: 'Build your exact REG <CNIC> <Vehicle No> <Date> SMS locally below — zero data leaves your phone.',
        'ur-roman': 'Apna mukammal REG <CNIC> <Vehicle No> <Date> SMS neechay khud banayein — koi data server par nahi jata.',
      },
    },
    officialPortalUrl: 'https://www.punjab.gov.pk',
    officialPortalDomain: 'punjab.gov.pk',
    keywords: ['9771', 'petrol', 'fuel', 'diesel', 'subsidy', 'bike', 'rickshaw', 'sms', 'reg'],
  },
  {
    id: 'maryam-ko-batayn-1000',
    category: 'fuel-transport',
    scope: { en: 'Punjab Province', 'ur-roman': 'Suba Punjab' },
    authority: { en: 'CM Punjab Relief & PSER', 'ur-roman': 'Wazir-e-Ala Punjab Relief' },
    title: {
      en: 'Maryam Ko Batayn (Helpline 1000)',
      'ur-roman': 'Maryam Ko Batayn (Helpline 1000)',
    },
    subtitle: {
      en: 'Direct citizen helpline (1000) & portal for fuel/inflation relief appeals, emergency rashan & missed household verification.',
      'ur-roman': 'Mehangai/fuel relief appeals, hangami rashan aur gharana tasdeeq ke liye barah-e-rast Helpline 1000 aur portal.',
    },
    benefitSummary: {
      en: 'Direct Relief & Appeal · Call 1000',
      'ur-roman': 'Barah-e-Rast Madad aur Appeal · Call 1000',
    },
    statusText: {
      en: 'Open · 24/7 Helpline',
      'ur-roman': 'Faal · 24 Ghantay Helpline',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Punjab resident facing urgent hardship or missed during petrol/rashan relief verification.',
        'ur-roman': 'Punjab ka rehaishi jo shaded pareshani mein ho ya relief list mein shamil na ho saka ho.',
      },
      {
        en: 'Monthly household income below PKR 60,000 (widows, daily wagers & elders prioritized).',
        'ur-roman': 'Mahana aamdani 60,000 rupay se kam ho (bewa, mazdoor aur buzurgon ko tarjeeh).',
      },
      {
        en: 'PSER household registration completed or requested via Union Council / portal.',
        'ur-roman': 'PSER gharana survey mein indraj mukammal ya darkhwast shuda ho.',
      },
    ],
    documents: [
      {
        en: 'Head of household CNIC & family B-Form details',
        'ur-roman': 'Ghar ke sarbarah ka CNIC aur bachon ke B-Form ki maloomat',
      },
      {
        en: 'Recent electricity or gas utility bill reference number',
        'ur-roman': 'Bijli ya gas ke bill ka reference number',
      },
      {
        en: 'Active personal phone number for verification call',
        'ur-roman': 'Tasdeeqi call ke liye chalta hua mobile number',
      },
    ],
    steps: [
      {
        en: 'Update your household record in PSER at pser.punjab.gov.pk or your Union Council desk.',
        'ur-roman': 'Pehle pser.punjab.gov.pk ya Union Council mein apna PSER record darj karwayein.',
      },
      {
        en: 'Visit maryamkobatayn.punjab.gov.pk or dial 1000 to file a direct relief request.',
        'ur-roman': 'maryamkobatayn.punjab.gov.pk kholein ya 1000 par call karke madad ki darkhwast dein.',
      },
      {
        en: 'District teams verify PSER status within 48–72 hours for relief delivery.',
        'ur-roman': 'Zilayi team 48 se 72 ghanton mein tasdeeq karke imdad faraham karti hai.',
      },
    ],
    helpline: '1000',
    officialPortalUrl: 'https://maryamkobatayn.punjab.gov.pk',
    officialPortalDomain: 'maryamkobatayn.punjab.gov.pk',
    keywords: ['maryam', 'batayn', '1000', 'fuel', 'rashan', 'helpline', 'pser', 'relief'],
  },
  {
    id: 'cm-punjab-bikes',
    category: 'fuel-transport',
    scope: { en: 'Punjab Students', 'ur-roman': 'Punjab Talaba' },
    authority: { en: 'Transport Dept. & Bank of Punjab', 'ur-roman': 'Mehkma Transport aur Bank of Punjab' },
    title: {
      en: 'CM Punjab E-Bike & Petrol Bike Scheme',
      'ur-roman': 'CM Punjab E-Bike aur Petrol Bike Scheme',
    },
    subtitle: {
      en: 'Interest-free monthly installment electric and petrol motorcycles for male and female college/university students.',
      'ur-roman': 'Talaba aur talibaat ke liye bila-sood asaan mahana aqsaat par electric aur petrol motorcycles.',
    },
    benefitSummary: {
      en: '0% Markup Installments · Subsidized Downpayment',
      'ur-roman': '0% Sood Aqsaat · Sarkari Subsidy',
    },
    statusText: {
      en: 'Phase Rollout Active',
      'ur-roman': 'Agla Marhala Jari',
    },
    statusTone: 'rolling',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Regular student (18+ years) enrolled in a recognized college or university in Punjab.',
        'ur-roman': 'Punjab ke kisi tasdeeq shuda college ya university ka regular talib-ilm (18+ saal).',
      },
      {
        en: 'Holds a valid motorcycle Learner Permit or permanent Driving License.',
        'ur-roman': 'Motorcycle ka valid Learner Permit ya Driving License rakhta ho.',
      },
      {
        en: 'Dedicated quotas allocated for female students and electric bikes.',
        'ur-roman': 'Khawateen talibaat aur e-bikes ke liye alag makhsoos quota muqarrar hai.',
      },
    ],
    documents: [
      {
        en: 'Student CNIC & Motorcycle Driving License / Learner Permit',
        'ur-roman': 'Talib-ilm ka CNIC aur Driving License ya Learner Permit',
      },
      {
        en: 'Bonafide Student Certificate / Enrollment Proof',
        'ur-roman': 'College ya University ka Bonafide Student Certificate',
      },
      {
        en: 'Parent/Guardian CNIC & income declaration',
        'ur-roman': 'Walid ya sarbarah ka CNIC aur aamdani ka saboot',
      },
    ],
    steps: [
      {
        en: 'Visit bikes.punjab.gov.pk and register with CNIC and student email.',
        'ur-roman': 'bikes.punjab.gov.pk par jayein aur CNIC se register karein.',
      },
      {
        en: 'Select E-Bike or Petrol Bike, choose your city, and upload license and student ID.',
        'ur-roman': 'E-Bike ya Petrol Bike muntakhib karein aur driving license upload karein.',
      },
      {
        en: 'If selected in e-balloting, complete Bank of Punjab installment paperwork to collect your bike.',
        'ur-roman': 'Qurra-andazi mein naam anay par Bank of Punjab ke zariye bike hasil karein.',
      },
    ],
    officialPortalUrl: 'https://bikes.punjab.gov.pk',
    officialPortalDomain: 'bikes.punjab.gov.pk',
    keywords: ['bike', 'ebike', 'e-bike', 'motorcycle', 'student', 'youth', 'transport'],
  },
  {
    id: 'cm-solar-roshan-gharana',
    category: 'energy-agri',
    scope: { en: 'Punjab Domestic Consumers', 'ur-roman': 'Punjab Gharelu Sarifeen' },
    authority: { en: 'Energy Dept. Punjab (PPDB)', 'ur-roman': 'Mehkma Tawanai Punjab' },
    title: {
      en: 'Roshan Gharana Free Solar Panel Scheme',
      'ur-roman': 'Roshan Gharana Muft Solar Panel Scheme',
    },
    subtitle: {
      en: 'Free or subsidized rooftop solar panel systems (with inverter & battery) for eligible low-consumption electricity households.',
      'ur-roman': 'Kam bijli istamal karne wale gharanon ke liye muft ya subsidized solar panel systems (inverter aur battery samait).',
    },
    benefitSummary: {
      en: 'Up to 100% Subsidized Solar · 100–500 Units',
      'ur-roman': '100% Tak Subsidy Solar · 100–500 Units',
    },
    statusText: {
      en: 'Balloting & Verification',
      'ur-roman': 'Qurra-Andazi aur Tasdeeq',
    },
    statusTone: 'verification',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Residential electricity meter in Punjab (LESCO, FESCO, MEPCO, GEPCO, IESCO) under eligible unit brackets.',
        'ur-roman': 'Punjab mein gharelu bijli meter (LESCO, FESCO, MEPCO, GEPCO, IESCO) jo muqarrar units ke andar ho.',
      },
      {
        en: 'Clean meter history with no electricity theft or default record.',
        'ur-roman': 'Bijli chori ya bill na dene ka koi record na ho.',
      },
      {
        en: 'Sanctioned roof space belonging to applicant or with owner NOC.',
        'ur-roman': 'Ghar ki chhat par solar lagane ki jagah mojood ho.',
      },
    ],
    documents: [
      {
        en: 'Latest Electricity Bill 14-digit Reference Number',
        'ur-roman': 'Taza bijli ke bill ka 14-hindsi Reference Number',
      },
      {
        en: 'Applicant CNIC & active mobile SIM on same CNIC',
        'ur-roman': 'Darkhwast guzar ka CNIC aur usi par register mobile SIM',
      },
      {
        en: 'Property ownership proof or landlord NOC (for tenants)',
        'ur-roman': 'Malkiyat ka saboot ya kirayadar ke liye malik-e-makan ka NOC',
      },
    ],
    steps: [
      {
        en: 'Keep your 14-digit electricity bill reference number ready and visit cmsolarscheme.punjab.gov.pk.',
        'ur-roman': 'Bijli bill ka 14 hindsi reference number tayyar rakhein aur cmsolarscheme.punjab.gov.pk kholein.',
      },
      {
        en: 'Enter CNIC, bill reference number, and DISCO company name to register.',
        'ur-roman': 'CNIC, bill reference number aur bijli company darj karke register karein.',
      },
      {
        en: 'Applicants selected in computerized balloting receive installation via authorized teams.',
        'ur-roman': 'Qurra-andazi mein kamyab gharanon par sarkari team khud solar system nasb karegi.',
      },
    ],
    officialPortalUrl: 'https://cmsolarscheme.punjab.gov.pk',
    officialPortalDomain: 'cmsolarscheme.punjab.gov.pk',
    keywords: ['solar', 'roshan', 'gharana', 'electricity', 'bill', 'panel', 'lesco', 'mepco', 'energy'],
  },
  {
    id: 'green-tractor-punjab',
    category: 'energy-agri',
    scope: { en: 'Punjab Farmers', 'ur-roman': 'Punjab Kisan' },
    authority: { en: 'Agriculture Dept. Punjab', 'ur-roman': 'Mehkma Ziraat Punjab' },
    title: {
      en: 'CM Punjab Green Tractor Scheme',
      'ur-roman': 'CM Punjab Green Tractor Scheme',
    },
    subtitle: {
      en: 'Flat PKR 1,000,000 (10 Lakh) government subsidy per tractor (50–85 HP) for eligible farmers across Punjab.',
      'ur-roman': 'Punjab ke kisanon ke liye naye tractor (50 se 85 HP) ki khareedari par 10 lakh rupay ki barah-e-rast sarkari subsidy.',
    },
    benefitSummary: {
      en: 'PKR 1,000,000 Subsidy Per Tractor',
      'ur-roman': 'Har Tractor Par 10 Lakh Rupay Subsidy',
    },
    statusText: {
      en: 'Balloting & Delivery Phase',
      'ur-roman': 'Qurra-Andazi aur Farahami',
    },
    statusTone: 'rolling',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Permanent Punjab resident owning 1 to 50 acres of agricultural land verified in PLRA / Revenue record.',
        'ur-roman': 'Punjab ka kisan jo Arazi Record mein 1 se 50 acre zarai zameen ka malik ho.',
      },
      {
        en: 'Valid CNIC, Punjab domicile, and mobile SIM registered in applicant own name.',
        'ur-roman': 'Asli CNIC aur darkhwast guzar ke apne naam par register mobile SIM.',
      },
      {
        en: 'Capable of arranging remaining tractor balance (own funds or agricultural bank financing) after PKR 1M govt subsidy.',
        'ur-roman': '10 lakh sarkari subsidy ke baad baqaya raqam ada karne ki istitaat rakhta ho.',
      },
    ],
    documents: [
      {
        en: 'Farmer original CNIC & active SIM on same CNIC',
        'ur-roman': 'Kisan ka asli CNIC aur usi naam ki active SIM',
      },
      {
        en: 'PLRA computerized Fard / verified Patwari land ownership record (1–50 acres)',
        'ur-roman': 'Computerized Fard ya Patwari se tasdeeq shuda zameen record (1 se 50 acre)',
      },
      {
        en: 'Kisan Card / Bank account details for subsidy settlement',
        'ur-roman': 'Kisan Card ya Bank account ki tafseel',
      },
    ],
    steps: [
      {
        en: 'Visit gts.punjab.gov.pk or your Tehsil Agriculture Office to submit your CNIC and land record.',
        'ur-roman': 'gts.punjab.gov.pk kholein ya Tehsil Ziraat daftar se CNIC aur zameen record ke sath apply karein.',
      },
      {
        en: 'Select preferred locally manufactured tractor model (50–85 HP) and submit application.',
        'ur-roman': 'Apni pasand ka tractor model (50–85 HP) muntakhib karke darkhwast jama karwayein.',
      },
      {
        en: 'District e-balloting winners receive PKR 1,000,000 subsidy voucher directly toward tractor delivery.',
        'ur-roman': 'Qurra-andazi mein kamyab kisanon ko tractor par 10 lakh rupay ki subsidy milegi.',
      },
    ],
    helpline: '0800-17000',
    officialPortalUrl: 'https://gts.punjab.gov.pk',
    officialPortalDomain: 'gts.punjab.gov.pk',
    keywords: ['green', 'tractor', 'agriculture', 'farmer', 'kisan', '10 lakh', 'subsidy', 'gts'],
  },
  {
    id: 'cm-punjab-laptop',
    category: 'youth-health',
    scope: { en: 'Punjab Higher Education', 'ur-roman': 'Punjab Taleem (HED)' },
    authority: { en: 'Higher Education Dept. Punjab', 'ur-roman': 'Mehkma Higher Education Punjab' },
    title: {
      en: 'CM Punjab Laptop Scheme',
      'ur-roman': 'CM Punjab Laptop Scheme',
    },
    subtitle: {
      en: 'Free latest-generation Core i7 laptops awarded purely on academic merit to public university, college & medical students.',
      'ur-roman': 'Sarkari universities, colleges aur medical/engineering students ke liye khalis merit par bilkul muft Core i7 laptops.',
    },
    benefitSummary: {
      en: 'Free Core i7 Laptops · Merit Based',
      'ur-roman': 'Muft Core i7 Laptops · Khalis Merit Par',
    },
    statusText: {
      en: 'Portal Verification',
      'ur-roman': 'Portal Tasdeeq Jari',
    },
    statusTone: 'verification',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Enrolled in 1st/2nd semester BS, MBBS/BDS, or Engineering in a Punjab public-sector institution.',
        'ur-roman': 'Punjab ki sarkari university ya college ke 1st/2nd semester (BS, Medical ya Engineering) ka talib-ilm.',
      },
      {
        en: 'Valid Punjab Domicile and minimum 65%+ FSc marks (80%+ for medical/competitive streams).',
        'ur-roman': 'Punjab ka domicile aur Intermediate mein kam az kam 65% se 80% marks.',
      },
      {
        en: 'Must not have received a government laptop in any previous scheme.',
        'ur-roman': 'Pehle kisi sarkari scheme mein laptop hasil na kiya ho.',
      },
    ],
    documents: [
      {
        en: 'Student CNIC / B-Form & Punjab Domicile Certificate',
        'ur-roman': 'Talib-ilm ka CNIC / B-Form aur Punjab Domicile',
      },
      {
        en: 'University Student ID Card & enrollment slip',
        'ur-roman': 'University Student Card aur dakhla slip',
      },
      {
        en: 'Attested Matric & FSc / Intermediate result cards',
        'ur-roman': 'Matric aur FSc / Intermediate ke result cards',
      },
    ],
    steps: [
      {
        en: 'Open cmlaptophed.punjab.gov.pk and register with CNIC and active phone/email.',
        'ur-roman': 'cmlaptophed.punjab.gov.pk kholein aur CNIC se account banayein.',
      },
      {
        en: 'Select your public university/college, degree program, and enter Intermediate marks.',
        'ur-roman': 'Apni university/college, degree aur FSc ke sahi numbers darj karein.',
      },
      {
        en: 'Your campus focal person verifies enrollment before the district merit list publishes.',
        'ur-roman': 'Aap ke idaray ka focal person online tasdeeq karega jis ke baad merit list jari hogi.',
      },
    ],
    officialPortalUrl: 'https://cmlaptophed.punjab.gov.pk',
    officialPortalDomain: 'cmlaptophed.punjab.gov.pk',
    keywords: ['laptop', 'youth', 'student', 'merit', 'hed', 'core i7', 'university'],
  },
  {
    id: 'sehat-insaf-health-card',
    category: 'youth-health',
    scope: { en: 'Punjab & Federal Citizens', 'ur-roman': 'Punjab aur Wifaqi Shehri' },
    authority: { en: 'PHIMC & Qaumi Sehat Program', 'ur-roman': 'Punjab & Qaumi Sehat Insaf Program' },
    title: {
      en: 'Sehat Insaf / Maryam Nawaz Health Card',
      'ur-roman': 'Sehat Insaf / Maryam Nawaz Health Card',
    },
    subtitle: {
      en: 'Cashless inpatient hospital treatment up to PKR 1,000,000/year per family at empaneled public & private hospitals.',
      'ur-roman': 'Muntakhib sarkari aur private haspatalon mein gharane ke liye salana 10 lakh rupay tak bilkul muft dakhla aur ilaj.',
    },
    benefitSummary: {
      en: 'PKR 1,000,000 Annual Medical Cover · SMS 8500',
      'ur-roman': 'Salana 10 Lakh Muft Ilaj · SMS 8500',
    },
    statusText: {
      en: 'Active · Hospital Desks Open',
      'ur-roman': 'Faal · Haspatal Desks Khulay Hain',
    },
    statusTone: 'open',
    lastUpdated: { en: 'Updated Dec 2026', 'ur-roman': 'Tazatareen Dec 2026' },
    eligibility: [
      {
        en: 'Permanent resident with NADRA family tree verified in eligible districts/categories (low-income & priority families).',
        'ur-roman': 'Mustaqil Pakistani shehri jis ka NADRA family record aur PSER/BISP eligibility tasdeeq shuda ho.',
      },
      {
        en: 'Covers indoor hospitalization, cardiac surgery, dialysis, maternity/C-section, cancer & emergency trauma.',
        'ur-roman': 'Dil ke operation, dialysis, zacha-bacha, cancer aur emergency hospitalization ka ilaj shamil hai.',
      },
      {
        en: 'Your original CNIC works directly as your Health Card at empaneled hospital Sehat Counters.',
        'ur-roman': 'Aap ka asli CNIC hi haspatal ke Sehat Counter par Health Card ka kaam karta hai.',
      },
    ],
    documents: [
      {
        en: 'Original valid CNIC of the patient / head of family',
        'ur-roman': 'Mareez ya ghar ke sarbarah ka asli CNIC',
      },
      {
        en: 'NADRA B-Form (if treatment is for a child under 18)',
        'ur-roman': '18 saal se kam umar bachon ke ilaj ke liye NADRA B-Form',
      },
      {
        en: 'Doctor admission slip at the empaneled hospital',
        'ur-roman': 'Muntakhib haspatal ke doctor ki dakhla parchi',
      },
    ],
    steps: [
      {
        en: 'Check family eligibility by sending your 13-digit CNIC (without dashes) to 8500 via SMS.',
        'ur-roman': 'Pehle apna 13 hindsi CNIC baghair dash ke 8500 par SMS karke gharane ki ahliyat check karein.',
      },
      {
        en: 'Visit any empaneled public or private hospital listed on pmhealthprogram.gov.pk.',
        'ur-roman': 'pmhealthprogram.gov.pk par darj kisi bhi qareebi muntakhib haspatal tashreef le jayein.',
      },
      {
        en: 'Present your original CNIC at the hospital Sehat Desk for instant cashless admission.',
        'ur-roman': 'Haspatal ke Sehat Desk par asli CNIC dikhayein aur baghair paisay diye muft ilaj karwayein.',
      },
    ],
    smsConfig: {
      shortCode: '8500',
      keyword: '',
      smsUri: 'sms:8500?body=',
      sampleBody: '3520212345671',
      instruction: {
        en: 'Opens SMS to 8500 — enter your 13-digit CNIC without dashes to check Health Card status.',
        'ur-roman': '8500 par SMS khulega — Health Card check karne ke liye apna 13 hindsi CNIC baghair dash ke likhein.',
      },
    },
    helpline: '0800-09009',
    officialPortalUrl: 'https://www.pmhealthprogram.gov.pk',
    officialPortalDomain: 'pmhealthprogram.gov.pk',
    keywords: ['sehat', 'insaf', 'health', 'card', 'hospital', 'medical', '8500', 'treatment'],
  },
];
