
/* ============================================================
   HAJAR DIGITAL SCHOOL
   PREMIUM ADMIN MANAGEMENT ENGINE
   Version: 2.0.0
   Persian RTL | Modular Architecture
   ============================================================ */

"use strict";

window.HAJAR = window.HAJAR || {};

HAJAR.admin = {

    version: "2.0.0",

    /* ========================================================
       01. STATE
       ======================================================== */

    state: {
        initialized: false,
        currentUser: null,
        currentModule: "dashboard",
        searchQuery: "",
        activeFilter: "all",
        notifications: [],
        contents: [],
        users: [],
        messages: [],
        activities: [],
        settings: {},
        sidebarOpen: false,
        notificationPanelOpen: false,
        loading: false
    },

    /* ========================================================
       02. CONFIGURATION
       ======================================================== */

    config: {

        sessionTimeout: 30,

        themeKey: "hajar_admin_theme",

        modules: [
            "dashboard",
            "news",
            "events",
            "achievements",
            "gallery",
            "library",
            "timetable",
            "users",
            "messages",
            "settings",
            "security"
        ],

        roles: [
            "super_admin",
            "admin",
            "editor",
            "publisher",
            "viewer"
        ],

        maxActivityRecords: 100,

        searchDebounce: 250

    },

    selectors: {

        sidebar: "[data-admin-sidebar]",

        overlay: "[data-admin-overlay]",

        menuToggle: "[data-admin-menu-toggle]",

        search: "[data-admin-search]",

        notifications: "[data-admin-notifications]",

        notificationPanel:
            "[data-admin-notification-panel]",

        notificationCount:
            "[data-admin-notification-count]",

        userName: "[data-admin-user-name]",

        userRole: "[data-admin-user-role]",

        pageTitle: "[data-admin-page-title]",

        logout: "[data-admin-logout]",

        themeToggle: "[data-admin-theme-toggle]",

        toastContainer:
            "[data-admin-toast-container]"

    },

    /* ========================================================
       03. ROLE PERMISSIONS
       این مجوزها رابط کاربری را کنترل می‌کنند.
       کنترل واقعی دسترسی باید در Supabase RLS باشد.
       ======================================================== */

    permissions: {

        super_admin: [
            "dashboard.view",
            "news.view",
            "news.create",
            "news.edit",
            "news.delete",
            "news.publish",
            "events.view",
            "events.create",
            "events.edit",
            "events.delete",
            "achievements.view",
            "gallery.view",
            "gallery.upload",
            "gallery.delete",
            "library.view",
            "library.manage",
            "timetable.view",
            "timetable.manage",
            "users.view",
            "users.create",
            "users.edit",
            "users.delete",
            "messages.view",
            "messages.manage",
            "settings.view",
            "settings.edit",
            "security.view",
            "security.manage",
            "activity.view"
        ],

        admin: [
            "dashboard.view",
            "news.view",
            "news.create",
            "news.edit",
            "news.delete",
            "news.publish",
            "events.view",
            "events.create",
            "events.edit",
            "events.delete",
            "achievements.view",
            "gallery.view",
            "gallery.upload",
            "library.view",
            "library.manage",
            "timetable.view",
            "timetable.manage",
            "users.view",
            "messages.view",
            "messages.manage",
            "settings.view",
            "activity.view"
        ],

        editor: [
            "dashboard.view",
            "news.view",
            "news.create",
            "news.edit",
            "events.view",
            "events.create",
            "events.edit",
            "achievements.view",
            "gallery.view",
            "gallery.upload",
            "library.view",
            "messages.view"
        ],

        publisher: [
            "dashboard.view",
            "news.view",
            "news.publish",
            "events.view",
            "gallery.view",
            "gallery.upload"
        ],

        viewer: [
            "dashboard.view",
            "news.view",
            "events.view",
            "achievements.view",
            "gallery.view",
            "library.view",
            "timetable.view"
        ]

    },

    /* ========================================================
       04. MODULE DEFINITIONS
       ======================================================== */

    modules: [

        {
            id: "dashboard",
            title: "داشبورد",
            icon: "fa-solid fa-chart-pie",
            route: "dashboard.html",
            permission: "dashboard.view"
        },

        {
            id: "news",
            title: "مدیریت اخبار",
            icon: "fa-regular fa-newspaper",
            route: "../news.html",
            permission: "news.view"
        },

        {
            id: "events",
            title: "رویدادها",
            icon: "fa-regular fa-calendar-days",
            route: "../events.html",
            permission: "events.view"
        },

        {
            id: "achievements",
            title: "افتخارات",
            icon: "fa-solid fa-award",
            route: "../achievements.html",
            permission: "achievements.view"
        },

        {
            id: "gallery",
            title: "گالری تصاویر",
            icon: "fa-regular fa-images",
            route: "../gallery.html",
            permission: "gallery.view"
        },

        {
            id: "library",
            title: "کتابخانه دیجیتال",
            icon: "fa-solid fa-book-open",
            route: "../library.html",
            permission: "library.view"
        },

        {
            id: "timetable",
            title: "برنامه هفتگی",
            icon: "fa-regular fa-clock",
            route: "../timetable.html",
            permission: "timetable.view"
        },

        {
            id: "users",
            title: "مدیریت کاربران",
            icon: "fa-solid fa-users",
            route: "#users",
            permission: "users.view"
        },

        {
            id: "messages",
            title: "پیام‌ها",
            icon: "fa-regular fa-envelope",
            route: "#messages",
            permission: "messages.view"
        },

        {
            id: "settings",
            title: "تنظیمات سایت",
            icon: "fa-solid fa-gear",
            route: "#settings",
            permission: "settings.view"
        },

        {
            id: "security",
            title: "امنیت",
            icon: "fa-solid fa-shield-halved",
            route: "#security",
            permission: "security.view"
        }

    ],

    /* ========================================================
       05. INITIALIZATION
       ======================================================== */

    async init() {

        if (this.state.initialized) return;

        this.bindEvents();

        this.initializeNavigation();

        this.initializeSearch();

        this.initializeTheme();

        this.initializeClock();

        this.initializeTooltips();

        this.loadLocalSettings();

        this.renderNotifications();

        this.updateUserInterface();

        this.updateDashboard();

        this.state.initialized = true;

        this.emit("initialized");

        console.info(
            "[HAJAR ADMIN] Management engine ready."
        );

    },

    /* ========================================================
       06. EVENT SYSTEM
       ======================================================== */

    emit(name, detail = {}) {

        document.dispatchEvent(
            new CustomEvent(`hajar:admin:${name}`, {
                detail
            })
        );

    },

    /* ========================================================
       07. UTILITIES
       ======================================================== */

    escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]
        );

    },

    toPersianNumber(value) {

        return String(value).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
        );

    },

    formatDate(date = new Date()) {

        return new Intl.DateTimeFormat("fa-IR", {
            dateStyle: "long",
            timeZone: "Asia/Tehran"
        }).format(date);

    },

    formatDateTime(date = new Date()) {

        return new Intl.DateTimeFormat("fa-IR", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Tehran"
        }).format(date);

    },

    createId(prefix = "hajar") {

        return `${prefix}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 9)}`;

    },

    /* ========================================================
       08. EVENT BINDINGS
       ======================================================== */

    bindEvents() {

        document.addEventListener("click", event => {

            const toggle = event.target.closest(
                this.selectors.menuToggle
            );

            if (toggle) {
                this.toggleSidebar();
            }

            const overlay = event.target.closest(
                this.selectors.overlay
            );

            if (overlay) {
                this.closeSidebar();
            }

            const logout = event.target.closest(
                this.selectors.logout
            );

            if (logout) {
                this.logout();
            }

            const theme = event.target.closest(
                this.selectors.themeToggle
            );

            if (theme) {
                this.toggleTheme();
            }

            const notificationButton =
                event.target.closest(
                    this.selectors.notifications
                );

            if (notificationButton) {
                this.toggleNotifications();
            }

            const readButton = event.target.closest(
                "[data-notification-read]"
            );

            if (readButton) {

                this.markNotificationRead(
                    readButton.dataset.notificationRead
                );

            }

            const clearButton = event.target.closest(
                "[data-notifications-clear]"
            );

            if (clearButton) {
                this.clearNotifications();
            }

            const module = event.target.closest(
                "[data-admin-module]"
            );

            if (module) {

                this.navigateToModule(
                    module.dataset.adminModule
                );

            }

            const filter = event.target.closest(
                "[data-admin-filter]"
            );

            if (filter) {

                this.setFilter(
                    filter.dataset.adminFilter
                );

            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                this.closeSidebar();

                this.closeNotifications();

            }

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                const search = document.querySelector(
                    this.selectors.search
                );

                if (search) {

                    event.preventDefault();

                    search.focus();

                }

            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 900) {
                this.closeSidebar();
            }

        });

    },

    /* ========================================================
       09. SIDEBAR
       ======================================================== */

    toggleSidebar() {

        const sidebar = document.querySelector(
            this.selectors.sidebar
        );

        if (!sidebar) return;

        const open =
            !sidebar.classList.contains("is-open");

        sidebar.classList.toggle("is-open", open);

        this.state.sidebarOpen = open;

        document.body.classList.toggle(
            "admin-sidebar-open",
            open
        );

        const overlay = document.querySelector(
            this.selectors.overlay
        );

        if (overlay) {
            overlay.hidden = !open;
        }

        this.emit("sidebar:toggled", { open });

    },

    closeSidebar() {

        const sidebar = document.querySelector(
            this.selectors.sidebar
        );

        if (sidebar) {
            sidebar.classList.remove("is-open");
        }

        this.state.sidebarOpen = false;

        document.body.classList.remove(
            "admin-sidebar-open"
        );

        const overlay = document.querySelector(
            this.selectors.overlay
        );

        if (overlay) {
            overlay.hidden = true;
        }

    },

    /* ========================================================
       10. NAVIGATION
       ======================================================== */

    initializeNavigation() {

        const currentPage =
            window.location.pathname.split("/").pop();

        document.querySelectorAll(
            "[data-admin-nav-link]"
        ).forEach(link => {

            const href =
                link.getAttribute("href") || "";

            const page = href.split("/").pop();

            const active =
                page === currentPage && page !== "";

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute(
                    "aria-current",
                    "page"
                );
            } else {
                link.removeAttribute("aria-current");
            }

        });

    },

    navigateToModule(moduleId) {

        const module = this.modules.find(
            item => item.id === moduleId
        );

        if (!module) return false;

        if (!this.hasPermission(module.permission)) {

            this.toast(
                "شما مجوز دسترسی به این بخش را ندارید.",
                "warning"
            );

            return false;

        }

        this.state.currentModule = moduleId;

        if (
            module.route &&
            !module.route.startsWith("#")
        ) {

            window.location.href = module.route;

            return true;

        }

        this.emit("module:selected", { module });

        this.closeSidebar();

        return true;

    },

    /* ========================================================
       11. SEARCH
       ======================================================== */

    initializeSearch() {

        const input = document.querySelector(
            this.selectors.search
        );

        if (!input) return;

        let timer = null;

        input.addEventListener("input", () => {

            clearTimeout(timer);

            timer = setTimeout(() => {

                this.state.searchQuery =
                    input.value.trim().toLowerCase();

                this.searchContent();

            }, this.config.searchDebounce);

        });

    },

    searchContent() {

        const query = this.state.searchQuery;

        document.querySelectorAll(
            "[data-admin-searchable]"
        ).forEach(item => {

            const text = (
                item.dataset.searchText ||
                item.textContent ||
                ""
            ).toLowerCase();

            item.hidden =
                Boolean(query && !text.includes(query));

        });

        this.emit("search:changed", { query });

    },

    /* ========================================================
       12. FILTERS
       ======================================================== */

    setFilter(filter) {

        this.state.activeFilter = filter;

        document.querySelectorAll(
            "[data-admin-filter]"
        ).forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.adminFilter === filter
            );

        });

        document.querySelectorAll(
            "[data-admin-filterable]"
        ).forEach(item => {

            const category =
                item.dataset.adminCategory || "all";

            item.hidden =
                filter !== "all" && category !== filter;

        });

        this.emit("filter:changed", { filter });

    },

    /* ========================================================
       13. THEME
       ======================================================== */

    initializeTheme() {

        let theme = "light";

        try {

            theme =
                localStorage.getItem(
                    this.config.themeKey
                ) || "light";

        } catch (error) {

            console.warn(
                "[HAJAR] Theme storage unavailable."
            );

        }

        this.applyTheme(theme);

    },

    applyTheme(theme) {

        const selected =
            theme === "dark" ? "dark" : "light";

        document.documentElement.dataset.adminTheme =
            selected;

        document.body.classList.toggle(
            "admin-dark-theme",
            selected === "dark"
        );

        this.emit("theme:changed", {
            theme: selected
        });

    },

    toggleTheme() {

        const current =
            document.documentElement.dataset.adminTheme ||
            "light";

        const next =
            current === "light" ? "dark" : "light";

        try {

            localStorage.setItem(
                this.config.themeKey,
                next
            );

        } catch (error) {

            console.warn(
                "[HAJAR] Theme could not be saved."
            );

        }

        this.applyTheme(next);

    },

    /* ========================================================
       14. CLOCK
       ======================================================== */

    initializeClock() {

        const update = () => {

            const dateElement =
                document.querySelector("[data-admin-date]");

            const timeElement =
                document.querySelector("[data-admin-time]");

            const now = new Date();

            if (dateElement) {
                dateElement.textContent =
                    this.formatDate(now);
            }

            if (timeElement) {

                timeElement.textContent =
                    new Intl.DateTimeFormat("fa-IR", {
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "Asia/Tehran"
                    }).format(now);

            }

        };

        update();

        this.clockInterval =
            setInterval(update, 60000);

    },

    /* ========================================================
       15. TOOLTIPS
       ======================================================== */

    initializeTooltips() {

        document.querySelectorAll(
            "[data-admin-tooltip]"
        ).forEach(element => {

            element.setAttribute(
                "title",
                element.dataset.adminTooltip
            );

        });

    },

    /* ========================================================
       16. USER INTERFACE
       ======================================================== */

    updateUserInterface() {

        const user = this.state.currentUser;

        const name = document.querySelector(
            this.selectors.userName
        );

        const role = document.querySelector(
            this.selectors.userRole
        );

        if (name) {

            name.textContent =
                user?.name || "کاربر پنل مدیریت";

        }

        if (role) {

            role.textContent =
                this.getRoleLabel(user?.role);

        }

        this.updatePermissionsUI();

    },

    getRoleLabel(role) {

        const labels = {

            super_admin: "مدیر ارشد",

            admin: "مدیر",

            editor: "ویرایشگر",

            publisher: "ناشر",

            viewer: "مشاهده‌گر"

        };

        return labels[role] || "کاربر";

    },

    /* ========================================================
       17. PERMISSIONS
       ======================================================== */

    hasPermission(permission) {

        const role =
            this.state.currentUser?.role || "viewer";

        const allowed =
            this.permissions[role] || [];

        return allowed.includes(permission);

    },

    updatePermissionsUI() {

        document.querySelectorAll(
            "[data-admin-permission]"
        ).forEach(element => {

            const permission =
                element.dataset.adminPermission;

            element.hidden =
                !this.hasPermission(permission);

        });

    },

    /* ========================================================
       18. DEMO STATISTICS
       این اعداد نمونه‌اند، نه آمار واقعی مدرسه.
       ======================================================== */

    getDashboardStatistics() {

        return {

            news: this.state.contents.filter(
                item => item.type === "news"
            ).length,

            users: this.state.users.length,

            messages: this.state.messages.length,

            activities: this.state.activities.length

        };

    },

    updateDashboard() {

        const statistics =
            this.getDashboardStatistics();

        Object.entries(statistics).forEach(
            ([key, value]) => {

                const element =
                    document.querySelector(
                        `[data-admin-stat="${key}"]`
                    );

                if (element) {

                    element.textContent =
                        this.toPersianNumber(value);

                }

            }
        );

        this.emit("dashboard:updated", {
            statistics
        });

    },

    /* ========================================================
       19. CONTENT MANAGEMENT
       ======================================================== */

    addContent(content) {

        if (
            !content ||
            !content.id ||
            !content.title ||
            !content.type
        ) {

            throw new Error(
                "اطلاعات محتوای جدید کامل نیست."
            );

        }

        if (
            this.state.contents.some(
                item => item.id === String(content.id)
            )
        ) {

            throw new Error(
                "شناسه محتوا تکراری است."
            );

        }

        const newContent = {

            id: String(content.id),

            title: String(content.title),

            type: String(content.type),

            status: content.status || "draft",

            author: content.author || "مدیر",

            createdAt: new Date().toISOString(),

            updatedAt: new Date().toISOString()

        };

        this.state.contents.unshift(newContent);

        this.recordActivity(
            "content.created",
            `محتوای «${newContent.title}» ایجاد شد.`
        );

        this.updateDashboard();

        this.emit("content:created", {
            content: newContent
        });

        return newContent;

    },

    updateContent(id, updates = {}) {

        const content = this.state.contents.find(
            item => item.id === String(id)
        );

        if (!content) return false;

        const allowed = [
            "title",
            "type",
            "status",
            "author"
        ];

        allowed.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    updates,
                    key
                )
            ) {
                content[key] = updates[key];
            }

        });

        content.updatedAt = new Date().toISOString();

        this.recordActivity(
            "content.updated",
            `محتوای «${content.title}» ویرایش شد.`
        );

        this.updateDashboard();

        this.emit("content:updated", { content });

        return true;

    },

    deleteContent(id) {

        const content = this.state.contents.find(
            item => item.id === String(id)
        );

        if (!content) return false;

        this.state.contents =
            this.state.contents.filter(
                item => item.id !== String(id)
            );

        this.recordActivity(
            "content.deleted",
            `محتوای «${content.title}» حذف شد.`
        );

        this.updateDashboard();

        this.emit("content:deleted", { id });

        return true;

    },

    /* ========================================================
       20. USER MANAGEMENT
       ======================================================== */

    setUsers(users) {

        if (!Array.isArray(users)) {

            throw new TypeError(
                "فهرست کاربران باید آرایه باشد."
            );

        }

        this.state.users = users.map(user => ({

            id: String(user.id),

            name: String(user.name || ""),

            email: String(user.email || ""),

            role: this.config.roles.includes(user.role)
                ? user.role
                : "viewer",

            status: user.status || "active"

        }));

        this.updateDashboard();

        this.emit("users:updated", {
            count: this.state.users.length
        });

    },

    getUsers() {

        return this.state.users.map(
            user => ({ ...user })
        );

    },

    /* ========================================================
       21. MESSAGE MANAGEMENT
       ======================================================== */

    setMessages(messages) {

        if (!Array.isArray(messages)) {

            throw new TypeError(
                "فهرست پیام‌ها باید آرایه باشد."
            );

        }

        this.state.messages = messages.map(message => ({

            id: String(message.id),

            name: String(message.name || ""),

            subject: String(message.subject || ""),

            message: String(message.message || ""),

            status: message.status || "unread",

            createdAt: message.createdAt || null

        }));

        this.updateDashboard();

        this.emit("messages:updated", {
            count: this.state.messages.length
        });

    },

    markMessageRead(id) {

        const message = this.state.messages.find(
            item => item.id === String(id)
        );

        if (!message) return false;

        message.status = "read";

        this.emit("message:read", { id });

        return true;

    },

    /* ========================================================
       22. NOTIFICATIONS
       ======================================================== */

    addNotification(notification) {

        if (!notification?.title) {

            throw new Error(
                "عنوان اعلان الزامی است."
            );

        }

        const item = {

            id: this.createId("notification"),

            title: String(notification.title),

            message: String(notification.message || ""),

            type: notification.type || "info",

            read: false,

            createdAt: new Date().toISOString()

        };

        this.state.notifications.unshift(item);

        this.renderNotifications();

        this.emit("notification:added", {
            notification: item
        });

        return item;

    },

    markNotificationRead(id) {

        const notification =
            this.state.notifications.find(
                item => item.id === String(id)
            );

        if (!notification) return false;

        notification.read = true;

        this.renderNotifications();

        return true;

    },

    clearNotifications() {

        this.state.notifications = [];

        this.renderNotifications();

        this.emit("notifications:cleared");

    },

    renderNotifications() {

        const unread =
            this.state.notifications.filter(
                item => !item.read
            ).length;

        const counter = document.querySelector(
            this.selectors.notificationCount
        );

        if (counter) {

            counter.textContent =
                this.toPersianNumber(unread);

            counter.hidden = unread === 0;

        }

        const panel = document.querySelector(
            this.selectors.notificationPanel
        );

        if (!panel) return;

        if (!this.state.notifications.length) {

            panel.innerHTML = `
                <div class="admin-empty-state">
                    <i class="fa-regular fa-bell"></i>
                    <p>اعلان جدیدی وجود ندارد.</p>
                </div>
            `;

            return;

        }

        panel.innerHTML = `
            <div class="admin-notification-list">
                ${this.state.notifications.map(item => `
                    <article
                        class="admin-notification ${item.read ? "is-read" : ""}"
                    >
                        <div class="admin-notification-content">
                            <strong>
                                ${this.escapeHTML(item.title)}
                            </strong>

                            <p>
                                ${this.escapeHTML(item.message)}
                            </p>

                            <small>
                                ${this.formatDateTime(
                                    new Date(item.createdAt)
                                )}
                            </small>
                        </div>

                        ${!item.read ? `
                            <button
                                type="button"
                                data-notification-read="${this.escapeHTML(item.id)}"
                                aria-label="خواندن اعلان"
                            >
                                <i class="fa-solid fa-check"></i>
                            </button>
                        ` : ""}
                    </article>
                `).join("")}
            </div>

            <button
                type="button"
                data-notifications-clear
                class="admin-notification-clear"
            >
                پاک‌کردن اعلان‌ها
            </button>
        `;

    },

    toggleNotifications() {

        const panel = document.querySelector(
            this.selectors.notificationPanel
        );

        if (!panel) return;

        const open = panel.hidden;

        panel.hidden = !open;

        this.state.notificationPanelOpen = open;

    },

    closeNotifications() {

        const panel = document.querySelector(
            this.selectors.notificationPanel
        );

        if (panel) {
            panel.hidden = true;
        }

        this.state.notificationPanelOpen = false;

    },

    /* ========================================================
       23. ACTIVITY LOG
       ======================================================== */

    recordActivity(type, description) {

        const record = {

            id: this.createId("activity"),

            type,

            description: String(description),

            createdAt: new Date().toISOString(),

            user: this.state.currentUser?.name ||
                "کاربر پنل"

        };

        this.state.activities.unshift(record);

        this.state.activities =
            this.state.activities.slice(
                0,
                this.config.maxActivityRecords
            );

        this.emit("activity:recorded", {
            activity: record
        });

        return record;

    },

    getActivities() {

        return this.state.activities.map(
            item => ({ ...item })
        );

    },

    /* ========================================================
       24. LOCAL SETTINGS
       ======================================================== */

    loadLocalSettings() {

        try {

            const saved = localStorage.getItem(
                "hajar_admin_settings"
            );

            this.state.settings = saved
                ? JSON.parse(saved)
                : {};

        } catch (error) {

            this.state.settings = {};

        }

    },

    saveLocalSettings(settings) {

        this.state.settings = {
            ...this.state.settings,
            ...settings
        };

        try {

            localStorage.setItem(
                "hajar_admin_settings",
                JSON.stringify(this.state.settings)
            );

        } catch (error) {

            this.toast(
                "ذخیره تنظیمات در دستگاه امکان‌پذیر نیست.",
                "warning"
            );

            return false;

        }

        this.emit("settings:saved", {
            settings: this.state.settings
        });

        return true;

    },

    /* ========================================================
       25. TOAST NOTIFICATIONS
       ======================================================== */

    toast(message, type = "info") {

        let container = document.querySelector(
            this.selectors.toastContainer
        );

        if (!container) {

            container = document.createElement("div");

            container.className =
                "admin-toast-container";

            container.setAttribute(
                "data-admin-toast-container",
                ""
            );

            document.body.appendChild(container);

        }

        const toast = document.createElement("div");

        toast.className =
            `admin-toast admin-toast-${type}`;

        toast.setAttribute("role", "status");

        toast.textContent = String(message);

        container.appendChild(toast);

        requestAnimationFrame(() => {

            toast.classList.add("is-visible");

        });

        setTimeout(() => {

            toast.classList.remove("is-visible");

            setTimeout(() => toast.remove(), 300);

        }, 3500);

    },

    /* ========================================================
       26. LOGOUT
       ======================================================== */

    async logout() {

        const confirmed = window.confirm(
            "آیا برای خروج از پنل مدیریت مطمئن هستید؟"
        );

        if (!confirmed) return;

        try {

            if (window.HAJAR?.supabase?.state?.user) {

                await window.HAJAR.supabase.signOut();

            }

            this.recordActivity(
                "auth.logout",
                "خروج از پنل مدیریت"
            );

        } catch (error) {

            console.error(
                "[HAJAR ADMIN] Logout error:",
                error
            );

            this.toast(
                "خروج از حساب با مشکل مواجه شد.",
                "error"
            );

            return;

        }

        window.location.href = "login.html";

    },

    /* ========================================================
       27. GETTERS
       ======================================================== */

    getState() {

        return {

            initialized: this.state.initialized,

            currentModule: this.state.currentModule,

            notifications:
                this.state.notifications.length,

            users: this.state.users.length,

            messages: this.state.messages.length,

            contents: this.state.contents.length,

            activities: this.state.activities.length

        };

    },

    /* ========================================================
       28. CLEANUP
       ======================================================== */

    destroy() {

        if (this.clockInterval) {

            clearInterval(this.clockInterval);

            this.clockInterval = null;

        }

        this.closeSidebar();

        this.closeNotifications();

        this.state.initialized = false;

        this.emit("destroyed");

    }

};

/* ============================================================
   29. AUTOMATIC INITIALIZATION
   ============================================================ */

function initializeHajarAdmin() {

    if (!window.HAJAR?.admin) return;

    window.HAJAR.admin.init();

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHajarAdmin,
        { once: true }
    );

} else {

    initializeHajarAdmin();

}

/* ============================================================
   END OF HAJAR ADMIN ENGINE
   ============================================================ */
