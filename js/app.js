
/* ============================================================
   HAJAR DIGITAL SCHOOL
   CORE APPLICATION ENGINE
   Version: 1.0.0
   Persian RTL | Mobile First
   ============================================================ */

"use strict";

/* ============================================================
   01. APPLICATION NAMESPACE
   ============================================================ */

window.HAJAR = window.HAJAR || {};

HAJAR.version = "1.0.0";
HAJAR.initialized = false;

HAJAR.state = {
    currentPage: "",
    menuOpen: false,
    scrollPosition: 0,
    isScrolling: false,
    isOnline: navigator.onLine,
    reducedMotion: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
};

HAJAR.elements = {
    header: null,
    menuToggle: null,
    navigation: null,
    backToTop: null,
    notificationContainer: null
};

HAJAR.modules = {};

/* ============================================================
   02. SAFE UTILITIES
   ============================================================ */

HAJAR.utils = {

    select(selector, parent = document) {
        return parent.querySelector(selector);
    },

    selectAll(selector, parent = document) {
        return [...parent.querySelectorAll(selector)];
    },

    exists(element) {
        return element instanceof Element;
    },

    debounce(callback, delay = 300) {
        let timeout;

        return (...args) => {
            clearTimeout(timeout);

            timeout = setTimeout(() => {
                callback(...args);
            }, delay);
        };
    },

    throttle(callback, limit = 100) {
        let waiting = false;

        return (...args) => {
            if (waiting) return;

            callback(...args);
            waiting = true;

            setTimeout(() => {
                waiting = false;
            }, limit);
        };
    },

    prefersReducedMotion() {
        return window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
    },

    getConfig(path, fallback) {
        if (typeof window.getConfig !== "function") {
            return fallback;
        }

        return window.getConfig(path, fallback);
    },

    formatNumber(value) {
        if (typeof window.formatPersianNumber === "function") {
            return window.formatPersianNumber(value);
        }

        return String(value);
    },

    getCurrentPage() {
        return location.pathname.split("/").pop() || "index.html";
    },

    createElement(tag, className = "", text = "") {
        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text) {
            element.textContent = text;
        }

        return element;
    }
};

/* ============================================================
   03. EVENT SYSTEM
   ============================================================ */

HAJAR.events = {

    emit(name, detail = {}) {
        document.dispatchEvent(
            new CustomEvent(`hajar:${name}`, {
                detail
            })
        );
    },

    on(name, callback, options = {}) {
        document.addEventListener(
            `hajar:${name}`,
            callback,
            options
        );
    },

    once(name, callback) {
        document.addEventListener(
            `hajar:${name}`,
            callback,
            { once: true }
        );
    }
};

/* ============================================================
   04. APPLICATION LOGGER
   ============================================================ */

HAJAR.logger = {

    info(message, data = null) {
        if (HAJAR.utils.getConfig("debug", false)) {
            console.info(`[HAJAR] ${message}`, data ?? "");
        }
    },

    warn(message, data = null) {
        console.warn(`[HAJAR WARNING] ${message}`, data ?? "");
    },

    error(message, error = null) {
        console.error(`[HAJAR ERROR] ${message}`, error ?? "");
    }
};

/* ============================================================
   05. PAGE INFORMATION
   ============================================================ */

