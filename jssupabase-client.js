
/* ============================================================
   HAJAR DIGITAL SCHOOL
   SUPABASE CLIENT ENGINE
   Version: 1.0.0

   Database | Authentication | Storage | Realtime
   Persian RTL | Browser SDK v2
   ============================================================ */

"use strict";

/* ============================================================
   01. NAMESPACE
   ============================================================ */

window.HAJAR = window.HAJAR || {};

HAJAR.supabase = {

    version: "1.0.0",

    client: null,

    state: {
        initialized: false,
        connected: false,
        user: null,
        session: null,
        subscriptions: [],
        initializing: false
    },

    config: {
        tables: {
            news: "news",
            events: "events",
            achievements: "achievements",
            gallery: "gallery",
            library: "library",
            timetable: "timetable",
            messages: "messages",
            profiles: "profiles",
            settings: "site_settings",
            activity: "admin_activity"
        },

        buckets: {
            images: "hajar-images",
            documents: "hajar-documents",
            videos: "hajar-videos"
        },

        limits: {
            image: 10 * 1024 * 1024,
            video: 100 * 1024 * 1024,
            document: 20 * 1024 * 1024
        },

        allowedTypes: {
            image: [
                "image/jpeg",
                "image/png",
                "image/webp",
                "image/gif"
            ],

            video: [
                "video/mp4",
                "video/webm"
            ],

            document: [
                "application/pdf"
            ]
        }
    },

    /* ========================================================
       02. EVENT SYSTEM
       ======================================================== */

    emit(name, detail = {}) {

        document.dispatchEvent(
            new CustomEvent(`hajar:supabase:${name}`, {
                detail
            })
        );

    },

    /* ========================================================
       03. UTILITIES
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

    getErrorMessage(error) {

        if (!error) {
            return "خطای نامشخص رخ داده است.";
        }

        const messages = {
            "Invalid login credentials":
                "ایمیل یا رمز عبور صحیح نیست.",

            "Email not confirmed":
                "ایمیل حساب هنوز تأیید نشده است.",

            "User already registered":
                "این حساب قبلاً ثبت شده است.",

            "Password should be at least 6 characters":
                "رمز عبور باید حداقل ۶ کاراکتر باشد.",

            "JWT expired":
                "نشست شما منقضی شده است. دوباره وارد شوید."
        };

        return messages[error.message] ||
            error.message ||
            "ارتباط با سرویس با مشکل مواجه شد.";

    },

    assertConnected() {

        if (!this.client || !this.state.connected) {
            throw new Error(
                "اتصال Supabase برقرار نیست. تنظیمات را بررسی کنید."
            );
        }

        return this.client;

    },

    /* ========================================================
       04. CONFIGURATION
       ======================================================== */

    getBackendConfig() {

        const config =
            window.HAJAR_CONFIG?.backend?.supabase;

        if (!config) {
            throw new Error(
                "تنظیمات Supabase در config.js پیدا نشد."
            );
        }

        return config;

    },

    getTable(name) {

        return this.config.tables[name] || name;

    },

    getBucket(name) {

        return this.config.buckets[name] || name;

    },

    /* ========================================================
       05. INITIALIZATION
       ======================================================== */

    async init() {

        if (this.state.initialized) {
            return this.client;
        }

        if (this.state.initializing) {
            throw new Error(
                "راه‌اندازی Supabase در حال انجام است."
            );
        }

        this.state.initializing = true;

        try {

            const config = this.getBackendConfig();

            if (config.enabled !== true) {

                throw new Error(
                    "اتصال Supabase در config.js غیرفعال است."
                );

            }

            const url = config.url;

            const key =
                config.publishableKey ||
                config.anonKey;

            if (!url || !key) {

                throw new Error(
                    "آدرس پروژه و کلید عمومی Supabase وارد نشده‌اند."
                );

            }

            if (
                !window.supabase ||
                typeof window.supabase.createClient !== "function"
            ) {

                throw new Error(
                    "کتابخانه Supabase بارگذاری نشده است."
                );

            }

            this.client = window.supabase.createClient(
                url,
                key,
                {
                    auth: {
                        autoRefreshToken: true,
                        persistSession: true,
                        detectSessionInUrl: true
                    },

                    global: {
                        headers: {
                            "X-Client-Info":
                                "hajar-digital-school/1.0.0"
                        }
                    }
                }
            );

            this.state.connected = true;

            await this.restoreSession();

            this.bindAuthEvents();

            this.state.initialized = true;

            this.emit("connected");

            console.info(
                "[HAJAR] Supabase connection initialized."
            );

            return this.client;

        } catch (error) {

            this.state.connected = false;

            this.emit("connection:error", {
                message: this.getErrorMessage(error)
            });

            console.error(
                "[HAJAR SUPABASE]",
                error
            );

            throw error;

        } finally {

            this.state.initializing = false;

        }

    },

    /* ========================================================
       06. AUTHENTICATION EVENTS
       ======================================================== */

    bindAuthEvents() {

        const { data } =
            this.client.auth.onAuthStateChange(
                (event, session) => {

                    this.state.session = session || null;

                    this.state.user =
                        session?.user || null;

                    this.emit("auth:changed", {
                        event,
                        user: this.state.user
                    });

                }
            );

        this.authSubscription =
            data?.subscription || null;

    },

    /* ========================================================
       07. RESTORE SESSION
       ======================================================== */

    async restoreSession() {

        const { data, error } =
            await this.client.auth.getSession();

        if (error) throw error;

        this.state.session =
            data.session || null;

        this.state.user =
            data.session?.user || null;

        this.emit("session:restored", {
            user: this.state.user
        });

        return this.state.session;

    },

    /* ========================================================
       08. AUTH - SIGN IN
       ======================================================== */

    async signIn(email, password) {

        this.assertConnected();

        if (!email || !password) {
            throw new Error(
                "ایمیل و رمز عبور را وارد کنید."
            );
        }

        const { data, error } =
            await this.client.auth.signInWithPassword({
                email: email.trim(),
                password
            });

        if (error) throw error;

        this.state.user = data.user;

        this.state.session = data.session;

        this.emit("auth:signed-in", {
            user: data.user
        });

        return data;

    },

    /* ========================================================
       09. AUTH - SIGN UP
       ======================================================== */

    async signUp({
        email,
        password,
        name
    }) {

        this.assertConnected();

        if (!email || !password) {
            throw new Error(
                "ایمیل و رمز عبور الزامی است."
            );
        }

        const { data, error } =
            await this.client.auth.signUp({

                email: email.trim(),

                password,

                options: {
                    data: {
                        full_name: name || ""
                    }
                }

            });

        if (error) throw error;

        this.emit("auth:sign-up", {
            user: data.user
        });

        return data;

    },

    /* ========================================================
       10. AUTH - SIGN OUT
       ======================================================== */

    async signOut() {

        this.assertConnected();

        const { error } =
            await this.client.auth.signOut();

        if (error) throw error;

        this.state.user = null;

        this.state.session = null;

        this.emit("auth:signed-out");

        return true;

    },

    /* ========================================================
       11. PASSWORD RESET
       ======================================================== */

    async resetPassword(email, redirectTo) {

        this.assertConnected();

        if (!email) {
            throw new Error(
                "ایمیل را وارد کنید."
            );
        }

        const options = {};

        if (redirectTo) {
            options.redirectTo = redirectTo;
        }

        const { data, error } =
            await this.client.auth.resetPasswordForEmail(
                email.trim(),
                options
            );

        if (error) throw error;

        this.emit("auth:password-reset-requested");

        return data;

    },

    /* ========================================================
       12. UPDATE PASSWORD
       ======================================================== */

    async updatePassword(newPassword) {

        this.assertConnected();

        if (!newPassword || newPassword.length < 8) {

            throw new Error(
                "رمز عبور باید حداقل ۸ کاراکتر داشته باشد."
            );

        }

        const { data, error } =
            await this.client.auth.updateUser({
                password: newPassword
            });

        if (error) throw error;

        this.emit("auth:password-updated");

        return data;

    },

    /* ========================================================
       13. CURRENT USER
       ======================================================== */

    async getCurrentUser() {

        this.assertConnected();

        const { data, error } =
            await this.client.auth.getUser();

        if (error) throw error;

        this.state.user = data.user || null;

        return data.user;

    },

    /* ========================================================
       14. AUTHORIZATION HELPER
       ======================================================== */

    requireUser() {

        if (!this.state.user) {

            throw new Error(
                "برای انجام این عملیات باید وارد حساب شوید."
            );

        }

        return this.state.user;

    },

    /* ========================================================
       15. DATABASE - GET MANY
       ======================================================== */

    async getMany(
        table,
        {
            select = "*",
            filters = {},
            orderBy = "created_at",
            ascending = false,
            limit = 50
        } = {}
    ) {

        this.assertConnected();

        let query = this.client
            .from(this.getTable(table))
            .select(select);

        Object.entries(filters).forEach(
            ([column, value]) => {

                if (value === null) {
                    query = query.is(column, null);
                } else {
                    query = query.eq(column, value);
                }

            }
        );

        if (orderBy) {

            query = query.order(orderBy, {
                ascending
            });

        }

        if (limit) {
            query = query.limit(
                Math.min(Math.max(limit, 1), 500)
            );
        }

        const { data, error } = await query;

        if (error) throw error;

        return data || [];

    },

    /* ========================================================
       16. DATABASE - GET ONE
       ======================================================== */

    async getById(table, id, select = "*") {

        this.assertConnected();

        if (!id) {
            throw new Error(
                "شناسه رکورد الزامی است."
            );
        }

        const { data, error } =
            await this.client
                .from(this.getTable(table))
                .select(select)
                .eq("id", id)
                .maybeSingle();

        if (error) throw error;

        return data;

    },

    /* ========================================================
       17. DATABASE - INSERT
       ======================================================== */

    async insert(table, record) {

        this.assertConnected();

        this.requireUser();

        if (
            !record ||
            typeof record !== "object" ||
            Array.isArray(record)
        ) {

            throw new Error(
                "اطلاعات ارسالی معتبر نیست."
            );

        }

        const { data, error } =
            await this.client
                .from(this.getTable(table))
                .insert(record)
                .select()
                .single();

        if (error) throw error;

        this.emit("database:inserted", {
            table
        });

        return data;

    },

    /* ========================================================
       18. DATABASE - UPDATE
       ======================================================== */

    async update(table, id, updates) {

        this.assertConnected();

        this.requireUser();

        if (!id || !updates) {
            throw new Error(
                "شناسه و اطلاعات ویرایش الزامی هستند."
            );
        }

        const { data, error } =
            await this.client
                .from(this.getTable(table))
                .update(updates)
                .eq("id", id)
                .select()
                .maybeSingle();

        if (error) throw error;

        this.emit("database:updated", {
            table,
            id
        });

        return data;

    },

    /* ========================================================
       19. DATABASE - DELETE
       ======================================================== */

    async delete(table, id) {

        this.assertConnected();

        this.requireUser();

        if (!id) {
            throw new Error(
                "شناسه رکورد الزامی است."
            );
        }

        const { error } =
            await this.client
                .from(this.getTable(table))
                .delete()
                .eq("id", id);

        if (error) throw error;

        this.emit("database:deleted", {
            table,
            id
        });

        return true;

    },

    /* ========================================================
       20. NEWS
       ======================================================== */

    news: {

        async getAll(options = {}) {

            return HAJAR.supabase.getMany(
                "news",
                options
            );

        },

        async getById(id) {

            return HAJAR.supabase.getById(
                "news",
                id
            );

        },

        async create(record) {

            return HAJAR.supabase.insert(
                "news",
                record
            );

        },

        async update(id, record) {

            return HAJAR.supabase.update(
                "news",
                id,
                record
            );

        },

        async delete(id) {

            return HAJAR.supabase.delete(
                "news",
                id
            );

        }

    },

    /* ========================================================
       21. EVENTS
       ======================================================== */

    events: {

        async getAll(options = {}) {

            return HAJAR.supabase.getMany(
                "events",
                options
            );

        },

        async create(record) {

            return HAJAR.supabase.insert(
                "events",
                record
            );

        }

    },

    /* ========================================================
       22. GALLERY
       ======================================================== */

    gallery: {

        async getAll(options = {}) {

            return HAJAR.supabase.getMany(
                "gallery",
                options
            );

        },

        async create(record) {

            return HAJAR.supabase.insert(
                "gallery",
                record
            );

        }

    },

    /* ========================================================
       23. MESSAGES
       ======================================================== */

    messages: {

        async create(record) {

            HAJAR.supabase.assertConnected();

            const { data, error } =
                await HAJAR.supabase.client
                    .from(
                        HAJAR.supabase.getTable("messages")
                    )
                    .insert(record)
                    .select()
                    .single();

            if (error) throw error;

            return data;

        },

        async getAll(options = {}) {

            return HAJAR.supabase.getMany(
                "messages",
                options
            );

        }

    },

    /* ========================================================
       24. STORAGE - VALIDATE FILE
       ======================================================== */

    validateFile(file, type) {

        if (!(file instanceof File)) {

            throw new Error(
                "فایل انتخاب‌شده معتبر نیست."
            );

        }

        const allowed =
            this.config.allowedTypes[type];

        const limit =
            this.config.limits[type];

        if (!allowed || !limit) {

            throw new Error(
                "نوع فایل پشتیبانی نمی‌شود."
            );

        }

        if (!allowed.includes(file.type)) {

            throw new Error(
                "فرمت این فایل مجاز نیست."
            );

        }

        if (file.size > limit) {

            throw new Error(
                "حجم فایل از محدودیت مجاز بیشتر است."
            );

        }

        return true;

    },

    /* ========================================================
       25. STORAGE - UPLOAD
       ======================================================== */

    async uploadFile(
        file,
        {
            type = "image",
            folder = "uploads",
            fileName = null,
            upsert = false
        } = {}
    ) {

        this.assertConnected();

        this.requireUser();

        this.validateFile(file, type);

        const bucket = this.getBucket(
            type === "image"
                ? "images"
                : type === "video"
                    ? "videos"
                    : "documents"
        );

        const safeName = (
            fileName ||
            file.name.replace(/[^a-zA-Z0-9._-]/g, "-")
        );

        const safeFolder = String(folder)
            .split("/")
            .filter(part =>
                part &&
                part !== "." &&
                part !== ".."
            )
            .map(part =>
                part.replace(/[^a-zA-Z0-9_-]/g, "-")
            )
            .join("/");

        const uniqueName =
            `${crypto.randomUUID()}-${safeName}`;

        const path = [
            this.state.user.id,
            safeFolder,
            uniqueName
        ].filter(Boolean).join("/");

        const { data, error } =
            await this.client
                .storage
                .from(bucket)
                .upload(path, file, {
                    cacheControl: "3600",
                    upsert
                });

        if (error) throw error;

        this.emit("storage:uploaded", {
            bucket,
            path: data.path
        });

        return {
            bucket,
            path: data.path
        };

    },

    /* ========================================================
       26. STORAGE - PUBLIC URL
       ======================================================== */

    getPublicUrl(bucket, path) {

        this.assertConnected();

        const { data } =
            this.client
                .storage
                .from(this.getBucket(bucket))
                .getPublicUrl(path);

        return data.publicUrl;

    },

    /* ========================================================
       27. STORAGE - SIGNED URL
       برای فایل‌های خصوصی
       ======================================================== */

    async getSignedUrl(
        bucket,
        path,
        expiresIn = 300
    ) {

        this.assertConnected();

        this.requireUser();

        const seconds = Math.min(
            Math.max(Number(expiresIn) || 300, 60),
            3600
        );

        const { data, error } =
            await this.client
                .storage
                .from(this.getBucket(bucket))
                .createSignedUrl(path, seconds);

        if (error) throw error;

        return data.signedUrl;

    },

    /* ========================================================
       28. STORAGE - DELETE
       ======================================================== */

    async deleteFile(bucket, path) {

        this.assertConnected();

        this.requireUser();

        if (!path) {
            throw new Error(
                "مسیر فایل مشخص نشده است."
            );
        }

        const { data, error } =
            await this.client
                .storage
                .from(this.getBucket(bucket))
                .remove([path]);

        if (error) throw error;

        this.emit("storage:deleted", {
            bucket,
            path
        });

        return data;

    },

    /* ========================================================
       29. REALTIME SUBSCRIPTIONS
       ======================================================== */

    subscribe(
        table,
        callback,
        event = "*"
    ) {

        this.assertConnected();

        if (typeof callback !== "function") {

            throw new TypeError(
                "تابع دریافت رویداد معتبر نیست."
            );

        }

        const channelName =
            `hajar-${table}-${crypto.randomUUID()}`;

        const channel = this.client
            .channel(channelName)
            .on(
                "postgres_changes",
                {
                    event,
                    schema: "public",
                    table: this.getTable(table)
                },
                payload => {

                    callback(payload);

                    this.emit("realtime:change", {
                        table,
                        payload
                    });

                }
            )
            .subscribe();

        this.state.subscriptions.push(channel);

        return channel;

    },

    /* ========================================================
       30. REMOVE SUBSCRIPTION
       ======================================================== */

    async unsubscribe(channel) {

        if (!channel || !this.client) return false;

        const { error } =
            await this.client.removeChannel(channel);

        if (error) throw error;

        this.state.subscriptions =
            this.state.subscriptions.filter(
                item => item !== channel
            );

        return true;

    },

    /* ========================================================
       31. REMOVE ALL SUBSCRIPTIONS
       ======================================================== */

    async unsubscribeAll() {

        if (!this.client) return;

        const subscriptions = [
            ...this.state.subscriptions
        ];

        for (const channel of subscriptions) {

            await this.client.removeChannel(channel);

        }

        this.state.subscriptions = [];

    },

    /* ========================================================
       32. CONNECTION STATUS
       ======================================================== */

    getStatus() {

        return {

            initialized: this.state.initialized,

            connected: this.state.connected,

            authenticated: Boolean(this.state.user),

            userId: this.state.user?.id || null,

            activeSubscriptions:
                this.state.subscriptions.length

        };

    },

    /* ========================================================
       33. HEALTH CHECK
       ======================================================== */

    async healthCheck() {

        this.assertConnected();

        const { error } =
            await this.client
                .from(this.getTable("news"))
                .select("id")
                .limit(1);

        if (error) {

            return {
                ok: false,
                message: this.getErrorMessage(error)
            };

        }

        return {
            ok: true,
            message: "اتصال پایگاه داده برقرار است."
        };

    },

    /* ========================================================
       34. SHUTDOWN
       ======================================================== */

    async destroy() {

        await this.unsubscribeAll();

        if (this.authSubscription) {

            this.authSubscription.unsubscribe();

            this.authSubscription = null;

        }

        if (this.clockInterval) {

            clearInterval(this.clockInterval);

            this.clockInterval = null;

        }

        this.state.initialized = false;

        this.state.connected = false;

        this.state.user = null;

        this.state.session = null;

        this.client = null;

        this.emit("destroyed");

    }

};

/* ============================================================
   35. GLOBAL INITIALIZATION
   ============================================================ */

async function initializeHajarSupabase() {

    const config =
        window.HAJAR_CONFIG?.backend?.supabase;

    if (!config || config.enabled !== true) {

        console.info(
            "[HAJAR] Supabase is currently disabled."
        );

        return;

    }

    try {

        await window.HAJAR.supabase.init();

    } catch (error) {

        console.error(
            "[HAJAR] Backend initialization failed:",
            error
        );

    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHajarSupabase,
        { once: true }
    );

} else {

    initializeHajarSupabase();

}

/* ============================================================
   END OF HAJAR SUPABASE CLIENT ENGINE
   ============================================================ */
