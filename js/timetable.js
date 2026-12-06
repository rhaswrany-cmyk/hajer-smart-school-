
/* ============================================================
   HAJAR DIGITAL SCHOOL
   ACADEMIC TIMETABLE ENGINE
   Version: 1.0.0
   Persian RTL | Responsive | Modular
   ============================================================ */

"use strict";

/* ============================================================
   01. NAMESPACE
   ============================================================ */

window.HAJAR = window.HAJAR || {};

HAJAR.timetable = {

    version: "1.0.0",

    state: {
        schedules: [],
        exams: [],
        activeDay: "all",
        activeGrade: "all",
        activeClass: "all",
        searchQuery: "",
        currentView: "weekly",
        selectedSession: null,
        initialized: false
    },

    selectors: {
        grid: "[data-timetable-grid]",
        days: "[data-timetable-day]",
        grades: "[data-timetable-grade]",
        classes: "[data-timetable-class]",
        search: "[data-timetable-search]",
        count: "[data-timetable-count]",
        empty: "[data-timetable-empty]",
        today: "[data-timetable-today]",
        currentSession: "[data-current-session]",
        examGrid: "[data-exam-grid]",
        view: "[data-timetable-view]",
        modal: "[data-session-modal]"
    },

    /* ========================================================
       02. WEEK DAYS
       ======================================================== */

    days: [
        { id: "saturday", name: "شنبه", short: "ش" },
        { id: "sunday", name: "یکشنبه", short: "ی" },
        { id: "monday", name: "دوشنبه", short: "د" },
        { id: "tuesday", name: "سه‌شنبه", short: "س" },
        { id: "wednesday", name: "چهارشنبه", short: "چ" },
        { id: "thursday", name: "پنجشنبه", short: "پ" },
        { id: "friday", name: "جمعه", short: "ج" }
    ],

    /* ========================================================
       03. DEMO SCHEDULE
       داده‌های زیر نمونه نمایشی هستند و برنامه رسمی مدرسه نیستند.
       ======================================================== */

    demoSchedules: [

        {
            id: "session-001",
            day: "saturday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 1,
            start: "08:00",
            end: "08:45",
            subject: "ریاضی",
            teacher: "نام دبیر",
            room: "کلاس ۱",
            color: "gold",
            description: "نمونه جلسه آموزشی ریاضی.",
            status: "active"
        },

        {
            id: "session-002",
            day: "saturday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 2,
            start: "09:00",
            end: "09:45",
            subject: "علوم تجربی",
            teacher: "نام دبیر",
            room: "آزمایشگاه",
            color: "teal",
            description: "نمونه جلسه آموزشی علوم.",
            status: "active"
        },

        {
            id: "session-003",
            day: "saturday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 3,
            start: "10:00",
            end: "10:45",
            subject: "فارسی",
            teacher: "نام دبیر",
            room: "کلاس ۱",
            color: "wine",
            description: "نمونه جلسه آموزشی فارسی.",
            status: "active"
        },

        {
            id: "session-004",
            day: "sunday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 1,
            start: "08:00",
            end: "08:45",
            subject: "زبان انگلیسی",
            teacher: "نام دبیر",
            room: "کلاس ۲",
            color: "blue",
            description: "نمونه جلسه آموزشی زبان.",
            status: "active"
        },

        {
            id: "session-005",
            day: "monday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 1,
            start: "08:00",
            end: "08:45",
            subject: "مطالعات اجتماعی",
            teacher: "نام دبیر",
            room: "کلاس ۱",
            color: "gold",
            description: "نمونه جلسه آموزشی مطالعات.",
            status: "active"
        },

        {
            id: "session-006",
            day: "tuesday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 1,
            start: "08:00",
            end: "08:45",
            subject: "قرآن",
            teacher: "نام دبیر",
            room: "کلاس ۱",
            color: "green",
            description: "نمونه جلسه آموزشی قرآن.",
            status: "active"
        },

        {
            id: "session-007",
            day: "wednesday",
            grade: "هفتم",
            className: "هفتم الف",
            period: 1,
            start: "08:00",
            end: "08:45",
            subject: "ورزش",
            teacher: "نام دبیر",
            room: "سالن ورزشی",
            color: "orange",
            description: "نمونه جلسه تربیت بدنی.",
            status: "active"
        }

    ],

    /* ========================================================
       04. DEMO EXAMS
       ======================================================== */

    demoExams: [

        {
            id: "exam-001",
            title: "آزمون ریاضی",
            subject: "ریاضی",
            grade: "هفتم",
            className: "هفتم الف",
            date: "2026-12-15",
            start: "09:00",
            end: "10:00",
            location: "سالن امتحانات",
            type: "میان‌ترم",
            status: "scheduled",
            description: "نمونه اطلاعات آزمون."
        },

        {
            id: "exam-002",
            title: "آزمون علوم",
            subject: "علوم تجربی",
            grade: "هفتم",
            className: "هفتم الف",
            date: "2026-12-20",
            start: "09:00",
            end: "10:00",
            location: "سالن امتحانات",
            type: "میان‌ترم",
            status: "scheduled",
            description: "نمونه اطلاعات آزمون."
        }

    ],

    /* ========================================================
       05. INITIALIZATION
       ======================================================== */

    init() {

        if (this.state.initialized) return;

        this.state.schedules = [...this.demoSchedules];

        this.state.exams = [...this.demoExams];

        this.bindEvents();

        this.render();

        this.renderExams();

        this.updateToday();

        this.updateCurrentSession();

        this.state.initialized = true;

        this.emit("initialized");

        console.info("[HAJAR TIMETABLE] Engine initialized.");

    },

    /* ========================================================
       06. EVENT SYSTEM
       ======================================================== */

    emit(name, detail = {}) {

        document.dispatchEvent(
            new CustomEvent(`hajar:timetable:${name}`, {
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

        if (typeof window.formatPersianNumber === "function") {
            return window.formatPersianNumber(value);
        }

        return String(value).replace(
            /\d/g,
            digit => "۰۱۲۳۴۵۶۷۸۹"[digit]
        );

    },

    timeToMinutes(time) {

        if (!/^\d{2}:\d{2}$/.test(String(time))) {
            return NaN;
        }

        const [hours, minutes] = time.split(":").map(Number);

        if (
            hours > 23 ||
            minutes > 59
        ) {
            return NaN;
        }

        return hours * 60 + minutes;

    },

    formatTime(time) {

        return this.toPersianNumber(time);

    },

    /* ========================================================
       08. EVENT BINDINGS
       ======================================================== */

    bindEvents() {

        document.addEventListener("click", event => {

            const dayButton = event.target.closest(
                this.selectors.days
            );

            if (dayButton) {

                this.setDay(
                    dayButton.dataset.timetableDay
                );

            }

            const session = event.target.closest(
                "[data-session-id]"
            );

            if (session) {

                this.openSession(
                    session.dataset.sessionId
                );

            }

            const closeModal = event.target.closest(
                "[data-session-close]"
            );

            if (closeModal) {
                this.closeSession();
            }

            const printButton = event.target.closest(
                "[data-timetable-print]"
            );

            if (printButton) {
                this.print();
            }

            const resetButton = event.target.closest(
                "[data-timetable-reset]"
            );

            if (resetButton) {
                this.resetFilters();
            }

        });

        const search = document.querySelector(
            this.selectors.search
        );

        if (search) {

            search.addEventListener("input", () => {

                this.state.searchQuery =
                    search.value.trim().toLowerCase();

                this.render();

            });

        }

        const grade = document.querySelector(
            this.selectors.grades
        );

        if (grade) {

            grade.addEventListener("change", () => {

                this.state.activeGrade = grade.value;

                this.render();

            });

        }

        const classSelect = document.querySelector(
            this.selectors.classes
        );

        if (classSelect) {

            classSelect.addEventListener("change", () => {

                this.state.activeClass = classSelect.value;

                this.render();

            });

        }

        const view = document.querySelector(
            this.selectors.view
        );

        if (view) {

            view.addEventListener("change", () => {

                this.state.currentView = view.value;

                this.render();

            });

        }

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                this.closeSession();
            }

        });

    },

    /* ========================================================
       09. DAY MANAGEMENT
       ======================================================== */

    setDay(day) {

        const allowed = [
            "all",
            ...this.days.map(item => item.id)
        ];

        if (!allowed.includes(day)) return;

        this.state.activeDay = day;

        this.updateDayButtons();

        this.render();

        this.emit("day:changed", {
            day
        });

    },

    updateDayButtons() {

        document.querySelectorAll(
            this.selectors.days
        ).forEach(button => {

            const active =
                button.dataset.timetableDay ===
                this.state.activeDay;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    },

    /* ========================================================
       10. FILTER ENGINE
       ======================================================== */

    getFilteredSchedules() {

        let result = [...this.state.schedules];

        if (this.state.activeDay !== "all") {

            result = result.filter(
                item =>
                    item.day === this.state.activeDay
            );

        }

        if (this.state.activeGrade !== "all") {

            result = result.filter(
                item =>
                    item.grade === this.state.activeGrade
            );

        }

        if (this.state.activeClass !== "all") {

            result = result.filter(
                item =>
                    item.className === this.state.activeClass
            );

        }

        if (this.state.searchQuery) {

            const query = this.state.searchQuery;

            result = result.filter(item => {

                const text = [
                    item.subject,
                    item.teacher,
                    item.room,
                    item.className,
                    item.grade,
                    item.description
                ].join(" ").toLowerCase();

                return text.includes(query);

            });

        }

        return result.sort((a, b) => {

            const dayA = this.days.findIndex(
                day => day.id === a.day
            );

            const dayB = this.days.findIndex(
                day => day.id === b.day
            );

            return (
                dayA - dayB ||
                this.timeToMinutes(a.start) -
                this.timeToMinutes(b.start)
            );

        });

    },

    /* ========================================================
       11. SUBJECT COLOR
       ======================================================== */

    getSubjectClass(subject) {

        const colors = {
            "ریاضی": "subject-math",
            "علوم تجربی": "subject-science",
            "فارسی": "subject-literature",
            "زبان انگلیسی": "subject-english",
            "مطالعات اجتماعی": "subject-social",
            "قرآن": "subject-religion",
            "ورزش": "subject-sport",
            "هنر": "subject-art",
            "فناوری": "subject-technology"
        };

        return colors[subject] || "subject-default";

    },

    /* ========================================================
       12. SESSION CARD
       ======================================================== */

    createSessionCard(session) {

        const card = document.createElement("article");

        const subjectClass =
            this.getSubjectClass(session.subject);

        card.className =
            `timetable-session ${subjectClass}`;

        card.dataset.sessionId = session.id;

        card.tabIndex = 0;

        card.setAttribute(
            "role",
            "button"
        );

        card.setAttribute(
            "aria-label",
            `${session.subject}، ${session.start} تا ${session.end}`
        );

        const subject = this.escapeHTML(session.subject);

        const teacher = this.escapeHTML(session.teacher);

        const room = this.escapeHTML(session.room);

        const start = this.escapeHTML(
            this.formatTime(session.start)
        );

        const end = this.escapeHTML(
            this.formatTime(session.end)
        );

        const period = this.toPersianNumber(session.period);

        card.innerHTML = `

            <div class="session-top">

                <span class="session-period">
                    زنگ ${period}
                </span>

                <span class="session-status">
                    ${this.escapeHTML(session.status)}
                </span>

            </div>

            <h3 class="session-subject">
                ${subject}
            </h3>

            <div class="session-time">
                <i class="fa-regular fa-clock"
                   aria-hidden="true"></i>
                ${start}
                تا
                ${end}
            </div>

            <div class="session-details">

                <span>
                    <i class="fa-regular fa-user"
                       aria-hidden="true"></i>
                    ${teacher}
                </span>

                <span>
                    <i class="fa-solid fa-location-dot"
                       aria-hidden="true"></i>
                    ${room}
                </span>

            </div>

        `;

        card.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                this.openSession(session.id);

            }

        });

        return card;

    },

    /* ========================================================
       13. MAIN RENDERER
       ======================================================== */

    render() {

        const container = document.querySelector(
            this.selectors.grid
        );

        if (!container) return;

        const schedules = this.getFilteredSchedules();

        container.replaceChildren();

        if (!schedules.length) {

            this.showEmpty();

            this.updateCount(0);

            return;

        }

        this.hideEmpty();

        if (this.state.currentView === "daily") {

            this.renderDaily(container, schedules);

        } else {

            this.renderWeekly(container, schedules);

        }

        this.updateCount(schedules.length);

        this.emit("rendered", {
            count: schedules.length,
            view: this.state.currentView
        });

    },

    /* ========================================================
       14. WEEKLY VIEW
       ======================================================== */

    renderWeekly(container, schedules) {

        this.days.forEach(day => {

            if (day.id === "friday") return;

            const sessions = schedules.filter(
                item => item.day === day.id
            );

            if (
                this.state.activeDay !== "all" &&
                this.state.activeDay !== day.id
            ) {
                return;
            }

            const section = document.createElement("section");

            section.className = "timetable-day-section";

            section.dataset.day = day.id;

            const heading = document.createElement("h3");

            heading.className = "timetable-day-heading";

            heading.textContent = day.name;

            section.appendChild(heading);

            const list = document.createElement("div");

            list.className = "timetable-day-sessions";

            sessions.forEach(session => {

                list.appendChild(
                    this.createSessionCard(session)
                );

            });

            if (!sessions.length) {

                const empty = document.createElement("p");

                empty.className = "timetable-day-empty";

                empty.textContent = "برنامه‌ای ثبت نشده است.";

                list.appendChild(empty);

            }

            section.appendChild(list);

            container.appendChild(section);

        });

    },

    /* ========================================================
       15. DAILY VIEW
       ======================================================== */

    renderDaily(container, schedules) {

        const selectedDay =
            this.state.activeDay === "all"
                ? this.getTodayId()
                : this.state.activeDay;

        const sessions = schedules.filter(
            item => item.day === selectedDay
        );

        const heading = document.createElement("h2");

        const day = this.days.find(
            item => item.id === selectedDay
        );

        heading.textContent =
            day ? `برنامه ${day.name}` : "برنامه روزانه";

        container.appendChild(heading);

        const list = document.createElement("div");

        list.className = "timetable-daily-list";

        sessions.forEach(session => {

            list.appendChild(
                this.createSessionCard(session)
            );

        });

        container.appendChild(list);

    },

    /* ========================================================
       16. EMPTY STATE
       ======================================================== */

    showEmpty() {

        const element = document.querySelector(
            this.selectors.empty
        );

        if (element) element.hidden = false;

    },

    hideEmpty() {

        const element = document.querySelector(
            this.selectors.empty
        );

        if (element) element.hidden = true;

    },

    /* ========================================================
       17. COUNT
       ======================================================== */

    updateCount(count) {

        const element = document.querySelector(
            this.selectors.count
        );

        if (!element) return;

        element.textContent =
            `${this.toPersianNumber(count)} جلسه`;

    },

    /* ========================================================
       18. SESSION DETAILS
       ======================================================== */

    openSession(id) {

        const session = this.state.schedules.find(
            item => item.id === id
        );

        if (!session) return;

        this.state.selectedSession = session;

        const modal = document.querySelector(
            this.selectors.modal
        );

        if (!modal) {

            this.emit("session:selected", {
                session
            });

            return;

        }

        const title = modal.querySelector(
            "[data-session-title]"
        );

        const details = modal.querySelector(
            "[data-session-details]"
        );

        if (title) {
            title.textContent = session.subject;
        }

        if (details) {

            details.replaceChildren();

            const fields = [
                ["روز", this.getDayName(session.day)],
                ["پایه", session.grade],
                ["کلاس", session.className],
                ["دبیر", session.teacher],
                ["ساعت", `${session.start} تا ${session.end}`],
                ["مکان", session.room],
                ["توضیحات", session.description]
            ];

            fields.forEach(([label, value]) => {

                const row = document.createElement("p");

                const strong = document.createElement("strong");

                strong.textContent = `${label}: `;

                row.append(
                    strong,
                    document.createTextNode(value || "ثبت نشده")
                );

                details.appendChild(row);

            });

        }

        modal.hidden = false;

        modal.classList.add("is-open");

        modal.setAttribute("aria-hidden", "false");

        this.emit("session:opened", {
            session
        });

    },

    closeSession() {

        const modal = document.querySelector(
            this.selectors.modal
        );

        if (!modal) return;

        modal.hidden = true;

        modal.classList.remove("is-open");

        modal.setAttribute("aria-hidden", "true");

        this.state.selectedSession = null;

    },

    getDayName(id) {

        return this.days.find(
            day => day.id === id
        )?.name || "نامشخص";

    },

    /* ========================================================
       19. TODAY DETECTION
       ======================================================== */

    getTodayId() {

        const dayIndex = new Date().getDay();

        const mapping = {
            0: "sunday",
            1: "monday",
            2: "tuesday",
            3: "wednesday",
            4: "thursday",
            5: "friday",
            6: "saturday"
        };

        return mapping[dayIndex];

    },

    updateToday() {

        const today = this.getTodayId();

        document.querySelectorAll(
            "[data-day-indicator]"
        ).forEach(element => {

            const isToday =
                element.dataset.dayIndicator === today;

            element.classList.toggle("is-today", isToday);

        });

        const todayElement = document.querySelector(
            this.selectors.today
        );

        if (todayElement) {

            todayElement.textContent =
                this.getDayName(today);

        }

    },

    /* ========================================================
       20. CURRENT SESSION
       ======================================================== */

    getCurrentSession() {

        const today = this.getTodayId();

        const now = new Date();

        const currentMinutes =
            now.getHours() * 60 + now.getMinutes();

        return this.state.schedules.find(session => {

            if (session.day !== today) return false;

            const start =
                this.timeToMinutes(session.start);

            const end =
                this.timeToMinutes(session.end);

            return (
                Number.isFinite(start) &&
                Number.isFinite(end) &&
                currentMinutes >= start &&
                currentMinutes < end
            );

        }) || null;

    },

    updateCurrentSession() {

        const container = document.querySelector(
            this.selectors.currentSession
        );

        if (!container) return;

        const session = this.getCurrentSession();

        if (!session) {

            container.textContent =
                "در حال حاضر جلسه‌ای در برنامه نمونه ثبت نشده است.";

            return;

        }

        container.textContent =
            `${session.subject} | ${session.start} تا ${session.end}`;

    },

    /* ========================================================
       21. EXAM MANAGEMENT
       ======================================================== */

    renderExams() {

        const container = document.querySelector(
            this.selectors.examGrid
        );

        if (!container) return;

        container.replaceChildren();

        const exams = [...this.state.exams].sort(
            (a, b) =>
                new Date(a.date) - new Date(b.date)
        );

        exams.forEach(exam => {

            const card = document.createElement("article");

            card.className = "exam-card";

            const title = document.createElement("h3");

            title.textContent = exam.title;

            const subject = document.createElement("p");

            subject.textContent =
                `درس: ${exam.subject}`;

            const date = document.createElement("p");

            date.textContent =
                `تاریخ: ${exam.date}`;

            const time = document.createElement("p");

            time.textContent =
                `ساعت: ${exam.start} تا ${exam.end}`;

            const location = document.createElement("p");

            location.textContent =
                `مکان: ${exam.location}`;

            const type = document.createElement("span");

            type.textContent = exam.type;

            type.className = "exam-type";

            card.append(
                title,
                subject,
                date,
                time,
                location,
                type
            );

            container.appendChild(card);

        });

    },

    addExam(exam) {

        if (
            !exam ||
            !exam.id ||
            !exam.title ||
            !exam.date
        ) {
            throw new Error(
                "شناسه، عنوان و تاریخ آزمون الزامی است."
            );
        }

        if (
            this.state.exams.some(
                item => item.id === exam.id
            )
        ) {
            throw new Error(
                "شناسه آزمون تکراری است."
            );
        }

        const newExam = {
            ...exam,
            id: String(exam.id)
        };

        this.state.exams.push(newExam);

        this.renderExams();

        this.emit("exam:added", {
            exam: newExam
        });

        return newExam;

    },

    deleteExam(id) {

        const before = this.state.exams.length;

        this.state.exams =
            this.state.exams.filter(
                exam => exam.id !== String(id)
            );

        const deleted =
            this.state.exams.length < before;

        if (deleted) {

            this.renderExams();

            this.emit("exam:deleted", {
                id
            });

        }

        return deleted;

    },

    /* ========================================================
       22. SCHEDULE MANAGEMENT
       ======================================================== */

    addSession(session) {

        if (
            !session ||
            !session.id ||
            !session.day ||
            !session.subject ||
            !session.start ||
            !session.end
        ) {
            throw new Error(
                "اطلاعات ضروری جلسه کامل نیست."
            );
        }

        if (
            this.state.schedules.some(
                item => item.id === session.id
            )
        ) {
            throw new Error(
                "شناسه جلسه تکراری است."
            );
        }

        const start = this.timeToMinutes(session.start);

        const end = this.timeToMinutes(session.end);

        if (
            !Number.isFinite(start) ||
            !Number.isFinite(end) ||
            start >= end
        ) {
            throw new Error(
                "بازه زمانی جلسه معتبر نیست."
            );
        }

        const newSession = {
            grade: "",
            className: "",
            teacher: "",
            room: "",
            description: "",
            status: "active",
            ...session,
            id: String(session.id)
        };

        this.state.schedules.push(newSession);

        this.render();

        this.updateCurrentSession();

        this.emit("session:added", {
            session: newSession
        });

        return newSession;

    },

    updateSession(id, updates = {}) {

        const session = this.state.schedules.find(
            item => item.id === String(id)
        );

        if (!session) return false;

        const allowed = [
            "day",
            "grade",
            "className",
            "period",
            "start",
            "end",
            "subject",
            "teacher",
            "room",
            "color",
            "description",
            "status"
        ];

        const next = {
            ...session
        };

        allowed.forEach(key => {

            if (
                Object.prototype.hasOwnProperty.call(
                    updates,
                    key
                )
            ) {
                next[key] = updates[key];
            }

        });

        const start = this.timeToMinutes(next.start);

        const end = this.timeToMinutes(next.end);

        if (
            !Number.isFinite(start) ||
            !Number.isFinite(end) ||
            start >= end
        ) {
            throw new Error(
                "زمان شروع و پایان معتبر نیست."
            );
        }

        Object.assign(session, next);

        this.render();

        this.updateCurrentSession();

        this.emit("session:updated", {
            session
        });

        return true;

    },

    deleteSession(id) {

        const before = this.state.schedules.length;

        this.state.schedules =
            this.state.schedules.filter(
                item => item.id !== String(id)
            );

        const deleted =
            this.state.schedules.length < before;

        if (deleted) {

            this.render();

            this.updateCurrentSession();

            this.emit("session:deleted", {
                id
            });

        }

        return deleted;

    },

    /* ========================================================
       23. FILTER RESET
       ======================================================== */

    resetFilters() {

        this.state.activeDay = "all";

        this.state.activeGrade = "all";

        this.state.activeClass = "all";

        this.state.searchQuery = "";

        const search = document.querySelector(
            this.selectors.search
        );

        if (search) search.value = "";

        const grade = document.querySelector(
            this.selectors.grades
        );

        if (grade) grade.value = "all";

        const classSelect = document.querySelector(
            this.selectors.classes
        );

        if (classSelect) classSelect.value = "all";

        this.updateDayButtons();

        this.render();

    },

    /* ========================================================
       24. PRINT
       ======================================================== */

    print() {

        window.print();

    },

    /* ========================================================
       25. DATA EXPORT
       ======================================================== */

    exportJSON() {

        const data = {
            schedules: this.state.schedules,
            exams: this.state.exams,
            exportedAt: new Date().toISOString(),
            version: this.version
        };

        const blob = new Blob(
            [JSON.stringify(data, null, 2)],
            {
                type: "application/json;charset=utf-8"
            }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "HAJAR-timetable.json";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        this.emit("exported");

    },

    /* ========================================================
       26. PUBLIC API
       ======================================================== */

    getSchedules() {

        return [...this.state.schedules];

    },

    getExams() {

        return [...this.state.exams];

    },

    getStatistics() {

        return {

            totalSessions: this.state.schedules.length,

            totalExams: this.state.exams.length,

            totalDays: new Set(
                this.state.schedules.map(item => item.day)
            ).size,

            totalSubjects: new Set(
                this.state.schedules.map(item => item.subject)
            ).size

        };

    }

};

/* ============================================================
   27. AUTO INITIALIZATION
   ============================================================ */

function initializeHajarTimetable() {

    if (
        window.HAJAR &&
        window.HAJAR.timetable &&
        !window.HAJAR.timetable.state.initialized
    ) {

        window.HAJAR.timetable.init();

    }

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeHajarTimetable,
        { once: true }
    );

} else {

    initializeHajarTimetable();

}

/* ============================================================
   END OF HAJAR TIMETABLE ENGINE
   ============================================================ */