HAJAR.page = {

    init() {
        const page = HAJAR.utils.getCurrentPage();

        HAJAR.state.currentPage = page;

        document.body.dataset.page = page.replace(".html", "");

        this.setActiveNavigation();

        this.updatePageTitle();

        HAJAR.events.emit("page:ready", {
            page
        });
    },

    updatePageTitle() {
        const title = document.querySelector("[data-page-title]");

        if (!title) return;

        const pageTitle = title.textContent.trim();

        if (
            pageTitle &&
            typeof window.getPageTitle === "function"
        ) {
            document.title = window.getPageTitle(pageTitle);
        }
    },

    setActiveNavigation() {
        const currentPage = HAJAR.state.currentPage;

        HAJAR.utils.selectAll(
            ".main-nav a, .sidebar-nav a, [data-route]"
        ).forEach(link => {

            const href = link.getAttribute("href");

            if (!href) return;

            const linkPage = href.split("?")[0].split("/").pop();

            const active = linkPage === currentPage;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }
};

/* ============================================================
   06. HEADER SYSTEM
   ============================================================ */

HAJAR.header = {

    init() {
        this.element = HAJAR.utils.select(
            ".site-header, .main-header, header"
        );

        if (!this.element) return;

        this.update();

        window.addEventListener(
            "scroll",
            HAJAR.utils.throttle(() => {
                this.update();
            }, 80),
            { passive: true }
        );
    },

    update() {
        if (!this.element) return;

        const scrolled = window.scrollY > 40;

        this.element.classList.toggle(
            "is-scrolled",
            scrolled
        );

        this.element.dataset.scrolled = String(scrolled);
    }
};

/* ============================================================
   07. MOBILE NAVIGATION
   ============================================================ */

HAJAR.navigation = {

    init() {
        this.button = HAJAR.utils.select(
            ".menu-toggle, [data-menu-toggle]"
        );

        this.menu = HAJAR.utils.select(
            ".main-nav, [data-navigation]"
        );

        if (!this.button || !this.menu) return;

        this.button.setAttribute("aria-expanded", "false");

        this.button.setAttribute("aria-controls", "hajar-navigation");

        if (!this.menu.id) {
            this.menu.id = "hajar-navigation";
        }

        this.button.addEventListener("click", () => {
            this.toggle();
        });

        this.menu.addEventListener("click", event => {
            if (event.target.closest("a")) {
                this.close();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                this.close();
            }
        });

        document.addEventListener("click", event => {
            if (
                !this.menu.contains(event.target) &&
                !this.button.contains(event.target)
            ) {
                this.close();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 900) {
                this.close();
            }
        });
    },

    open() {
        if (!this.menu || !this.button) return;

        this.menu.classList.add("open");

        this.button.classList.add("active");

        this.button.setAttribute("aria-expanded", "true");

        HAJAR.state.menuOpen = true;

        HAJAR.events.emit("navigation:open");
    },

    close() {
        if (!this.menu || !this.button) return;

        this.menu.classList.remove("open");

        this.button.classList.remove("active");

        this.button.setAttribute("aria-expanded", "false");

        HAJAR.state.menuOpen = false;

        HAJAR.events.emit("navigation:close");
    },

    toggle() {
        if (HAJAR.state.menuOpen) {
            this.close();
        } else {
            this.open();
        }
    }
};

/* ============================================================
   08. SCROLL MANAGER
   ============================================================ */

HAJAR.scroll = {

    init() {
        this.handleScroll();

        window.addEventListener(
            "scroll",
            HAJAR.utils.throttle(() => {
                this.handleScroll();
            }, 100),
            { passive: true }
        );
    },

    handleScroll() {
        const position = window.scrollY;

        HAJAR.state.scrollPosition = position;

        HAJAR.state.isScrolling = position > 0;

        HAJAR.events.emit("scroll:update", {
            position,
            direction: position > this.previousPosition
                ? "down"
                : "up"
        });

        this.previousPosition = position;

        HAJAR.backToTop.update();
    },

    toTop() {
        window.scrollTo({
            top: 0,
            behavior: HAJAR.state.reducedMotion
                ? "instant"
                : "smooth"
        });
    },

    toElement(element) {
        if (!element) return;

        element.scrollIntoView({
            behavior: HAJAR.state.reducedMotion
                ? "instant"
                : "smooth",
            block: "start"
        });
    }
};

/* ============================================================
   09. BACK TO TOP
   ============================================================ */

HAJAR.backToTop = {

    init() {
        this.button = HAJAR.utils.select(
            ".back-to-top, [data-back-to-top]"
        );

        if (!this.button) return;

        this.button.addEventListener("click", () => {
            HAJAR.scroll.toTop();
        });

        this.update();
    },

    update() {
        if (!this.button) return;

        const visible = window.scrollY > 400;

        this.button.classList.toggle("visible", visible);

        this.button.setAttribute(
            "aria-hidden",
            String(!visible)
        );

        this.button.tabIndex = visible ? 0 : -1;
    }
};

/* ============================================================
   10. SCROLL REVEAL ENGINE
   ============================================================ */

HAJAR.reveal = {

    observer: null,

    init() {
        const items = HAJAR.utils.selectAll(
            ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-blur"
        );

        if (!items.length) return;

        if (
            HAJAR.state.reducedMotion ||
            !("IntersectionObserver" in window)
        ) {
            items.forEach(item => {
                item.classList.add("visible");
            });

            return;
        }

        this.observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("visible");

                    this.observer.unobserve(entry.target);
                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );

        items.forEach(item => {
            this.observer.observe(item);
        });
    },

    refresh() {
        if (this.observer) {
            this.observer.disconnect();
        }

        this.init();
    }
};

/* ============================================================
   11. ACTIVE SECTION TRACKER
   ============================================================ */

HAJAR.sections = {

    init() {
        const sections = HAJAR.utils.selectAll(
            "main section[id], [data-section-id]"
        );

        const links = HAJAR.utils.selectAll(
            '.main-nav a[href*="#"]'
        );

        if (!sections.length || !links.length) return;

        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const id = entry.target.id ||
                        entry.target.dataset.sectionId;

                    links.forEach(link => {

                        const active = link.hash === `#${id}`;

                        link.classList.toggle("active", active);

                    });

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach(section => {
            observer.observe(section);
        });
    }
};

/* ============================================================
   12. SMOOTH ANCHOR NAVIGATION
   ============================================================ */

HAJAR.anchors = {

    init() {
        document.addEventListener("click", event => {

            const link = event.target.closest('a[href^="#"]');

            if (!link) return;

            const hash = link.getAttribute("href");

            if (!hash || hash === "#") return;

            const target = document.querySelector(hash);

            if (!target) return;

            event.preventDefault();

            HAJAR.scroll.toElement(target);

            history.replaceState(null, "", hash);
        });
    }
};

/* ============================================================
   13. PERSIAN DATE SYSTEM
   ============================================================ */

HAJAR.date = {

    init() {
        this.update();

        const dateElements = HAJAR.utils.selectAll(
            "[data-persian-date]"
        );

        if (!dateElements.length) return;

        this.interval = setInterval(() => {
            this.update();
        }, 60000);
    },

    update() {
        const date = new Intl.DateTimeFormat("fa-IR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        }).format(new Date());

        HAJAR.utils.selectAll(
            "[data-persian-date]"
        ).forEach(element => {
            element.textContent = date;
        });
    }
};

/* ============================================================
   14. NOTIFICATION SYSTEM
   ============================================================ */

HAJAR.notifications = {

    container: null,

    init() {
        this.container = document.querySelector(
            ".toast-container, [data-toast-container]"
        );

        if (!this.container) {
            this.container = HAJAR.utils.createElement(
                "div",
                "toast-container"
            );

            this.container.setAttribute(
                "aria-live",
                "polite"
            );

            this.container.setAttribute(
                "aria-atomic",
                "false"
            );

            document.body.appendChild(this.container);
        }
    },

    show(message, type = "info", duration = 4000) {

        if (!this.container) this.init();

        const allowedTypes = [
            "success",
            "error",
            "warning",
            "info"
        ];

        if (!allowedTypes.includes(type)) {
            type = "info";
        }

        const toast = HAJAR.utils.createElement(
            "div",
            `toast toast-${type}`,
            message
        );

        toast.setAttribute("role", "status");

        this.container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add("show");
        });

        const timeout = setTimeout(() => {
            this.remove(toast);
        }, duration);

        toast.addEventListener("click", () => {
            clearTimeout(timeout);
            this.remove(toast);
        });
    },

    remove(toast) {
        if (!toast || !toast.isConnected) return;

        toast.classList.remove("show");

        setTimeout(() => {
            toast.remove();
        }, 250);
    },

    success(message) {
        this.show(message, "success");
    },

    error(message) {
        this.show(message, "error");
    },

    warning(message) {
        this.show(message, "warning");
    },

    info(message) {
        this.show(message, "info");
    }
};

