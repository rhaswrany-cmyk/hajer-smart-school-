
/* ============================================================
   HAJAR DIGITAL SCHOOL
   CENTRAL CONFIGURATION SYSTEM
   Version: 1.0.0
   Language: Persian
   Direction: RTL
   ============================================================ */

"use strict";

/* ============================================================
   01. GLOBAL CONFIGURATION
   ============================================================ */

const HAJAR_CONFIG = Object.freeze({

    brand: {
        name: "HAJAR",
        fullName: "HAJAR DIGITAL SCHOOL",
        persianName: "دبیرستان دخترانه هاجر",
        shortName: "HAJAR",
        slogan: "دانش امروز، آینده‌ای روشن‌تر",
        description:
            "درگاه دیجیتال دبیرستان دخترانه هاجر؛ فضایی برای یادگیری، خلاقیت، افتخار و ارتباط",

        version: "1.0.0",
        language: "fa",
        direction: "rtl",

        author: "HAJAR Digital School",
        copyright: "HAJAR DIGITAL SCHOOL",

        year: new Date().getFullYear()
    },

    /* ========================================================
       02. WEBSITE SETTINGS
       ======================================================== */

    website: {
        title: "HAJAR DIGITAL SCHOOL",
        defaultTitle: "دبیرستان دخترانه هاجر",
        separator: " | ",

        basePath: "./",

        defaultPage: "index.html",
        notFoundPage: "404.html",

        timezone: "Asia/Tehran",

        dateLocale: "fa-IR",
        numberLocale: "fa-IR",

        defaultTheme: "light",

        enableSmoothScroll: true,
        enableAnimations: true,
        enableLazyLoading: true,

        maintenanceMode: false,

        externalLinksInNewTab: true
    },

    /* ========================================================
       03. PAGE ROUTES
       ======================================================== */

    routes: {
        home: "index.html",
        news: "news.html",
        article: "article.html",
        timetable: "timetable.html",
        events: "events.html",
        achievements: "achievements.html",
        gallery: "gallery.html",
        library: "library.html",
        about: "about.html",
        contact: "contact.html",
        qr: "qr.html",

        adminLogin: "admin/login.html",
        adminDashboard: "admin/dashboard.html"
    },

    /* ========================================================
       04. ASSET PATHS
       ======================================================== */

    assets: {
        root: "assets/",
        images: "assets/images/",
        icons: "assets/icons/",
        models: "assets/models/",
        videos: "assets/videos/",
        documents: "assets/documents/",
        fonts: "assets/fonts/"
    },

    /* ========================================================
       05. DESIGN SYSTEM
       ======================================================== */

    design: {
        theme: "premium-korean-editorial",

        colors: {
            wine: "#240711",
            wineLight: "#3B0B1D",
            burgundy: "#64152F",

            gold: "#B18A45",
            champagne: "#D6B77A",

            ivory: "#F1EBDD",
            paper: "#FAF7F0",

            charcoal: "#171313",
            white: "#FFFFFF",

            success: "#26734B",
            warning: "#986A13",
            danger: "#A83242",
            info: "#245C7A"
        },

        fonts: {
            primary: "Estedad",
            secondary: "Vazirmatn",
            editorial: "Georgia"
        },

        borderRadius: {
            small: "8px",
            medium: "14px",
            large: "20px",
            pill: "999px"
        },

        animation: {
            enabled: true,
            duration: 350,
            revealThreshold: 0.15,
            reducedMotionSupported: true
        }
    },

    /* ========================================================
       06. NAVIGATION
       ======================================================== */

    navigation: {
        main: [
            {
                id: "home",
                title: "خانه",
                route: "index.html",
                icon: "fa-house"
            },
            {
                id: "news",
                title: "اخبار",
                route: "news.html",
                icon: "fa-newspaper"
            },
            {
                id: "timetable",
                title: "برنامه کلاسی",
                route: "timetable.html",
                icon: "fa-calendar-days"
            },
            {
                id: "events",
                title: "رویدادها",
                route: "events.html",
                icon: "fa-calendar-check"
            },
            {
                id: "achievements",
                title: "افتخارات",
                route: "achievements.html",
                icon: "fa-trophy"
            },
            {
                id: "gallery",
                title: "گالری",
                route: "gallery.html",
                icon: "fa-images"
            },
            {
                id: "library",
                title: "کتابخانه",
                route: "library.html",
                icon: "fa-book"
            },
            {
                id: "about",
                title: "درباره ما",
                route: "about.html",
                icon: "fa-school"
            },
            {
                id: "contact",
                title: "ارتباط با ما",
                route: "contact.html",
                icon: "fa-envelope"
            }
        ],

        mobileMenuEnabled: true,
        stickyHeader: true,
        showActivePage: true
    },

    /* ========================================================
       07. NEWS MODULE
       ======================================================== */

    news: {
        enabled: true,

        itemsPerPage: 9,
        featuredItems: 3,

        enableSearch: true,
        enableCategoryFilter: true,
        enableDateFilter: true,

        enableViews: true,
        enableLikes: true,

        enableRelatedNews: true,
        enableBreakingNews: true,

        enableVideo: true,
        enablePDF: true,

        categories: [
            "اخبار مدرسه",
            "اطلاعیه‌ها",
            "فعالیت‌های آموزشی",
            "فعالیت‌های فرهنگی",
            "فعالیت‌های ورزشی",
            "مسابقات",
            "افتخارات",
            "فناوری و نوآوری"
        ],

        archiveOldNews: true
    },

    /* ========================================================
       08. GALLERY MODULE
       ======================================================== */

    gallery: {
        enabled: true,

        itemsPerPage: 12,

        enableCategories: true,
        enableLightbox: true,
        enableSlideshow: true,

        imageFormats: [
            "jpg",
            "jpeg",
            "png",
            "webp"
        ],

        defaultImage: "assets/images/placeholder.webp"
    },

    /* ========================================================
       09. LIBRARY MODULE
       ======================================================== */

    library: {
        enabled: true,

        itemsPerPage: 12,

        enableSearch: true,
        enableCategoryFilter: true,
        enableDownload: true,

        supportedFormats: [
            "pdf",
            "docx",
            "pptx",
            "xlsx",
            "epub"
        ]
    },

    /* ========================================================
       10. EVENTS MODULE
       ======================================================== */

    events: {
        enabled: true,

        itemsPerPage: 8,

        enableCalendar: true,
        enableSearch: true,
        enableCategoryFilter: true,

        showPastEvents: true,
        showUpcomingEvents: true
    },

    /* ========================================================
       11. ACHIEVEMENTS MODULE
       ======================================================== */

    achievements: {
        enabled: true,

        itemsPerPage: 12,

        categories: [
            "علمی",
            "فرهنگی",
            "ورزشی",
            "فناوری",
            "هنری",
            "ادبی"
        ],

        enableSearch: true,
        enableYearFilter: true,
        enableDetailModal: true
    },

    /* ========================================================
       12. TIMETABLE MODULE
       ======================================================== */

    timetable: {
        enabled: true,

        weekStartsOn: 6,

        days: [
            "شنبه",
            "یکشنبه",
            "دوشنبه",
            "سه‌شنبه",
            "چهارشنبه",
            "پنجشنبه",
            "جمعه"
        ],

        showClassNames: true,
        showTeacherNames: true,
        showLessonTimes: true
    },

    /* ========================================================
       13. ADMIN PANEL
       ======================================================== */

    admin: {
        enabled: true,

        loginRoute: "admin/login.html",
        dashboardRoute: "admin/dashboard.html",

        sessionTimeoutMinutes: 30,

        modules: {
            dashboard: true,
            news: true,
            events: true,
            achievements: true,
            gallery: true,
            library: true,
            users: true,
            messages: true,
            settings: true
        },

        roles: [
            "admin",
            "deputy",
            "editor",
            "author"
        ],

        requireAuthentication: true
    },

    /* ========================================================
       14. BACKEND CONFIGURATION
       ======================================================== */

    backend: {
        provider: "supabase",

        enabled: false,

        supabase: {
            url: "",
            publishableKey: "",

            tables: {
                news: "news",
                events: "events",
                achievements: "achievements",
                gallery: "gallery",
                library: "library",
                profiles: "profiles",
                messages: "messages"
            },

            storage: {
                images: "artik-images",
                documents: "artik-documents",
                videos: "artik-videos"
            }
        },

        connectionTimeout: 10000,
        retryAttempts: 2
    },

    /* ========================================================
       15. SECURITY SETTINGS
       ======================================================== */

    security: {
        forceHttps: true,

        enableFormValidation: true,

        allowExternalContent: false,

        sensitiveDataInLocalStorage: false,

        authenticationRequiredForAdmin: true,

        csrfProtectionRequired: true,

        contentSanitizationRequired: true,

        upload: {
            maxImageSizeMB: 8,
            maxDocumentSizeMB: 15,
            maxVideoSizeMB: 100
        }
    },

    /* ========================================================
       16. PERFORMANCE
       ======================================================== */

    performance: {
        lazyLoading: true,

        imageLoading: "lazy",

        preloadFonts: true,

        enableCache: true,

        animationOptimization: true,

        debounceDelay: 300,

        scrollThrottle: 100
    },

    /* ========================================================
       17. ACCESSIBILITY
       ======================================================== */

    accessibility: {
        enabled: true,

        keyboardNavigation: true,

        visibleFocus: true,

        reducedMotion: true,

        semanticHTML: true,

        imageAltRequired: true,

        minimumTouchTarget: 44
    },

    /* ========================================================
       18. NOTIFICATIONS
       ======================================================== */

    notifications: {
        enabled: true,

        duration: 4000,

        position: "bottom-right",

        types: [
            "success",
            "error",
            "warning",
            "info"
        ]
    },

    /* ========================================================
       19. SOCIAL LINKS
       ======================================================== */

    social: {
        instagram: "",
        telegram: "",
        aparat: "",
        eitaa: "",
        website: ""
    },

    /* ========================================================
       20. CONTACT INFORMATION
       Replace with official school information.
       ======================================================== */

    contact: {
        phone: "",
        email: "",
        address: "",
        postalCode: "",

        mapEmbedUrl: ""
    }

});

