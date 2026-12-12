import type { CategoryId, Language } from '../types/scheme';

interface UiDictionary {
  brandShort: string;
  nav: {
    schemes: string;
    smsBuilder: string;
    announcements: string;
    postPolicy: string;
  };
  langToggleLabel: string;
  aiSearch: {
    buttonLabel: string;
    searchingLabel: string;
    lastCheckedPrefix: string;
    resultsHeading: string;
    curatedHeading: string;
    curatedUpdatedPrefix: string;
    sourcesHeading: string;
    curatedSourcesHeading: string;
    openOfficialBtn: string;
    viewCardBtn: string;
    errorPrefix: string;
    retryBtn: string;
    emptyResult: string;
  };
  notifications: {
    bellLabel: string;
    unreadLabel: string;
    enableAlertsBtn: string;
    alertsEnabledBtn: string;
    alertsBlockedBtn: string;
    testAlertBtn: string;
    tickerHeading: string;
    viewAll: string;
    prevAlert: string;
    nextAlert: string;
    modalTitle: string;
    modalSubtitle: string;
    jumpToScheme: string;
    openPortalLink: string;
    markAllRead: string;
    close: string;
    pushSupportedHint: string;
    pushBlockedHint: string;
    pushUnsupportedHint: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    privacyBannerTitle: string;
    privacyBannerBody: string;
    imageCaption: string;
    metrics: {
      activeSchemesLabel: string;
      smsCodesLabel: string;
      categoriesLabel: string;
      cnicPolicyLabel: string;
      cnicPolicyValue: string;
    };
  };
  smsBuilder: {
    heading: string;
    subheading: string;
    privacyNote: string;
    cnicLabel: string;
    cnicPlaceholder: string;
    vehicleLabel: string;
    vehiclePlaceholder: string;
    dateLabel: string;
    previewLabel: string;
    sendSmsBtn: string;
    copySmsBtn: string;
    copiedSmsBtn: string;
    clearBtn: string;
    cnicHint: string;
    missingCnicHint: string;
  };
  filters: {
    searchPlaceholder: string;
    clearSearch: string;
    smsOnlyLabel: string;
    trackedOnlyLabel: string;
    showingCount: string;
    schemesWord: string;
    resetFilters: string;
    emptyTitle: string;
    emptyBody: string;
  };
  categories: Record<CategoryId, string>;
  card: {
    eligibilityHeading: string;
    documentsHeading: string;
    documentsReadySuffix: string;
    stepsHeading: string;
    applyNowHeading: string;
    openPortalBtn: string;
    openSmsBuilderBtn: string;
    closeSmsBuilderBtn: string;
    smsButtonPrefix: string;
    shareWhatsappBtn: string;
    copySms: string;
    copiedSms: string;
    callHelpline: string;
    saveScheme: string;
    savedScheme: string;
    removeCustom: string;
    disclaimer: string;
  };
  adminModal: {
    triggerBtn: string;
    pinTitle: string;
    pinSubtitle: string;
    pinLabel: string;
    pinPlaceholder: string;
    unlockBtn: string;
    wrongPinError: string;
    formTitle: string;
    formSubtitle: string;
    categoryLabel: string;
    titleEnLabel: string;
    titleUrLabel: string;
    benefitLabel: string;
    summaryLabel: string;
    portalUrlLabel: string;
    smsCodeLabel: string;
    smsKeywordLabel: string;
    eligibilityLabel: string;
    documentsLabel: string;
    pushCheckboxLabel: string;
    publishBtn: string;
    cancelBtn: string;
    publishedSuccess: string;
  };
  safety: {
    heading: string;
    subheading: string;
    rules: Array<{ title: string; body: string }>;
  };
  footer: {
    title: string;
    disclaimer: string;
    shortcodes: string;
  };
  mobileNav: {
    all: string;
    sms: string;
    alerts: string;
    post: string;
  };
}