/* ============================================================
   15. ONLINE / OFFLINE STATUS
   ============================================================ */

HAJAR.network = {

    init() {

        window.addEventListener("online", () => {

            HAJAR.state.isOnline = true;

            HAJAR.notifications.success(
                "اتصال اینترنت برقرار شد."
            );

            HAJAR.events.emit("network:online");
        });

        window.addEventListener("offline", () => {

            HAJAR.state.isOnline = false;

            HAJAR.notifications.warning(
                "اتصال اینترنت قطع شده است."
            );

            HAJAR.events.emit("network:offline");
        });

    }
};

/* ============================================================
   16. IMAGE LAZY LOADING
   ============================================================ */

HAJAR.images = {

    init() {

        const images = HAJAR.utils.selectAll(
            "img[data-src]"
        );

        if (!images.length) return;

        if (!("IntersectionObserver" in window)) {

            images.forEach(image => {
                image.src = image.dataset.src;
                image.removeAttribute("data-src");
            });

            return;
        }

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const image = entry.target;

                    image.src = image.dataset.src;

                    image.removeAttribute("data-src");

                    observer.unobserve(image);

                });

            },
            {
                rootMargin: "200px"
            }
        );

        images.forEach(image => {
            observer.observe(image);
        });
    }
};

/* ============================================================
   17. EXTERNAL LINKS
   ============================================================ */

HAJAR.links = {

    init() {

        HAJAR.utils.selectAll(
            'a[href^="http"]'
        ).forEach(link => {

            const external =
                link.hostname !== window.location.hostname;

            if (!external) return;

            link.setAttribute("rel", "noopener noreferrer");

            if (
                HAJAR.utils.getConfig(
                    "website.externalLinksInNewTab",
                    true
                )
            ) {
                link.setAttribute("target", "_blank");
            }

        });
    }
};

/* ============================================================
   18. FORM VALIDATION
   ============================================================ */

