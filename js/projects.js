/**
 * Projects Catalog & Interactive Filtering
 * To add a new project, append an object to the PROJECTS array below.
 * Categories: "web" | "mobile" | "systems" | "corporate"
 */
const PROJECTS = [
    {
        id: "civora-construction",
        title: "Civora Construction",
        year: 2025,
        featured: true,
        category: "web",
        badge: "Marketplace · Web App",
        role: "Full-Stack Lead · Bulbula Studio",
        image: "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?w=900&h=540&fit=crop",
        summary: "Ethiopia's digital construction marketplace connecting contractors with verified material suppliers — featuring blind-bid quotes, escrow payments via Telebirr and banks, and real-time tracking.",
        details: "Civora streamlines procurement for construction teams across Ethiopia. Contractors submit material requests, receive competitive blind-bid quotes from vetted suppliers, and transact safely through integrated escrow flows.",
        outcome: "Digitized end-to-end material bidding and escrow payments across local banks and Telebirr.",
        highlights: [
            "Blind-bid quotation workflow for transparent supplier pricing",
            "Escrow payment integration with Telebirr and local bank transfers",
            "Real-time order tracking and supplier verification portal"
        ],
        tags: ["Next.js", "Telebirr", "Escrow", "PostgreSQL"],
        liveUrl: "https://civoraconstruction.com",
        liveLabel: "Visit Website",
        repoUrl: ""
    },
    {
        id: "ethiopian-calendar",
        title: "Ethiopian Calendar App",
        year: 2026,
        featured: true,
        category: "mobile",
        badge: "Mobile · App Store",
        role: "Solo Mobile Engineer",
        image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=900&h=540&fit=crop",
        summary: "An intuitive mobile app for the Ethiopian Calendar featuring Gregorian-to-Geez date conversion, national holiday notifications, and local event scheduling for thousands of daily users.",
        details: "Built offline-first in Flutter for fast daily use. Includes bidirectional Geez/Gregorian date conversion, holiday reminders, and lightweight local event storage.",
        outcome: "Published on Google Play Store, serving thousands of daily offline-first users.",
        highlights: [
            "Instant Gregorian-to-Ethiopian (Geez) date converter",
            "Automated national & religious holiday notifications",
            "Offline-first architecture with zero network dependency"
        ],
        tags: ["Flutter", "Dart", "Android", "Offline First"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.nathnael19.calendar",
        liveLabel: "Google Play Store",
        repoUrl: ""
    },
    {
        id: "astu-library",
        title: "ASTU Library System",
        year: 2024,
        featured: false,
        category: "systems",
        badge: "Education · Web System",
        role: "Frontend & System Architect",
        image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&h=540&fit=crop",
        summary: "A desktop pooling and digital resource system built for Adama Science and Technology University Library to streamline physical book reservations and computer workstation allocation.",
        details: "Designed to reduce queues and manual sign-in sheets at the ASTU campus library by digitizing workstation pooling and book reservation status.",
        outcome: "Replaced manual sign-in sheets with real-time seat allocation and book lookup.",
        highlights: [
            "Live workstation availability and seat allocation",
            "Streamlined book reservation and lookup workflow",
            "Clean administrative dashboard for library staff"
        ],
        tags: ["React", "System Design", "Education", "REST"],
        liveUrl: "https://astulibrary.netlify.app/",
        liveLabel: "View System",
        repoUrl: ""
    },
    {
        id: "hkb-construction",
        title: "HKB Construction PLC",
        year: 2024,
        featured: false,
        category: "corporate",
        badge: "Corporate · Web App",
        role: "Web Designer & Developer",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&h=540&fit=crop",
        summary: "Digital presence and project portfolio for HKB Construction PLC, highlighting major road infrastructure, water supply works, and drilling projects across East Africa.",
        details: "A fast, responsive corporate site built to showcase HKB Construction's civil engineering credentials, equipment fleet, and completed infrastructure contracts.",
        outcome: "Launched a unified digital portfolio for East African infrastructure tenders and partners.",
        highlights: [
            "Structured portfolio for road, water, and drilling works",
            "Responsive layout optimized for mobile & desktop clients",
            "Direct inquiry flow for tender and partner outreach"
        ],
        tags: ["React", "Web Design", "Infrastructure"],
        liveUrl: "https://hkbconstractionplc.netlify.app/",
        liveLabel: "Visit Site",
        repoUrl: ""
    },
    {
        id: "notes-app",
        title: "Notes App",
        year: 2023,
        featured: false,
        category: "systems",
        badge: "Productivity · Web Tool",
        role: "Creator",
        image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=900&h=540&fit=crop",
        summary: "A lightweight app to create, edit, and delete notes with instant local persistence and a distraction-free writing interface.",
        details: "Focused on speed and simplicity — open the page, jot down ideas, edit inline, and keep everything organized without account friction.",
        outcome: "Delivered a zero-latency note-taking workflow with instant client-side state updates.",
        highlights: [
            "Fast create, edit, and delete note workflow",
            "Clean, distraction-free reading and writing layout",
            "Zero-latency client-side state updates"
        ],
        tags: ["HTML", "CSS", "JavaScript"],
        liveUrl: "",
        liveLabel: "",
        repoUrl: "https://github.com/nathnael19"
    },
    {
        id: "lyrics-app",
        title: "Lyrics Finder App",
        year: 2023,
        featured: false,
        category: "web",
        badge: "Media · Web App",
        role: "Creator",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&h=540&fit=crop",
        summary: "An interactive web app that lets users search for songs and view their lyrics in real time using an external lyrics API.",
        details: "Built to practice fast asynchronous API querying, clean typography for long-form lyrics, and responsive search feedback.",
        outcome: "Built responsive real-time song lookup with clean, readable long-form lyrics layout.",
        highlights: [
            "Real-time song and artist search via REST API",
            "Clean, readable lyrics display across screen sizes",
            "Graceful loading and empty-search states"
        ],
        tags: ["JavaScript", "REST API", "CSS"],
        liveUrl: "",
        liveLabel: "",
        repoUrl: "https://github.com/nathnael19"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const gridEl = document.getElementById("projectsGrid");
    const emptyEl = document.getElementById("projectsEmpty");
    const countEl = document.getElementById("projectsCount");
    const filterButtons = document.querySelectorAll("#categoryFilters .filter-pill");
    const searchInput = document.getElementById("projectSearch");
    const sortSelect = document.getElementById("projectSort");
    const resetBtn = document.getElementById("resetFiltersBtn");

    // Modal elements
    const modal = document.getElementById("projectModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const modalImage = document.getElementById("modalImage");
    const modalBadge = document.getElementById("modalBadge");
    const modalYear = document.getElementById("modalYear");
    const modalRole = document.getElementById("modalRole");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalOutcomeWrap = document.getElementById("modalOutcomeWrap");
    const modalOutcome = document.getElementById("modalOutcome");
    const modalHighlightsWrap = document.getElementById("modalHighlightsWrap");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalTags = document.getElementById("modalTags");
    const modalActions = document.getElementById("modalActions");

    if (!gridEl) return;

    const validCategories = new Set(["all", "web", "mobile", "systems", "corporate"]);
    const validSorts = new Set(["featured", "newest", "oldest", "alpha"]);

    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    const initialQuery = params.get("q");
    const initialSort = params.get("sort");

    let activeCategory = validCategories.has(initialCategory) ? initialCategory : "all";
    let searchQuery = initialQuery || "";
    let sortBy = validSorts.has(initialSort) ? initialSort : "featured";

    const syncControlsFromState = () => {
        filterButtons.forEach((b) => {
            const isMatch = b.getAttribute("data-category") === activeCategory;
            b.classList.toggle("active", isMatch);
            b.setAttribute("aria-pressed", String(isMatch));
        });
        if (searchInput) searchInput.value = searchQuery;
        if (sortSelect) sortSelect.value = sortBy;
    };

    const syncUrlFromState = () => {
        const nextParams = new URLSearchParams();
        if (activeCategory !== "all") nextParams.set("category", activeCategory);
        if (searchQuery.trim()) nextParams.set("q", searchQuery.trim());
        if (sortBy !== "featured") nextParams.set("sort", sortBy);

        const qs = nextParams.toString();
        const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
        window.history.replaceState(null, "", nextUrl);
    };

    const getFilteredProjects = () => {
        const query = searchQuery.trim().toLowerCase();

        const filtered = PROJECTS.filter((project) => {
            const matchesCategory = activeCategory === "all" || project.category === activeCategory;
            if (!matchesCategory) return false;

            if (!query) return true;

            const haystack = [
                project.title,
                project.summary,
                project.badge,
                project.role,
                String(project.year),
                ...project.tags
            ]
                .join(" ")
                .toLowerCase();

            return haystack.includes(query);
        });

        filtered.sort((a, b) => {
            if (sortBy === "newest") return b.year - a.year;
            if (sortBy === "oldest") return a.year - b.year;
            if (sortBy === "alpha") return a.title.localeCompare(b.title);
            // "featured"
            if (a.featured !== b.featured) return a.featured ? -1 : 1;
            return b.year - a.year;
        });

        return filtered;
    };

    const openProjectModal = (project) => {
        if (!modal) return;

        modalImage.src = project.image;
        modalImage.alt = project.title;
        modalBadge.textContent = project.badge;
        modalYear.textContent = String(project.year);
        modalRole.textContent = project.role || "";
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.details || project.summary;

        if (modalOutcomeWrap && modalOutcome) {
            if (project.outcome) {
                modalOutcomeWrap.hidden = false;
                modalOutcome.textContent = project.outcome;
            } else {
                modalOutcomeWrap.hidden = true;
            }
        }

        // Highlights
        modalHighlights.innerHTML = "";
        if (project.highlights && project.highlights.length > 0) {
            modalHighlightsWrap.hidden = false;
            project.highlights.forEach((item) => {
                const li = document.createElement("li");
                const icon = document.createElement("i");
                icon.className = "fas fa-check";
                icon.setAttribute("aria-hidden", "true");
                li.appendChild(icon);
                li.appendChild(document.createTextNode(` ${item}`));
                modalHighlights.appendChild(li);
            });
        } else {
            modalHighlightsWrap.hidden = true;
        }

        // Tags
        modalTags.innerHTML = "";
        project.tags.forEach((tag) => {
            const span = document.createElement("span");
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        // Action Links
        modalActions.innerHTML = "";
        if (project.liveUrl) {
            const liveLink = document.createElement("a");
            liveLink.href = project.liveUrl;
            liveLink.target = "_blank";
            liveLink.rel = "noopener noreferrer";
            liveLink.className = "btn btn-primary";
            liveLink.innerHTML = `${project.liveLabel || "Visit Live"} <i class="fas fa-arrow-up-right-from-square"></i>`;
            modalActions.appendChild(liveLink);
        }
        if (project.repoUrl) {
            const repoLink = document.createElement("a");
            repoLink.href = project.repoUrl;
            repoLink.target = "_blank";
            repoLink.rel = "noopener noreferrer";
            repoLink.className = "btn btn-secondary";
            repoLink.innerHTML = `<i class="fab fa-github"></i> View GitHub`;
            modalActions.appendChild(repoLink);
        }

        modal.showModal();
    };

    const createProjectCard = (project, index) => {
        const card = document.createElement("article");
        card.className = "work-card project-archive-card";
        if (project.featured && activeCategory === "all" && !searchQuery && sortBy === "featured" && index === 0) {
            card.classList.add("is-featured");
        }
        card.style.viewTransitionName = `project-${project.id}`;

        // Media
        const media = document.createElement("div");
        media.className = "work-media";

        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.title;
        img.loading = index < 2 ? "eager" : "lazy";

        const badge = document.createElement("span");
        badge.className = "work-badge";
        badge.textContent = project.badge;

        media.appendChild(img);
        media.appendChild(badge);

        if (project.featured) {
            const star = document.createElement("span");
            star.className = "featured-chip";
            star.innerHTML = '<i class="fas fa-star" aria-hidden="true"></i> Featured';
            media.appendChild(star);
        }

        // Body
        const body = document.createElement("div");
        body.className = "work-body";

        const meta = document.createElement("div");
        meta.className = "work-meta";

        const h2 = document.createElement("h2");
        h2.textContent = project.title;

        const year = document.createElement("span");
        year.className = "work-year";
        year.textContent = String(project.year);

        meta.appendChild(h2);
        meta.appendChild(year);

        const desc = document.createElement("p");
        desc.textContent = project.summary;

        const tags = document.createElement("div");
        tags.className = "work-tags";
        project.tags.forEach((tagText) => {
            const tag = document.createElement("span");
            tag.textContent = tagText;
            tags.appendChild(tag);
        });

        const foot = document.createElement("div");
        foot.className = "work-foot project-card-foot";

        if (project.liveUrl) {
            const link = document.createElement("a");
            link.href = project.liveUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "link-arrow";
            link.innerHTML = `${project.liveLabel || "Visit Project"} <i class="fas fa-arrow-up-right-from-square"></i>`;
            foot.appendChild(link);
        } else if (project.repoUrl) {
            const repo = document.createElement("a");
            repo.href = project.repoUrl;
            repo.target = "_blank";
            repo.rel = "noopener noreferrer";
            repo.className = "link-arrow";
            repo.innerHTML = `GitHub Profile <i class="fab fa-github"></i>`;
            foot.appendChild(repo);
        }

        const detailsBtn = document.createElement("button");
        detailsBtn.type = "button";
        detailsBtn.className = "details-btn";
        detailsBtn.innerHTML = 'Details <i class="fas fa-expand-alt" aria-hidden="true"></i>';
        detailsBtn.addEventListener("click", () => openProjectModal(project));
        foot.appendChild(detailsBtn);

        body.appendChild(meta);
        body.appendChild(desc);
        body.appendChild(tags);
        body.appendChild(foot);

        card.appendChild(media);
        card.appendChild(body);

        return card;
    };

    const renderProjects = (useTransition = true) => {
        const items = getFilteredProjects();

        const updateDOM = () => {
            gridEl.innerHTML = "";

            if (items.length === 0) {
                gridEl.hidden = true;
                if (emptyEl) emptyEl.hidden = false;
            } else {
                gridEl.hidden = false;
                if (emptyEl) emptyEl.hidden = true;
                const fragment = document.createDocumentFragment();
                items.forEach((project, idx) => {
                    fragment.appendChild(createProjectCard(project, idx));
                });
                gridEl.appendChild(fragment);
            }

            if (countEl) {
                countEl.textContent = `Showing ${items.length} of ${PROJECTS.length} projects`;
            }
        };

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (useTransition && !prefersReducedMotion && typeof document.startViewTransition === "function") {
            document.startViewTransition(updateDOM);
        } else {
            updateDOM();
        }
    };

    // Category filter click
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.getAttribute("data-category") || "all";
            syncControlsFromState();
            syncUrlFromState();
            renderProjects(true);
        });
    });

    // Search input
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value;
            syncUrlFromState();
            renderProjects(false);
        });
    }

    // Sort select
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            sortBy = e.target.value;
            syncUrlFromState();
            renderProjects(true);
        });
    }

    // Reset filters
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            activeCategory = "all";
            searchQuery = "";
            sortBy = "featured";
            syncControlsFromState();
            syncUrlFromState();
            renderProjects(true);
        });
    }

    // Modal close & light-dismiss
    if (modal) {
        if (closeModalBtn) {
            closeModalBtn.addEventListener("click", () => modal.close());
        }
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.close();
            }
        });
    }

    // Initial render
    syncControlsFromState();
    renderProjects(false);
});