/* ============================================================
   21. CONFIGURATION HELPERS
   ============================================================ */

/**
 * Get a nested configuration value.
 * Example:
 * getConfig("brand.name")
 */

function getConfig(path, fallback = undefined) {

    if (typeof path !== "string" || !path.trim()) {
        return fallback;
    }

    const value = path
        .split(".")
        .reduce((current, key) => {
            if (
                current === null ||
                current === undefined ||
                !Object.prototype.hasOwnProperty.call(current, key)
            ) {
                return undefined;
            }

            return current[key];
        }, HAJAR_CONFIG);

    return value === undefined ? fallback : value;
}

/**
 * Get a page URL from its route key.
 */

function getRoute(pageName) {

    const route = getConfig(`routes.${pageName}`);

    if (!route) {
        console.warn(
            `[HAJAR] Unknown route: ${pageName}`
        );

        return getConfig("routes.home");
    }

    return route;
}

/**
 * Build a page title.
 */

function getPageTitle(pageTitle = "") {

    const baseTitle = getConfig("brand.fullName");

    if (!pageTitle) {
        return getConfig("website.defaultTitle");
    }

    return `${pageTitle}${getConfig("website.separator")}${baseTitle}`;
}

/**
 * Get the current page filename.
 */

function getCurrentPage() {

    const pathname = window.location.pathname;

    return pathname.split("/").pop() || "index.html";
}