export const UI_COPY: Record<Language, UiDictionary> = {
  en: {
    brandShort: 'Sahulat Portal',
    nav: {
      schemes: 'All Schemes',
      smsBuilder: '9771 SMS Builder',
      announcements: 'Announcements',
      postPolicy: '+ Post New Policy',
    },
    langToggleLabel: 'Language',
    aiSearch: {
      buttonLabel: 'Check Latest Govt Announcements (Live AI Search)',
      searchingLabel: 'Searching official Pakistan & Punjab updates...',
      lastCheckedPrefix: 'Live Web Search Updated',
      resultsHeading: 'Live AI Search Announcements',
      curatedHeading: 'Latest Curated Punjab & Pakistan Govt Schemes',
      curatedUpdatedPrefix: 'Official Directory Refreshed',
      sourcesHeading: 'Verified Web Sources',
      curatedSourcesHeading: 'Official Government Portals',
      openOfficialBtn: 'Open Official Portal',
      viewCardBtn: 'View Guide',
      errorPrefix: 'Live search error:',
      retryBtn: 'Retry Search',
      emptyResult: 'No new announcements returned. Try again shortly.',
    },
    notifications: {
      bellLabel: 'Notifications',
      unreadLabel: 'unread alerts',
      enableAlertsBtn: 'Enable New Scheme Alerts',
      alertsEnabledBtn: 'Scheme Alerts Enabled',
      alertsBlockedBtn: 'Alerts Blocked in Browser',
      testAlertBtn: 'Test Push',
      tickerHeading: 'Latest Govt Policies & Announcements',
      viewAll: 'All Alerts',
      prevAlert: 'Previous announcement',
      nextAlert: 'Next announcement',
      modalTitle: 'Latest Govt Policies & Live Alerts',
      modalSubtitle:
        'Live feed of newly launched loans, BISP/Nigehban/Kisan relief, fuel subsidies, Gemini live search discoveries, and admin updates.',
      jumpToScheme: 'View Scheme Card',
      openPortalLink: 'Open Official .gov.pk Portal',
      markAllRead: 'Mark All Read',
      close: 'Close',
      pushSupportedHint: 'Enable browser alerts when new schemes or subsidies are announced.',
      pushBlockedHint: 'Browser notifications are blocked in site settings.',
      pushUnsupportedHint: 'Browser push notifications are unavailable in this view.',
    },
    hero: {
      kicker: 'Punjab & Pakistan Citizen Relief Directory',
      title: 'Punjab & Pakistan Sahulat Portal',
      description:
        'Complete guide to Punjab & Federal interest-free loans, BISP/Nigehban/Himmat/Kisan cards, 9771 petrol relief, E-Bikes, Solar Panels, Green Tractors, Laptops & Sehat Insaf Cards — plus live AI search for today’s newest announcements.',
      privacyBannerTitle: 'Zero Server Storage — Your CNIC Never Leaves Your Device',
      privacyBannerBody:
        'This informational portal never collects, uploads, or stores CNICs. Our 9771 SMS Code Builder formats your SMS strictly in your browser memory to open directly in your messaging app.',
      imageCaption: 'Solar-equipped homes and citizen relief progress across Punjab.',
      metrics: {
        activeSchemesLabel: 'Tracked Programs',
        smsCodesLabel: 'Official SMS Codes',
        categoriesLabel: 'Categories',
        cnicPolicyLabel: 'Server CNIC Storage',
        cnicPolicyValue: '0 / Local Only',
      },
    },
    smsBuilder: {
      heading: '1-Click 9771 SMS Code Builder (On-Device)',
      subheading:
        'Enter your CNIC, Vehicle Registration No, and Date below to generate the exact SMS string locally on your device and open it in your phone messaging app.',
      privacyNote: '100% private: cleared on refresh, never saved or sent to any server.',
      cnicLabel: '13-Digit CNIC (no dashes)',
      cnicPlaceholder: '3520212345671',
      vehicleLabel: 'Vehicle / Bike No',
      vehiclePlaceholder: 'LEA-4821',
      dateLabel: 'Date',
      previewLabel: 'Generated SMS Preview (To: 9771)',
      sendSmsBtn: 'Open SMS App & Send to 9771',
      copySmsBtn: 'Copy SMS Text',
      copiedSmsBtn: 'Copied',
      clearBtn: 'Clear Inputs',
      cnicHint: 'Enter 13 digits without dashes',
      missingCnicHint: 'Enter your 13-digit CNIC to pre-fill the complete SMS.',
    },
    filters: {
      searchPlaceholder: 'Search Kisan Card, Green Tractor, 9771, BISP, Sehat Card, Solar...',
      clearSearch: 'Clear search',
      smsOnlyLabel: 'SMS Schemes',
      trackedOnlyLabel: 'Saved',
      showingCount: 'Showing',
      schemesWord: 'programs',
      resetFilters: 'Reset filters',
      emptyTitle: 'No matching programs found',
      emptyBody:
        'Try another keyword or reset filters to browse all Punjab and Pakistan relief programs.',
    },
    categories: {
      all: 'All Schemes',
      loans: 'Interest-Free Loans',
      'cash-rashan': 'Cash & Rashan',
      'fuel-transport': 'Fuel & Transport',
      'energy-agri': 'Energy & Agriculture',
      'youth-health': 'Youth & Health',
    },
    card: {
      eligibilityHeading: 'Eligibility Criteria',
      documentsHeading: 'Required Documents',
      documentsReadySuffix: 'ready',
      stepsHeading: 'How to Apply (Step-by-Step)',
      applyNowHeading: 'Apply Now',
      openPortalBtn: 'Open Official Govt Portal',
      openSmsBuilderBtn: '9771 SMS Code Builder',
      closeSmsBuilderBtn: 'Hide SMS Builder',
      smsButtonPrefix: '1-Click SMS to',
      shareWhatsappBtn: 'Share on WhatsApp',
      copySms: 'Copy SMS',
      copiedSms: 'Copied',
      callHelpline: 'Helpline',
      saveScheme: 'Save',
      savedScheme: 'Saved',
      removeCustom: 'Remove',
      disclaimer:
        'Informational guide only — links directly to official .gov.pk portals and never collects CNICs.',
    },
    adminModal: {
      triggerBtn: '+ Post New Policy',
      pinTitle: 'Admin Policy Mode',
      pinSubtitle: 'Enter the 4-digit owner PIN to publish a new government scheme and broadcast an alert.',
      pinLabel: 'Admin PIN',
      pinPlaceholder: 'Enter 4-digit PIN',
      unlockBtn: 'Unlock Policy Mode',
      wrongPinError: 'Incorrect PIN. Please enter the authorized 4-digit PIN.',
      formTitle: 'Publish New Scheme & Policy Alert',
      formSubtitle: 'Published schemes appear immediately in the directory and Latest Policies feed.',
      categoryLabel: 'Category',
      titleEnLabel: 'Scheme Title (English)',
      titleUrLabel: 'Scheme Title (Roman Urdu)',
      benefitLabel: 'Benefit / Amount Highlight',
      summaryLabel: 'Short Description',
      portalUrlLabel: 'Official .gov.pk Portal URL',
      smsCodeLabel: 'SMS Shortcode (optional)',
      smsKeywordLabel: 'SMS Keyword (optional)',
      eligibilityLabel: 'Eligibility Points (one per line)',
      documentsLabel: 'Required Documents (one per line)',
      pushCheckboxLabel: 'Trigger browser push notification & unread alert badge',
      publishBtn: 'Publish Policy & Alert',
      cancelBtn: 'Cancel',
      publishedSuccess: 'New policy published to the live feed.',
    },
    safety: {
      heading: 'How to Verify Official Schemes & Stay Safe',
      subheading:
        'Always double-check domains and shortcodes before entering personal details.',
      rules: [
        {
          title: 'Only Enter CNIC on .gov.pk Portals',
          body: 'Legitimate Punjab and Federal portals always end in .gov.pk (e.g., acag.punjab.gov.pk, gts.punjab.gov.pk, 8171.bisp.gov.pk). Avoid lookalike .com or WhatsApp survey links.',
        },
        {
          title: 'Official SMS Shortcodes Only',
          body: 'Only send verification messages to official codes: 9771 (Petrol Relief), 8171 (BISP), 8070 (Kisan Card), 8500 (Sehat Card), or call 1000 (Maryam Ko Batayn).',
        },
        {
          title: 'Zero Agent Fees or OTP Sharing',
          body: 'Government registrations and PSER surveys are free of cost. Never pay agents or share banking PINs/OTPs.',
        },
      ],
    },
    footer: {
      title: 'Punjab & Pakistan Sahulat Portal',
      disclaimer:
        'Bilingual English & Roman Urdu informational portal. Zero server CNIC collection — all SMS building happens locally on your device.',
      shortcodes: 'Official Codes: 9771 · 8171 · 8070 · 8500 · Helpline 1000',
    },
    mobileNav: {
      all: 'Schemes',
      sms: '9771 SMS',
      alerts: 'Alerts',
      post: 'Post Policy',
    },
  },
  'ur-roman': {
    brandShort: 'Sahulat Portal',
    nav: {
      schemes: 'Tamam Schemes',
      smsBuilder: '9771 SMS Builder',
      announcements: 'Taza Elanat',
      postPolicy: '+ Post New Policy',
    },
    langToggleLabel: 'Zuban',
    aiSearch: {
      buttonLabel: 'Check Latest Govt Announcements (Live AI Search)',
      searchingLabel: 'Pakistan aur Punjab ke taza sarkari elanat talash ho rahe hain...',
      lastCheckedPrefix: 'Live Web Search Update',
      resultsHeading: 'Live AI Search Ke Taza Elanat',
      curatedHeading: 'Taza Punjab aur Pakistan Sarkari Schemes (Official Guide)',
      curatedUpdatedPrefix: 'Official Directory Update',
      sourcesHeading: 'Tasdeeq Shuda Web Sources',
      curatedSourcesHeading: 'Official Sarkari Portals',
      openOfficialBtn: 'Official Portal Kholein',
      viewCardBtn: 'Guide Dekhein',
      errorPrefix: 'Live search mein masla:',
      retryBtn: 'Dobara Search Karein',
      emptyResult: 'Koi naya elan nahi mila. Thori der baad dobara check karein.',
    },
    notifications: {
      bellLabel: 'Notifications',
      unreadLabel: 'naye alerts',
      enableAlertsBtn: 'Enable New Scheme Alerts',
      alertsEnabledBtn: 'Scheme Alerts Chalu Hain',
      alertsBlockedBtn: 'Browser Alerts Band Hain',
      testAlertBtn: 'Test Alert',
      tickerHeading: 'Latest Govt Policies & Announcements',
      viewAll: 'Sab Alerts',
      prevAlert: 'Pichla elan',
      nextAlert: 'Agla elan',
      modalTitle: 'Taza Sarkari Policies aur Live Alerts',
      modalSubtitle:
        'Naye qarzay, BISP/Nigehban/Kisan imdad, petrol subsidy, Gemini live search elanat aur admin updates.',
      jumpToScheme: 'Scheme Dekhein',
      openPortalLink: 'Official .gov.pk Portal Kholein',
      markAllRead: 'Sab Parh Liye',
      close: 'Band Karein',
      pushSupportedHint: 'Nayi scheme atay hi foran browser notification hasil karein.',
      pushBlockedHint: 'Browser mein notifications block hain. Site settings se ijazat dein.',
      pushUnsupportedHint: 'Is browser mein push notifications dastyab nahi hain.',
    },
    hero: {
      kicker: 'Punjab aur Pakistan Awami Sahulat Directory',
      title: 'Punjab & Pakistan Sahulat Portal',
      description:
        'Bila-sood qarzay, BISP/Nigehban/Himmat/Kisan cards, 9771 petrol relief, E-Bikes, Solar Panels, Green Tractor, Laptops aur Sehat Insaf Card ki mukammal guide — aur aaj ke taza elanat ke liye Live AI Search.',
      privacyBannerTitle: 'Zero Server Storage — Aap Ka CNIC Mehfooz Rehta Hai',
      privacyBannerBody:
        'Yeh portal aap ka CNIC kisi server par save ya send nahi karta. 9771 SMS Code Builder sirf aap ke apne device par SMS tayyar karke Messaging app mein kholta hai.',
      imageCaption: 'Punjab ke gharon par solar systems aur awami sahulat ke mansoobay.',
      metrics: {
        activeSchemesLabel: 'Kul Schemes',
        smsCodesLabel: 'Sarkari SMS Codes',
        categoriesLabel: 'Categories',
        cnicPolicyLabel: 'Server CNIC Storage',
        cnicPolicyValue: '0 / Sirf Local',
      },
    },
    smsBuilder: {
      heading: '1-Click 9771 SMS Code Builder (Apne Phone Par)',
      subheading:
        'Apna CNIC, Gari/Bike Number aur Tareekh darj karein — SMS khud-ba-khud aap ke device par ban jayega aur phone ke Messages app mein khul jayega.',
      privacyNote: '100% raazdari: kisi server par save nahi hota, refresh par saaf ho jata hai.',
      cnicLabel: '13-Hindsi CNIC (baghair dash)',
      cnicPlaceholder: '3520212345671',
      vehicleLabel: 'Gari / Bike Number',
      vehiclePlaceholder: 'LEA-4821',
      dateLabel: 'Tareekh (Date)',
      previewLabel: 'Tayyar Shuda SMS (Bhejna hai: 9771)',
      sendSmsBtn: 'Messages App Kholein (9771)',
      copySmsBtn: 'SMS Copy Karein',
      copiedSmsBtn: 'Copy Ho Gaya',
      clearBtn: 'Saaf Karein',
      cnicHint: 'Baghair dash ke 13 hindse likhein',
      missingCnicHint: 'Mukammal SMS banane ke liye 13 hindsi CNIC likhein.',
    },
    filters: {
      searchPlaceholder: 'Talash karein: Kisan Card, Green Tractor, 9771, BISP, Sehat Card...',
      clearSearch: 'Talash saaf karein',
      smsOnlyLabel: 'SMS Schemes',
      trackedOnlyLabel: 'Mehfooz',
      showingCount: 'Dikhayi ja rahi hain',
      schemesWord: 'schemes',
      resetFilters: 'Filters hatayein',
      emptyTitle: 'Koi scheme nahi mili',
      emptyBody:
        'Koi aur lafz talash karein ya Tamam Schemes dekhne ke liye filters reset karein.',
    },
    categories: {
      all: 'Tamam Schemes',
      loans: 'Interest-Free Loans',
      'cash-rashan': 'Cash & Rashan',
      'fuel-transport': 'Fuel & Transport',
      'energy-agri': 'Energy & Agriculture',
      'youth-health': 'Youth & Health',
    },
    card: {
      eligibilityHeading: 'Ahliyat ki Sharaait',
      documentsHeading: 'Zaroori Kaghazat',
      documentsReadySuffix: 'tayyar',
      stepsHeading: 'Apply Karne Ka Tareeqa',
      applyNowHeading: 'Apply Now (Abhi Apply Karein)',
      openPortalBtn: 'Open Official Govt Portal',
      openSmsBuilderBtn: '9771 SMS Code Builder',
      closeSmsBuilderBtn: 'SMS Builder Band Karein',
      smsButtonPrefix: '1-Click SMS:',
      shareWhatsappBtn: 'Share on WhatsApp',
      copySms: 'SMS Copy',
      copiedSms: 'Copy Ho Gaya',
      callHelpline: 'Helpline',
      saveScheme: 'Save',
      savedScheme: 'Saved',
      removeCustom: 'Hatayein',
      disclaimer:
        'Sirf maloomati guide — yeh button official .gov.pk portal kholta hai aur CNIC hargiz collect nahi karta.',
    },
    adminModal: {
      triggerBtn: '+ Post New Policy',
      pinTitle: 'Admin Policy Mode',
      pinSubtitle: 'Nayi sarkari scheme aur alert shaya karne ke liye 4-hindsi owner PIN darj karein.',
      pinLabel: 'Admin PIN',
      pinPlaceholder: '4-hindsi PIN likhein',
      unlockBtn: 'Policy Mode Kholein',
      wrongPinError: 'Ghalat PIN. Meharbani karke sahi 4-hindsi PIN darj karein.',
      formTitle: 'Nayi Scheme aur Policy Alert Shaya Karein',
      formSubtitle: 'Shaya hone wali scheme foran portal aur Latest Policies feed mein shamil ho jayegi.',
      categoryLabel: 'Category',
      titleEnLabel: 'Scheme Ka Naam (English)',
      titleUrLabel: 'Scheme Ka Naam (Roman Urdu)',
      benefitLabel: 'Sahulat / Raqam ki Tafseel',
      summaryLabel: 'Mukhtasar Taaruf',
      portalUrlLabel: 'Official .gov.pk Portal Link',
      smsCodeLabel: 'SMS Shortcode (ikhtiyari)',
      smsKeywordLabel: 'SMS Keyword (ikhtiyari)',
      eligibilityLabel: 'Ahliyat ki Sharaait (har line par ek)',
      documentsLabel: 'Zaroori Kaghazat (har line par ek)',
      pushCheckboxLabel: 'Push notification aur unread alert badge bhi chalu karein',
      publishBtn: 'Policy & Alert Shaya Karein',
      cancelBtn: 'Band Karein',
      publishedSuccess: 'Nayi policy live feed mein shaya ho gayi hai.',
    },
    safety: {
      heading: 'Asli Sarkari Scheme Ki Pehchan Kaise Karein',
      subheading:
        'Apna CNIC darj karne se pehle website domain aur SMS code ki tasdeeq zaroor karein.',
      rules: [
        {
          title: 'Sirf .gov.pk Websites Par CNIC Dalein',
          body: 'Asli Punjab aur Pakistan sarkari portals hamesha .gov.pk par khatam hotay hain (maslan acag.punjab.gov.pk, gts.punjab.gov.pk, 8171.bisp.gov.pk). Jaali links se bachein.',
        },
        {
          title: 'Sirf Sarkari SMS Codes Istamal Karein',
          body: 'Tasdeeq ke liye sirf 9771 (Petrol Relief), 8171 (BISP), 8070 (Kisan Card), 8500 (Sehat Card) par SMS karein ya 1000 (Maryam Ko Batayn) par call karein.',
        },
        {
          title: 'Agent Fees Ya Bank OTP Mat Dein',
          body: 'Sarkari registration aur PSER survey bilkul muft hain. Kisi agent ko paisay na dein aur bank OTP kisi ko mat batayein.',
        },
      ],
    },
    footer: {
      title: 'Punjab & Pakistan Sahulat Portal',
      disclaimer:
        'English aur Roman Urdu mein awami sahulat portal. Server par koi CNIC save nahi hota — SMS sirf aap ke apne device par banta hai.',
      shortcodes: 'Sarkari Codes: 9771 · 8171 · 8070 · 8500 · Helpline 1000',
    },
    mobileNav: {
      all: 'Schemes',
      sms: '9771 SMS',
      alerts: 'Alerts',
      post: 'Post Policy',
    },
  },
};
