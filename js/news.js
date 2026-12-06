
/* ============================================================
   HAJAR DIGITAL SCHOOL
   NEWS MANAGEMENT ENGINE
   Version: 1.0.0
   Persian RTL | Responsive | Modular
   ============================================================ */

"use strict";

/* ============================================================
   01. NEWS NAMESPACE
   ============================================================ */

window.HAJAR = window.HAJAR || {};

HAJAR.news = {

    version: "1.0.0",

    state: {
        articles: [],
        filteredArticles: [],
        categories: [],
        searchQuery: "",
        activeCategory: "all",
        activeSort: "newest",
        activePeriod: "all",
        currentPage: 1,
        itemsPerPage: 6,
        totalPages: 1,
        isLoading: false,
        initialized: false
    },

    selectors: {
        grid: "[data-news-grid]",
        search: "[data-news-search]",
        category: "[data-news-category]",
        sort: "[data-news-sort]",
        period: "[data-news-period]",
        pagination: "[data-news-pagination]",
        count: "[data-news-count]",
        empty: "[data-news-empty]",
        loading: "[data-news-loading]",
        featured: "[data-news-featured]",
        ticker: "[data-news-ticker]"
    },

    /* ========================================================
       02. SAMPLE DATA
       این داده‌ها صرفاً نمونه آزمایشی هستند.
       با اطلاعات واقعی مدرسه جایگزین شوند.
       ======================================================== */

    demoArticles: [

        {
            id: "demo-001",
            title: "آغاز فصل تازه‌ای از فعالیت‌های علمی در هاجر",
            excerpt: "گزارشی نمونه از برنامه‌های علمی و آموزشی مدرسه.",
            category: "علمی",
            author: "تحریریه هاجر",
            date: "2026-12-01",
            image: "assets/images/news/news-01.jpg",
            views: 128,
            likes: 24,
            featured: true,
            breaking: true,
            status: "published",
            tags: ["علمی", "آموزشی"],
            url: "article.html?id=demo-001"
        },

        {
            id: "demo-002",
            title: "برنامه‌های فرهنگی و هنری مدرسه",
            excerpt: "معرفی نمونه‌ای از فعالیت‌های فرهنگی و هنری دانش‌آموزان.",
            category: "فرهنگی",
            author: "تحریریه هاجر",
            date: "2026-11-27",
            image: "assets/images/news/news-02.jpg",
            views: 96,
            likes: 18,
            featured: false,
            breaking: false,
            status: "published",
            tags: ["فرهنگی", "هنری"],
            url: "article.html?id=demo-002"
        },

        {
            id: "demo-003",
            title: "نگاهی به فعالیت‌های ورزشی دانش‌آموزان",
            excerpt: "مروری بر برنامه‌های ورزشی و فعالیت‌های گروهی مدرسه.",
            category: "ورزشی",
            author: "تحریریه هاجر",
            date: "2026-11-20",
            image: "assets/images/news/news-03.jpg",
            views: 74,
            likes: 15,
            featured: false,
            breaking: false,
            status: "published",
            tags: ["ورزشی"],
            url: "article.html?id=demo-003"
        },

        {
            id: "demo-004",
            title: "معرفی برنامه‌های آموزشی جدید",
            excerpt: "نمونه‌ای از اطلاع‌رسانی درباره برنامه‌های آموزشی.",
            category: "آموزشی",
            author: "تحریریه هاجر",
            date: "2026-11-15",
            image: "assets/images/news/news-04.jpg",
            views: 63,
            likes: 11,
            featured: false,
            breaking: false,
            status: "published",
            tags: ["آموزشی"],
            url: "article.html?id=demo-004"
        },

        {
            id: "demo-005",
            title: "رویدادهای دانش‌آموزی و برنامه‌های آینده",
            excerpt: "اطلاع‌رسانی نمونه درباره رویدادهای مدرسه.",
            category: "رویدادها",
            author: "تحریریه هاجر",
            date: "2026-11-10",
            image: "assets/images/news/news-05.jpg",
            views: 52,
            likes: 9,
            featured: false,
            breaking: false,
            status: "published",
            tags: ["رویداد"],
            url: "article.html?id=demo-005"
        },

        {
            id: "demo-006",
            title: "فعالیت‌های فناوری و خلاقیت",
            excerpt: "نمونه‌ای از معرفی فعالیت‌های فناورانه و خلاقانه.",
            category: "فناوری",
            author: "تحریریه هاجر",
            date: "2026-11-04",
            image: "assets/images/news/news-06.jpg",
            views: 41,
            likes: 7,
            featured: false,
            breaking: false,
            status: "published",
            tags: ["فناوری", "خلاقیت"],
            url: "article.html?id=demo-006"
        }

    ],

    /* ========================================================
       03. INITIALIZATION
       ======================================================== */

    init() {

        if (this.state.initialized) return;

        this.state.articles = [...this.demoArticles];

        this.collectCategories();

        this.bindEvents();

        this.render();

        this.renderFeatured();

        this.renderTicker();

        this.state.initialized = true;

        this.emit("initialized");

        console.info("[HAJAR NEWS] News engine initialized.");

    },

    /* ========================================================
       04. EVENT SYSTEM
       ======================================================== */

    emit(eventName, detail = {}) {

        document.dispatchEvent(
            new CustomEvent(`hajar:news:${eventName}`, {
                detail
            })
        );

    },

    /* ========================================================
       05. CATEGORY MANAGEMENT
       ======================================================== */

    collectCategories() {

        const categories = new Set();

        this.state.articles.forEach(article => {

            if (article.category) {
                categories.add(article.category);
            }

        });

        this.state.categories = [
            ...categories
        ];

    },

    /* ========================================================
       06. EVENT BINDINGS
       ======================================================== */

    bindEvents() {

        const search = document.querySelector(
            this.selectors.search
        );

        if (search) {

            search.addEventListener(
                "input",
                this.debounce(() => {

                    this.state.searchQuery =
                        search.value.trim().toLowerCase();

                    this.state.currentPage = 1;

                    this.render();

                }, 250)
            );

        }

        document.addEventListener("click", event => {

            const categoryButton = event.target.closest(
                this.selectors.category
            );

            if (categoryButton) {

                this.setCategory(
                    categoryButton.dataset.newsCategory
                );

            }

            const pageButton = event.target.closest(
                "[data-news-page]"
            );

            if (pageButton) {

                this.goToPage(
                    Number(pageButton.dataset.newsPage)
                );

            }

            const sortButton = event.target.closest(
                this.selectors.sort
            );

            if (sortButton) {

                this.setSort(
                    sortButton.dataset.newsSort
                );

            }

            const likeButton = event.target.closest(
                "[data-news-like]"
            );

            if (likeButton) {

                this.toggleLike(
                    likeButton.dataset.newsLike,
                    likeButton
                );

            }

        });

        const period = document.querySelector(
            this.selectors.period
        );

        if (period) {

            period.addEventListener("change", () => {

                this.state.activePeriod = period.value;

                this.state.currentPage = 1;

                this.render();

            });

        }

    },

    /* ========================================================
       07. DEBOUNCE
       ======================================================== */

    debounce(callback, delay = 250) {

        let timer;

        return (...args) => {

            clearTimeout(timer);

            timer = setTimeout(() => {
                callback(...args);
            }, delay);

        };

    },

    /* ========================================================
       08. CATEGORY FILTER
       ======================================================== */

    setCategory(category) {

        this.state.activeCategory = category || "all";

        this.state.currentPage = 1;

        document.querySelectorAll(
            this.selectors.category
        ).forEach(button => {

            const active =
                button.dataset.newsCategory ===
                this.state.activeCategory;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        this.render();

        this.emit("category:changed", {
            category
        });

    },

    /* ========================================================
       09. SORTING
       ======================================================== */

    setSort(sort) {

        const allowed = [
            "newest",
            "oldest",
            "popular",
            "most-liked",
            "alphabetical"
        ];

        if (!allowed.includes(sort)) return;

        this.state.activeSort = sort;

        this.state.currentPage = 1;

        this.render();

        this.emit("sort:changed", {
            sort
        });

    },

    sortArticles(articles) {

        const result = [...articles];

        switch (this.state.activeSort) {

            case "newest":

                return result.sort(
                    (a, b) =>
                        new Date(b.date) - new Date(a.date)
                );

            case "oldest":

                return result.sort(
                    (a, b) =>
                        new Date(a.date) - new Date(b.date)
                );

            case "popular":

                return result.sort(
                    (a, b) => b.views - a.views
                );

            case "most-liked":

                return result.sort(
                    (a, b) => b.likes - a.likes
                );

            case "alphabetical":

                return result.sort(
                    (a, b) =>
                        a.title.localeCompare(b.title, "fa")
                );

            default:

                return result;

        }

    },

    /* ========================================================
       10. DATE FILTER
       ======================================================== */

    filterByPeriod(articles) {

        const period = this.state.activePeriod;

        if (period === "all") return articles;

        const now = new Date();

        const start = new Date();

        if (period === "today") {

            start.setHours(0, 0, 0, 0);

        } else if (period === "week") {

            start.setDate(now.getDate() - 7);

        } else if (period === "month") {

            start.setMonth(now.getMonth() - 1);

        } else if (period === "year") {

            start.setFullYear(now.getFullYear() - 1);

        } else {

            return articles;

        }

        return articles.filter(article => {

            const date = new Date(article.date);

            return !Number.isNaN(date.getTime()) &&
                date >= start &&
                date <= now;

        });

    },

    /* ========================================================
       11. SEARCH ENGINE
       ======================================================== */

    searchArticles(articles) {

        const query = this.state.searchQuery;

        if (!query) return articles;

        return articles.filter(article => {

            const searchable = [

                article.title,
                article.excerpt,
                article.category,
                article.author,
                ...(article.tags || [])

            ].join(" ").toLowerCase();

            return searchable.includes(query);

        });

    },

    /* ========================================================
       12. FILTER PIPELINE
       ======================================================== */

    getFilteredArticles() {

        let result = [...this.state.articles];

        result = result.filter(
            article => article.status === "published"
        );

        if (this.state.activeCategory !== "all") {

            result = result.filter(
                article =>
                    article.category ===
                    this.state.activeCategory
            );

        }

        result = this.searchArticles(result);

        result = this.filterByPeriod(result);

        result = this.sortArticles(result);

        this.state.filteredArticles = result;

        return result;

    },

    /* ========================================================
       13. PAGINATION
       ======================================================== */

    getPaginatedArticles(articles) {

        const total = articles.length;

        const size = Math.max(
            1,
            Number(this.state.itemsPerPage) || 6
        );

        this.state.totalPages = Math.max(
            1,
            Math.ceil(total / size)
        );

        this.state.currentPage = Math.min(
            this.state.currentPage,
            this.state.totalPages
        );

        const start =
            (this.state.currentPage - 1) * size;

        return articles.slice(
            start,
            start + size
        );

    },

    goToPage(page) {

        if (
            !Number.isInteger(page) ||
            page < 1 ||
            page > this.state.totalPages
        ) return;

        this.state.currentPage = page;

        this.render();

        const grid = document.querySelector(
            this.selectors.grid
        );

        if (grid) {
            grid.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    },

    renderPagination() {

        const container = document.querySelector(
            this.selectors.pagination
        );

        if (!container) return;

        container.replaceChildren();

        const total = this.state.totalPages;

        if (total <= 1) return;

        for (let page = 1; page <= total; page++) {

            const button = document.createElement("button");

            button.type = "button";

            button.textContent = this.toPersianNumber(page);

            button.dataset.newsPage = String(page);

            button.className =
                "pagination-button" +
                (
                    page === this.state.currentPage
                        ? " active"
                        : ""
                );

            button.setAttribute(
                "aria-label",
                `صفحه ${this.toPersianNumber(page)}`
            );

            button.setAttribute(
                "aria-current",
                page === this.state.currentPage
                    ? "page"
                    : "false"
            );

            container.appendChild(button);

        }

    },

    /* ========================================================
       14. HTML ESCAPING
       ======================================================== */

    escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]
        );

    },

    /* ========================================================
       15. CARD TEMPLATE
       ======================================================== */

    createCard(article) {

        const card = document.createElement("article");

        card.className = "news-card";

        card.dataset.newsId = article.id;

        const title = this.escapeHTML(article.title);

        const excerpt = this.escapeHTML(article.excerpt);

        const category = this.escapeHTML(article.category);

        const author = this.escapeHTML(article.author);

        const image = this.escapeHTML(article.image);

        const url = this.escapeHTML(article.url);

        const date = this.escapeHTML(article.date);

        const views = this.toPersianNumber(
            Number(article.views) || 0
        );

        const likes = this.toPersianNumber(
            Number(article.likes) || 0
        );

        card.innerHTML = `

            <a class="news-card-image" href="${url}"
               aria-label="مشاهده خبر ${title}">

                <img
                    src="${image}"
                    alt="${title}"
                    loading="lazy"
                    decoding="async"
                >

                <span class="news-category">
                    ${category}
                </span>

            </a>

            <div class="news-card-content">

                <div class="news-card-meta">

                    <span>${date}</span>

                    <span>${author}</span>

                </div>

                <h3 class="news-card-title">
                    <a href="${url}">
                        ${title}
                    </a>
                </h3>

                <p class="news-card-excerpt">
                    ${excerpt}
                </p>

                <div class="news-card-footer">

                    <span class="news-views">
                        <i class="fa-regular fa-eye"
                           aria-hidden="true"></i>
                        ${views}
                    </span>

                    <button
                        type="button"
                        class="news-like-button"
                        data-news-like="${this.escapeHTML(article.id)}"
                        aria-label="پسندیدن خبر"
                    >
                        <i class="fa-regular fa-heart"
                           aria-hidden="true"></i>
                        <span>${likes}</span>
                    </button>

                    <a class="news-read-more" href="${url}">
                        ادامه خبر
                        <span aria-hidden="true">←</span>
                    </a>

                </div>

            </div>

        `;

        return card;

    },

    /* ========================================================
       16. MAIN RENDERER
       ======================================================== */

    render() {

        const grid = document.querySelector(
            this.selectors.grid
        );

        if (!grid) return;

        const filtered = this.getFilteredArticles();

        const paginated =
            this.getPaginatedArticles(filtered);

        grid.replaceChildren();

        if (!paginated.length) {

            this.showEmptyState();

        } else {

            paginated.forEach(article => {

                grid.appendChild(
                    this.createCard(article)
                );

            });

            this.hideEmptyState();

        }

        this.updateCount(filtered.length);

        this.renderPagination();

        this.emit("rendered", {
            count: filtered.length,
            page: this.state.currentPage
        });

    },

    /* ========================================================
       17. EMPTY STATE
       ======================================================== */

    showEmptyState() {

        const empty = document.querySelector(
            this.selectors.empty
        );

        if (empty) {
            empty.hidden = false;
        }

    },

    hideEmptyState() {

        const empty = document.querySelector(
            this.selectors.empty
        );

        if (empty) {
            empty.hidden = true;
        }

    },

    /* ========================================================
       18. RESULTS COUNT
       ======================================================== */

    updateCount(count) {

        const element = document.querySelector(
            this.selectors.count
        );

        if (!element) return;

        element.textContent =
            `${this.toPersianNumber(count)} خبر`;

    },

    /* ========================================================
       19. FEATURED NEWS
       ======================================================== */

    renderFeatured() {

        const container = document.querySelector(
            this.selectors.featured
        );

        if (!container) return;

        const article = this.state.articles.find(
            item =>
                item.featured &&
                item.status === "published"
        );

        if (!article) return;

        const card = this.createCard(article);

        card.classList.add("featured-news-card");

        container.replaceChildren(card);

    },

    /* ========================================================
       20. BREAKING NEWS TICKER
       ======================================================== */

    renderTicker() {

        const container = document.querySelector(
            this.selectors.ticker
        );

        if (!container) return;

        const breaking = this.state.articles.filter(
            article =>
                article.breaking &&
                article.status === "published"
        );

        container.replaceChildren();

        if (!breaking.length) {
            container.hidden = true;
            return;
        }

        container.hidden = false;

        breaking.forEach(article => {

            const link = document.createElement("a");

            link.href = article.url;

            link.textContent = article.title;

            link.className = "ticker-item";

            container.appendChild(link);

        });

    },

    /* ========================================================
       21. LIKE SYSTEM
       توجه: این نسخه فقط نمایشی و محلی است.
       ======================================================== */

    toggleLike(articleId, button) {

        const article = this.state.articles.find(
            item => item.id === articleId
        );

        if (!article || !button) return;

        const liked =
            button.dataset.liked === "true";

        article.likes = Math.max(
            0,
            Number(article.likes) + (liked ? -1 : 1)
        );

        button.dataset.liked = String(!liked);

        button.classList.toggle(
            "liked",
            !liked
        );

        const count = button.querySelector("span");

        if (count) {
            count.textContent =
                this.toPersianNumber(article.likes);
        }

        const icon = button.querySelector("i");

        if (icon) {
            icon.classList.toggle(
                "fa-solid",
                !liked
            );

            icon.classList.toggle(
                "fa-regular",
                liked
            );
        }

        this.emit("like:changed", {
            articleId,
            liked: !liked,
            count: article.likes
        });

    },

    /* ========================================================
       22. ARTICLE LOOKUP
       ======================================================== */

    getArticleById(id) {

        return this.state.articles.find(
            article => article.id === String(id)
        ) || null;

    },

    /* ========================================================
       23. ADD ARTICLE
       فقط برای داده‌های محلی؛ انتشار واقعی نیازمند بک‌اند است.
       ======================================================== */

    addArticle(article) {

        if (!article || !article.id || !article.title) {
            throw new Error(
                "شناسه و عنوان خبر الزامی است."
            );
        }

        if (
            this.state.articles.some(
                item => item.id === article.id
            )
        ) {
            throw new Error(
                "این شناسه خبر قبلاً استفاده شده است."
            );
        }

        const newArticle = {

            id: String(article.id),

            title: String(article.title),

            excerpt: String(article.excerpt || ""),

            category: String(article.category || "عمومی"),

            author: String(article.author || "تحریریه هاجر"),

            date: article.date || new Date().toISOString(),

            image: String(article.image || ""),

            views: 0,

            likes: 0,

            featured: Boolean(article.featured),

            breaking: Boolean(article.breaking),

            status: article.status || "draft",

            tags: Array.isArray(article.tags)
                ? article.tags.map(String)
                : [],

            url: String(
                article.url ||
                `article.html?id=${encodeURIComponent(article.id)}`
            )

        };

        this.state.articles.unshift(newArticle);

        this.collectCategories();

        this.render();

        this.renderFeatured();

        this.renderTicker();

        this.emit("article:added", {
            article: newArticle
        });

        return newArticle;

    },

    /* ========================================================
       24. UPDATE ARTICLE
       ======================================================== */

    updateArticle(id, updates = {}) {

        const article = this.getArticleById(id);

        if (!article) return false;

        const allowed = [
            "title",
            "excerpt",
            "category",
            "author",
            "date",
            "image",
            "featured",
            "breaking",
            "status",
            "tags",
            "url"
        ];

        allowed.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    updates,
                    key
                )
            ) {
                article[key] = updates[key];
            }

        });

        this.collectCategories();

        this.render();

        this.renderFeatured();

        this.renderTicker();

        this.emit("article:updated", {
            article
        });

        return true;

    },

    /* ========================================================
       25. DELETE ARTICLE
       حذف محلی؛ جایگزین حذف امن از دیتابیس نیست.
       ======================================================== */

    deleteArticle(id) {

        const before = this.state.articles.length;

        this.state.articles =
            this.state.articles.filter(
                article => article.id !== String(id)
            );

        const deleted =
            this.state.articles.length < before;

        if (!deleted) return false;

        this.collectCategories();

        this.render();

        this.renderFeatured();

        this.renderTicker();

        this.emit("article:deleted", {
            id
        });

        return true;

    },

    /* ========================================================
       26. PERSIAN NUMBER FORMAT
       ======================================================== */

    toPersianNumber(value) {

        const number = Number(value);

        if (
            typeof window.formatPersianNumber === "function"
        ) {
            return window.formatPersianNumber(
                Number.isFinite(number) ? number : value
            );
        }

        return String(value).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
        );

    },

    /* ========================================================
       27. RESET FILTERS
       ======================================================== */

    resetFilters() {

        this.state.searchQuery = "";

        this.state.activeCategory = "all";

        this.state.activeSort = "newest";

        this.state.activePeriod = "all";

        this.state.currentPage = 1;

        const search = document.querySelector(
            this.selectors.search
        );

        if (search) search.value = "";

        const period = document.querySelector(
            this.selectors.period
        );

        if (period) period.value = "all";

        this.setCategory("all");

        this.render();

    },

    /* ========================================================
       28. PUBLIC DATA API
       ======================================================== */

    getAll() {

        return [...this.state.articles];

    },

    getPublished() {

        return this.state.articles.filter(
            article => article.status === "published"
        );

    },

    getCategories() {

        return [...this.state.categories];

    },

    getStatistics() {

        const published = this.getPublished();

        return {

            total: published.length,

            views: published.reduce(
                (sum, article) =>
                    sum + (Number(article.views) || 0),
                0
            ),

            likes: published.reduce(
                (sum, article) =>
                    sum + (Number(article.likes) || 0),
                0
            ),

            featured: published.filter(
                article => article.featured
            ).length,

            breaking: published.filter(
                article => article.breaking
            ).length

        };

    }

};

/* ============================================================
   29. DOM INITIALIZATION
   ============================================================ */

function initializeHajarNews() {

    if (
        window.HAJAR &&
        window.HAJAR.news &&
        !window.HAJAR.news.state.initialized
    ) {

        window.HAJAR.news.init();

    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHajarNews,
        { once: true }
    );

} else {

    initializeHajarNews();

}

/* ============================================================
   END OF HAJAR NEWS ENGINE
   ============================================================ */