/**
 * Check whether the current page is active.
 */

function isActiveRoute(route) {

    return getCurrentPage() === route;
}

/**
 * Get the official brand name.
 */

function getBrandName() {
    return getConfig("brand.fullName");
}

/**
 * Get the current Persian date.
 */

function getPersianDate(date = new Date()) {

    return new Intl.DateTimeFormat(
        getConfig("website.dateLocale"),
        {
            year: "numeric",
            month: "long",
            day: "numeric"
        }
    ).format(date);
}

/**
 * Format numbers in Persian.
 */

function formatPersianNumber(value) {

    return new Intl.NumberFormat(
        getConfig("website.numberLocale")
    ).format(value);
}

/**
 * Check whether a feature is enabled.
 */

function isFeatureEnabled(featurePath) {

    return getConfig(featurePath, false) === true;
}

/* ============================================================
   22. ENVIRONMENT INFORMATION
   ============================================================ */

const HAJAR_ENV = Object.freeze({

    development: false,

    production: true,

    debug: false,

    get isSecureContext() {
        return window.isSecureContext;
    },

    get currentOrigin() {
        return window.location.origin;
    },

    get currentPath() {
        return window.location.pathname;
    }

});

/* ============================================================
   23. CONFIGURATION VALIDATION
   ============================================================ */

function validateHajarConfig() {

    const errors = [];

    if (!HAJAR_CONFIG.brand.name) {
        errors.push("Brand name is missing.");
    }

    if (!HAJAR_CONFIG.website.defaultPage) {
        errors.push("Default page is missing.");
    }

    if (
        HAJAR_CONFIG.backend.enabled &&
        (
            !HAJAR_CONFIG.backend.supabase.url ||
            !HAJAR_CONFIG.backend.supabase.publishableKey
        )
    ) {
        errors.push(
            "Supabase configuration is incomplete."
        );
    }

    if (errors.length > 0) {

        console.error(
            "[HAJAR CONFIG VALIDATION]",
            errors
        );

        return false;
    }

    if (HAJAR_ENV.debug) {
        console.info(
            "[HAJAR] Configuration validated successfully."
        );
    }

    return true;
}

/* ============================================================
   24. INITIALIZATION
   ============================================================ */

const HAJAR_CONFIG_VALID = validateHajarConfig();

if (typeof window !== "undefined") {

    window.HAJAR_CONFIG = HAJAR_CONFIG;

    window.HAJAR_ENV = HAJAR_ENV;

    window.getConfig = getConfig;

    window.getRoute = getRoute;

    window.getPageTitle = getPageTitle;

    window.getCurrentPage = getCurrentPage;

    window.isActiveRoute = isActiveRoute;

    window.getBrandName = getBrandName;

    window.getPersianDate = getPersianDate;

    window.formatPersianNumber = formatPersianNumber;

    window.isFeatureEnabled = isFeatureEnabled;

    window.HAJAR_CONFIG_VALID = HAJAR_CONFIG_VALID;
}

/* ============================================================
   END OF HAJAR CONFIGURATION SYSTEM
   ============================================================ */
