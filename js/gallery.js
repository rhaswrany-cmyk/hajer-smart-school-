
/* ============================================================
   HAJAR DIGITAL SCHOOL
   PREMIUM GALLERY ENGINE
   Version: 1.0.0
   Persian RTL | Responsive | Modular
   ============================================================ */

"use strict";

window.HAJAR = window.HAJAR || {};

HAJAR.gallery = {

    version: "1.0.0",

    state: {
        items: [],
        filteredItems: [],
        activeCategory: "all",
        activeType: "all",
        searchQuery: "",
        activeSort: "newest",
        currentIndex: 0,
        lightboxOpen: false,
        initialized: false
    },

    selectors: {
        grid: "[data-gallery-grid]",
        search: "[data-gallery-search]",
        category: "[data-gallery-category]",
        type: "[data-gallery-type]",
        sort: "[data-gallery-sort]",
        count: "[data-gallery-count]",
        empty: "[data-gallery-empty]",
        lightbox: "[data-gallery-lightbox]",
        featured: "[data-gallery-featured]"
    },

    /* ========================================================
       01. SAMPLE GALLERY DATA
       این تصاویر نمونه هستند؛ مسیرها را با تصاویر واقعی عوض کن.
       ======================================================== */

    demoItems: [

        {
            id: "gallery-001",
            title: "لحظه‌های آموزشی",
            description: "نمونه‌ای از فعالیت‌های آموزشی مدرسه.",
            category: "آموزشی",
            type: "image",
            src: "assets/images/gallery/gallery-01.jpg",
            thumbnail: "assets/images/gallery/gallery-01.jpg",
            date: "2026-12-01",
            author: "تحریریه هاجر",
            featured: true,
            likes: 12,
            tags: ["آموزش", "مدرسه"]
        },

        {
            id: "gallery-002",
            title: "فعالیت‌های علمی",
            description: "نمونه‌ای از فعالیت‌های علمی دانش‌آموزان.",
            category: "علمی",
            type: "image",
            src: "assets/images/gallery/gallery-02.jpg",
            thumbnail: "assets/images/gallery/gallery-02.jpg",
            date: "2026-11-25",
            author: "تحریریه هاجر",
            featured: false,
            likes: 8,
            tags: ["علم", "پژوهش"]
        },

        {
            id: "gallery-003",
            title: "رویدادهای فرهنگی",
            description: "نمونه‌ای از برنامه‌های فرهنگی مدرسه.",
            category: "فرهنگی",
            type: "image",
            src: "assets/images/gallery/gallery-03.jpg",
            thumbnail: "assets/images/gallery/gallery-03.jpg",
            date: "2026-11-20",
            author: "تحریریه هاجر",
            featured: false,
            likes: 15,
            tags: ["فرهنگی", "هنر"]
        },

        {
            id: "gallery-004",
            title: "فعالیت‌های ورزشی",
            description: "نمونه‌ای از فعالیت‌های ورزشی.",
            category: "ورزشی",
            type: "image",
            src: "assets/images/gallery/gallery-04.jpg",
            thumbnail: "assets/images/gallery/gallery-04.jpg",
            date: "2026-11-15",
            author: "تحریریه هاجر",
            featured: false,
            likes: 10,
            tags: ["ورزش"]
        },

        {
            id: "gallery-005",
            title: "فیلم رویداد مدرسه",
            description: "ویدئوی نمونه برای نمایش قابلیت گالری.",
            category: "رویدادها",
            type: "video",
            src: "assets/videos/gallery/video-01.mp4",
            thumbnail: "assets/images/gallery/gallery-05.jpg",
            date: "2026-11-10",
            author: "تحریریه هاجر",
            featured: false,
            likes: 6,
            tags: ["ویدئو", "رویداد"]
        },

        {
            id: "gallery-006",
            title: "خلاقیت و فناوری",
            description: "نمونه‌ای از فعالیت‌های فناورانه.",
            category: "فناوری",
            type: "image",
            src: "assets/images/gallery/gallery-06.jpg",
            thumbnail: "assets/images/gallery/gallery-06.jpg",
            date: "2026-11-05",
            author: "تحریریه هاجر",
            featured: false,
            likes: 19,
            tags: ["فناوری", "خلاقیت"]
        }

    ],

    /* ========================================================
       02. INITIALIZATION
       ======================================================== */

    init() {

        if (this.state.initialized) return;

        this.state.items = [...this.demoItems];

        this.bindEvents();

        this.render();

        this.renderFeatured();

        this.updateStatistics();

        this.state.initialized = true;

        this.emit("initialized");

        console.info("[HAJAR GALLERY] Gallery engine initialized.");

    },

    /* ========================================================
       03. EVENT SYSTEM
       ======================================================== */

    emit(name, detail = {}) {

        document.dispatchEvent(
            new CustomEvent(`hajar:gallery:${name}`, {
                detail
            })
        );

    },

    /* ========================================================
       04. UTILITIES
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

        if (typeof window.formatPersianNumber === "function") {
            return window.formatPersianNumber(value);
        }

        return String(value).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
        );

    },

    debounce(callback, delay = 250) {

        let timer;

        return (...args) => {

            clearTimeout(timer);

            timer = setTimeout(
                () => callback(...args),
                delay
            );

        };

    },

    /* ========================================================
       05. EVENT BINDINGS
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
                    categoryButton.dataset.galleryCategory
                );

            }

            const typeButton = event.target.closest(
                this.selectors.type
            );

            if (typeButton) {

                this.setType(
                    typeButton.dataset.galleryType
                );

            }

            const sortButton = event.target.closest(
                this.selectors.sort
            );

            if (sortButton) {

                this.setSort(
                    sortButton.dataset.gallerySort
                );

            }

            const imageButton = event.target.closest(
                "[data-gallery-open]"
            );

            if (imageButton) {

                this.open(
                    imageButton.dataset.galleryOpen
                );

            }

            const closeButton = event.target.closest(
                "[data-gallery-close]"
            );

            if (closeButton) {
                this.close();
            }

            const nextButton = event.target.closest(
                "[data-gallery-next]"
            );

            if (nextButton) {
                this.next();
            }

            const previousButton = event.target.closest(
                "[data-gallery-previous]"
            );

            if (previousButton) {
                this.previous();
            }

            const likeButton = event.target.closest(
                "[data-gallery-like]"
            );

            if (likeButton) {

                this.toggleLike(
                    likeButton.dataset.galleryLike,
                    likeButton
                );

            }

        });

        document.addEventListener("keydown", event => {

            if (!this.state.lightboxOpen) return;

            if (event.key === "Escape") {
                this.close();
            }

            if (event.key === "ArrowRight") {
                this.next();
            }

            if (event.key === "ArrowLeft") {
                this.previous();
            }

        });

    },

    /* ========================================================
       06. CATEGORY FILTER
       ======================================================== */

    setCategory(category) {

        this.state.activeCategory = category || "all";

        document.querySelectorAll(
            this.selectors.category
        ).forEach(button => {

            const active =
                button.dataset.galleryCategory ===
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
       07. MEDIA TYPE FILTER
       ======================================================== */

    setType(type) {

        const allowed = [
            "all",
            "image",
            "video"
        ];

        if (!allowed.includes(type)) return;

        this.state.activeType = type;

        document.querySelectorAll(
            this.selectors.type
        ).forEach(button => {

            const active =
                button.dataset.galleryType === type;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        this.render();

        this.emit("type:changed", {
            type
        });

    },

    /* ========================================================
       08. SORTING
       ======================================================== */

    setSort(sort) {

        const allowed = [
            "newest",
            "oldest",
            "popular",
            "alphabetical"
        ];

        if (!allowed.includes(sort)) return;

        this.state.activeSort = sort;

        this.render();

        this.emit("sort:changed", {
            sort
        });

    },

    sortItems(items) {

        const result = [...items];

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
                    (a, b) =>
                        (b.likes || 0) - (a.likes || 0)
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
       09. SEARCH
       ======================================================== */

    searchItems(items) {

        const query = this.state.searchQuery;

        if (!query) return items;

        return items.filter(item => {

            const searchable = [

                item.title,
                item.description,
                item.category,
                item.author,
                ...(item.tags || [])

            ].join(" ").toLowerCase();

            return searchable.includes(query);

        });

    },

    /* ========================================================
       10. FILTER PIPELINE
       ======================================================== */

    getFilteredItems() {

        let result = [...this.state.items];

        if (this.state.activeCategory !== "all") {

            result = result.filter(
                item =>
                    item.category ===
                    this.state.activeCategory
            );

        }

        if (this.state.activeType !== "all") {

            result = result.filter(
                item =>
                    item.type === this.state.activeType
            );

        }

        result = this.searchItems(result);

        result = this.sortItems(result);

        this.state.filteredItems = result;

        return result;

    },

    /* ========================================================
       11. MEDIA CARD
       ======================================================== */

    createCard(item) {

        const card = document.createElement("article");

        card.className =
            `gallery-card gallery-${item.type}`;

        card.dataset.galleryId = item.id;

        const title = this.escapeHTML(item.title);

        const description =
            this.escapeHTML(item.description);

        const category =
            this.escapeHTML(item.category);

        const thumbnail =
            this.escapeHTML(item.thumbnail || item.src);

        const isVideo = item.type === "video";

        card.innerHTML = `

            <button
                type="button"
                class="gallery-media"
                data-gallery-open="${this.escapeHTML(item.id)}"
                aria-label="نمایش ${title}"
            >

                <img
                    src="${thumbnail}"
                    alt="${title}"
                    loading="lazy"
                    decoding="async"
                >

                ${
                    isVideo
                        ? `
                            <span class="gallery-play-icon"
                                  aria-hidden="true">
                                <i class="fa-solid fa-play"></i>
                            </span>
                        `
                        : ""
                }

                <span class="gallery-category">
                    ${category}
                </span>

            </button>

            <div class="gallery-card-content">

                <h3>${title}</h3>

                <p>${description}</p>

                <div class="gallery-card-footer">

                    <span>
                        ${this.escapeHTML(item.date)}
                    </span>

                    <button
                        type="button"
                        data-gallery-like="${this.escapeHTML(item.id)}"
                        class="gallery-like-button"
                        aria-label="پسندیدن تصویر"
                    >
                        <i class="fa-regular fa-heart"
                           aria-hidden="true"></i>

                        <span>
                            ${this.toPersianNumber(item.likes || 0)}
                        </span>
                    </button>

                </div>

            </div>

        `;

        return card;

    },

    /* ========================================================
       12. MAIN RENDER
       ======================================================== */

    render() {

        const container = document.querySelector(
            this.selectors.grid
        );

        if (!container) return;

        const items = this.getFilteredItems();

        container.replaceChildren();

        if (!items.length) {

            this.showEmpty();

        } else {

            this.hideEmpty();

            items.forEach(item => {

                container.appendChild(
                    this.createCard(item)
                );

            });

        }

        this.updateCount(items.length);

        this.updateStatistics();

        this.emit("rendered", {
            count: items.length
        });

    },

    /* ========================================================
       13. EMPTY STATE
       ======================================================== */

    showEmpty() {

        const element = document.querySelector(
            this.selectors.empty
        );

        if (element) {
            element.hidden = false;
        }

    },

    hideEmpty() {

        const element = document.querySelector(
            this.selectors.empty
        );

        if (element) {
            element.hidden = true;
        }

    },

    /* ========================================================
       14. COUNTER
       ======================================================== */

    updateCount(count) {

        const element = document.querySelector(
            this.selectors.count
        );

        if (!element) return;

        element.textContent =
            `${this.toPersianNumber(count)} اثر`;

    },

    updateStatistics() {

        const stats = {

            total: this.state.items.length,

            images: this.state.items.filter(
                item => item.type === "image"
            ).length,

            videos: this.state.items.filter(
                item => item.type === "video"
            ).length,

            categories: new Set(
                this.state.items.map(item => item.category)
            ).size

        };

        Object.entries(stats).forEach(([key, value]) => {

            const element = document.querySelector(
                `[data-gallery-stat="${key}"]`
            );

            if (element) {
                element.textContent =
                    this.toPersianNumber(value);
            }

        });

        this.emit("statistics:updated", stats);

    },

    /* ========================================================
       15. FEATURED ITEMS
       ======================================================== */

    renderFeatured() {

        const container = document.querySelector(
            this.selectors.featured
        );

        if (!container) return;

        const featured = this.state.items.filter(
            item => item.featured
        );

        container.replaceChildren();

        featured.forEach(item => {

            container.appendChild(
                this.createCard(item)
            );

        });

    },

    /* ========================================================
       16. LIGHTBOX
       ======================================================== */

    open(id) {

        const items = this.getFilteredItems();

        const index = items.findIndex(
            item => item.id === id
        );

        if (index < 0) return;

        this.state.currentIndex = index;

        this.state.lightboxOpen = true;

        this.renderLightbox();

        const lightbox = document.querySelector(
            this.selectors.lightbox
        );

        if (lightbox) {

            lightbox.hidden = false;

            lightbox.classList.add("is-open");

            lightbox.setAttribute("aria-hidden", "false");

        }

        document.body.classList.add("gallery-lightbox-active");

        this.emit("opened", {
            item: items[index]
        });

    },

    renderLightbox() {

        const container = document.querySelector(
            this.selectors.lightbox
        );

        if (!container) return;

        const item =
            this.state.filteredItems[this.state.currentIndex];

        if (!item) return;

        const mediaContainer = container.querySelector(
            "[data-gallery-lightbox-media]"
        );

        const title = container.querySelector(
            "[data-gallery-lightbox-title]"
        );

        const description = container.querySelector(
            "[data-gallery-lightbox-description]"
        );

        if (mediaContainer) {

            mediaContainer.replaceChildren();

            if (item.type === "video") {

                const video = document.createElement("video");

                video.src = item.src;

                video.controls = true;

                video.playsInline = true;

                video.preload = "metadata";

                video.className = "gallery-lightbox-video";

                mediaContainer.appendChild(video);

            } else {

                const image = document.createElement("img");

                image.src = item.src;

                image.alt = item.title;

                image.className = "gallery-lightbox-image";

                mediaContainer.appendChild(image);

            }

        }

        if (title) {
            title.textContent = item.title;
        }

        if (description) {
            description.textContent = item.description || "";
        }

        const counter = container.querySelector(
            "[data-gallery-lightbox-counter]"
        );

        if (counter) {

            counter.textContent =
                `${this.toPersianNumber(this.state.currentIndex + 1)} / ` +
                `${this.toPersianNumber(this.state.filteredItems.length)}`;

        }

    },

    /* ========================================================
       17. LIGHTBOX NAVIGATION
       ======================================================== */

    next() {

        const items = this.state.filteredItems;

        if (!items.length) return;

        this.state.currentIndex =
            (this.state.currentIndex + 1) % items.length;

        this.renderLightbox();

    },

    previous() {

        const items = this.state.filteredItems;

        if (!items.length) return;

        this.state.currentIndex =
            (
                this.state.currentIndex - 1 + items.length
            ) % items.length;

        this.renderLightbox();

    },

    close() {

        if (!this.state.lightboxOpen) return;

        const container = document.querySelector(
            this.selectors.lightbox
        );

        if (container) {

            const video = container.querySelector("video");

            if (video) {
                video.pause();
                video.removeAttribute("src");
                video.load();
            }

            container.classList.remove("is-open");

            container.hidden = true;

            container.setAttribute("aria-hidden", "true");

        }

        this.state.lightboxOpen = false;

        document.body.classList.remove(
            "gallery-lightbox-active"
        );

        this.emit("closed");

    },

    /* ========================================================
       18. LIKE SYSTEM
       فقط نمایشی و در حافظه مرورگر است.
       ======================================================== */

    toggleLike(id, button) {

        const item = this.state.items.find(
            media => media.id === id
        );

        if (!item || !button) return;

        const liked =
            button.dataset.liked === "true";

        item.likes = Math.max(
            0,
            (Number(item.likes) || 0) + (liked ? -1 : 1)
        );

        button.dataset.liked = String(!liked);

        button.classList.toggle("liked", !liked);

        const count = button.querySelector("span");

        if (count) {
            count.textContent =
                this.toPersianNumber(item.likes);
        }

        const icon = button.querySelector("i");

        if (icon) {

            icon.classList.toggle("fa-solid", !liked);

            icon.classList.toggle("fa-regular", liked);

        }

        this.updateStatistics();

        this.emit("like:changed", {
            id,
            liked: !liked,
            count: item.likes
        });

    },

    /* ========================================================
       19. ADD MEDIA
       افزودن محلی؛ انتشار واقعی نیازمند بک‌اند است.
       ======================================================== */

    addItem(item) {

        if (
            !item ||
            !item.id ||
            !item.title ||
            !item.src
        ) {
            throw new Error(
                "شناسه، عنوان و مسیر رسانه الزامی است."
            );
        }

        if (
            this.state.items.some(
                existing => existing.id === item.id
            )
        ) {
            throw new Error(
                "شناسه رسانه تکراری است."
            );
        }

        if (!["image", "video"].includes(item.type)) {
            throw new Error(
                "نوع رسانه باید image یا video باشد."
            );
        }

        const newItem = {

            id: String(item.id),

            title: String(item.title),

            description: String(item.description || ""),

            category: String(item.category || "عمومی"),

            type: item.type,

            src: String(item.src),

            thumbnail: String(item.thumbnail || item.src),

            date: item.date || new Date().toISOString(),

            author: String(item.author || "تحریریه هاجر"),

            featured: Boolean(item.featured),

            likes: 0,

            tags: Array.isArray(item.tags)
                ? item.tags.map(String)
                : []

        };

        this.state.items.unshift(newItem);

        this.render();

        this.renderFeatured();

        this.emit("item:added", {
            item: newItem
        });

        return newItem;

    },

    /* ========================================================
       20. UPDATE MEDIA
       ======================================================== */

    updateItem(id, updates = {}) {

        const item = this.state.items.find(
            media => media.id === String(id)
        );

        if (!item) return false;

        const allowed = [
            "title",
            "description",
            "category",
            "type",
            "src",
            "thumbnail",
            "date",
            "author",
            "featured",
            "tags"
        ];

        allowed.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    updates,
                    key
                )
            ) {
                item[key] = updates[key];
            }

        });

        this.render();

        this.renderFeatured();

        this.emit("item:updated", {
            item
        });

        return true;

    },

    /* ========================================================
       21. DELETE MEDIA
       ======================================================== */

    deleteItem(id) {

        const before = this.state.items.length;

        this.state.items =
            this.state.items.filter(
                item => item.id !== String(id)
            );

        const deleted =
            this.state.items.length < before;

        if (!deleted) return false;

        this.render();

        this.renderFeatured();

        this.updateStatistics();

        this.emit("item:deleted", {
            id
        });

        return true;

    },

    /* ========================================================
       22. RESET FILTERS
       ======================================================== */

    resetFilters() {

        this.state.activeCategory = "all";

        this.state.activeType = "all";

        this.state.activeSort = "newest";

        this.state.searchQuery = "";

        const search = document.querySelector(
            this.selectors.search
        );

        if (search) search.value = "";

        this.setCategory("all");

        this.setType("all");

        this.setSort("newest");

        this.render();

    },

    /* ========================================================
       23. PUBLIC API
       ======================================================== */

    getAll() {

        return [...this.state.items];

    },

    getById(id) {

        return this.state.items.find(
            item => item.id === String(id)
        ) || null;

    },

    getCategories() {

        return [
            ...new Set(
                this.state.items.map(item => item.category)
            )
        ];

    },

    getStatistics() {

        return {

            total: this.state.items.length,

            images: this.state.items.filter(
                item => item.type === "image"
            ).length,

            videos: this.state.items.filter(
                item => item.type === "video"
            ).length,

            likes: this.state.items.reduce(
                (sum, item) =>
                    sum + (Number(item.likes) || 0),
                0
            )

        };

    }

};

/* ============================================================
   24. AUTO INITIALIZATION
   ============================================================ */

function initializeHajarGallery() {

    if (
        window.HAJAR &&
        window.HAJAR.gallery &&
        !window.HAJAR.gallery.state.initialized
    ) {

        window.HAJAR.gallery.init();

    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHajarGallery,
        { once: true }
    );

} else {

    initializeHajarGallery();

}

/* ============================================================
   END OF HAJAR GALLERY ENGINE
   ============================================================ */