HAJAR.forms = {

    init() {

        HAJAR.utils.selectAll("form[data-validate]").forEach(form => {

            form.addEventListener("submit", event => {

                if (!form.checkValidity()) {

                    event.preventDefault();

                    form.reportValidity();

                    HAJAR.notifications.warning(
                        "لطفاً اطلاعات خواسته‌شده را کامل کنید."
                    );

                    return;
                }

                HAJAR.events.emit("form:valid", {
                    form
                });

            });

        });

    }
};

/* ============================================================
   19. ACCORDION SYSTEM
   ============================================================ */

HAJAR.accordion = {

    init() {

        HAJAR.utils.selectAll(
            "[data-accordion-trigger]"
        ).forEach(trigger => {

            trigger.addEventListener("click", () => {

                const panelId = trigger.getAttribute(
                    "aria-controls"
                );

                const panel = panelId
                    ? document.getElementById(panelId)
                    : trigger.nextElementSibling;

                if (!panel) return;

                const isOpen =
                    trigger.getAttribute("aria-expanded") === "true";

                trigger.setAttribute(
                    "aria-expanded",
                    String(!isOpen)
                );

                panel.hidden = isOpen;

            });

        });

    }
};

/* ============================================================
   20. TOOLTIP SYSTEM
   ============================================================ */

HAJAR.tooltips = {

    init() {

        HAJAR.utils.selectAll("[data-tooltip]").forEach(element => {

            const text = element.dataset.tooltip;

            if (!text) return;

            element.setAttribute("aria-label", text);

        });

    }
};

/* ============================================================
   21. COPY TO CLIPBOARD
   ============================================================ */

HAJAR.clipboard = {

    async copy(text) {

        if (!navigator.clipboard) {
            HAJAR.notifications.warning(
                "امکان کپی خودکار در این مرورگر فراهم نیست."
            );

            return false;
        }

        try {

            await navigator.clipboard.writeText(text);

            HAJAR.notifications.success(
                "متن با موفقیت کپی شد."
            );

            return true;

        } catch (error) {

            HAJAR.logger.error(
                "Clipboard operation failed.",
                error
            );

            HAJAR.notifications.error(
                "کپی کردن انجام نشد."
            );

            return false;
        }

    }
};

/* ============================================================
   22. KEYBOARD ACCESSIBILITY
   ============================================================ */

HAJAR.accessibility = {

    init() {

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                HAJAR.navigation.close();

            }

        });

        document.addEventListener("click", event => {

            const copyButton = event.target.closest(
                "[data-copy]"
            );

            if (!copyButton) return;

            HAJAR.clipboard.copy(
                copyButton.dataset.copy
            );

        });

    }
};

/* ============================================================
   23. FOOTER YEAR
   ============================================================ */

HAJAR.footer = {

    init() {

        const year = new Date().getFullYear();

        HAJAR.utils.selectAll(
            "[data-current-year]"
        ).forEach(element => {

            element.textContent =
                HAJAR.utils.formatNumber(year);

        });

    }
};

/* ============================================================
   24. GLOBAL ERROR HANDLING
   ============================================================ */

HAJAR.errors = {

    init() {

        window.addEventListener("error", event => {

            HAJAR.logger.error(
                "Application error.",
                event.error || event.message
            );

        });

        window.addEventListener(
            "unhandledrejection",
            event => {

                HAJAR.logger.error(
                    "Unhandled asynchronous error.",
                    event.reason
                );

            }
        );

    }
};

/* ============================================================
   25. APPLICATION INITIALIZATION
   ============================================================ */

HAJAR.init = function () {

    if (HAJAR.initialized) return;

    HAJAR.logger.info("Initializing HAJAR Core...");

    HAJAR.page.init();

    HAJAR.header.init();

    HAJAR.navigation.init();

    HAJAR.scroll.init();

    HAJAR.backToTop.init();

    HAJAR.reveal.init();

    HAJAR.sections.init();

    HAJAR.anchors.init();

    HAJAR.date.init();

    HAJAR.notifications.init();

    HAJAR.network.init();

    HAJAR.images.init();

    HAJAR.links.init();

    HAJAR.forms.init();

    HAJAR.accordion.init();

    HAJAR.tooltips.init();

    HAJAR.accessibility.init();

    HAJAR.footer.init();

    HAJAR.errors.init();

    HAJAR.initialized = true;

    HAJAR.events.emit("app:initialized", {
        version: HAJAR.version,
        page: HAJAR.state.currentPage
    });

    HAJAR.logger.info(
        "HAJAR Core initialized successfully."
    );

};

/* ============================================================
   26. DOM READY
   ============================================================ */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        HAJAR.init,
        { once: true }
    );

} else {

    HAJAR.init();

}

/* ============================================================
   END OF HAJAR CORE APPLICATION ENGINE
   ============================================================ */
