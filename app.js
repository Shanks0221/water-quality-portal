document.addEventListener("DOMContentLoaded", () => {
    // ==================== STATE ====================
    const STORAGE_KEY = "aquawatch_karnataka_reports_v1";
    let reports = loadReports();
    let activeMap = null;
    let mapMarkersLayer = null;
    let conditionChartInstance = null;
    let issuesChartInstance = null;
    let quizIndex = 0;
    let quizScore = 0;

    function loadReports() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (Array.isArray(saved) && saved.length > 0) return saved;
        } catch (e) {
            console.warn("Storage unavailable, using seed reports.");
        }
        return [...AQUA_DATA.initialReports];
    }

    function saveReports() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
        } catch (e) {
            console.warn("Could not save to localStorage.");
        }
    }

    // ==================== NAVIGATION ====================
    const viewSections = document.querySelectorAll(".view-section");
    const navButtons = document.querySelectorAll(".nav-btn");
    const navLinksMenu = document.getElementById("navLinks");

    function navigateTo(viewName, options = {}) {
        viewSections.forEach(sec => sec.classList.remove("active"));
        const target = document.getElementById(`view-${viewName}`);
        if (target) target.classList.add("active");

        navButtons.forEach(btn => {
            btn.classList.toggle("active", btn.dataset.nav === viewName);
        });

        navLinksMenu.classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });

        if (viewName === "explore") {
            applyExploreOptions(options);
            renderExplore();
        } else if (viewName === "map") {
            initOrUpdateMap("All");
        } else if (viewName === "learn") {
            renderLearnView("All");
        } else if (viewName === "restoration") {
            renderRestorationView("All");
        } else if (viewName === "reports") {
            renderCommunityReports();
        } else if (viewName === "insights") {
            renderInsightsDashboard();
        } else if (viewName === "home") {
            renderHomeView();
        }

        lucide.createIcons();
    }

    document.querySelectorAll("[data-nav]").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            navigateTo(el.dataset.nav);
        });
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        navLinksMenu.classList.toggle("open");
    });

    // ==================== CARD TEMPLATES ====================
    function getConditionClass(cond) {
        if (cond === "Critical") return "cond-Critical";
        if (cond === "Moderate") return "cond-Moderate";
        if (cond === "Healthy") return "cond-Healthy";
        return "cond-Data";
    }

    function createWaterBodyCard(wb) {
        const card = document.createElement("article");
        card.className = "wb-card";
        card.innerHTML = `
            <div class="wb-card-img">
                <img src="${wb.image}" alt="${wb.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=60'">
                <span class="wb-type-badge">${wb.type}</span>
                <span class="condition-badge ${getConditionClass(wb.condition)}">${wb.condition}</span>
            </div>
            <div class="wb-card-body">
                <div class="wb-location">${wb.taluk}, ${wb.district} • ${wb.state}</div>
                <h3>${wb.name}</h3>
                <p>${wb.shortDesc}</p>
                <div class="wb-card-footer">
                    <span>Updated: ${wb.lastUpdated}</span>
                    <span class="link-arrow">Inspect Profile →</span>
                </div>
            </div>
        `;
        card.addEventListener("click", () => openWaterBodyProfile(wb.id));
        return card;
    }

    function createReportCard(rep) {
        const isVerified = rep.verification === "Verified";
        const badgeClass = isVerified ? "cond-Healthy" : "cond-Moderate";
        const card = document.createElement("article");
        card.className = "wb-card";
        card.style.cursor = "default";
        card.innerHTML = `
            ${rep.photo ? `<div class="wb-card-img" style="height:170px;"><img src="${rep.photo}" alt="Observation evidence"></div>` : ""}
            <div class="wb-card-body">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.5rem; flex-wrap:wrap;">
                    <span class="wb-location" style="margin:0;">${rep.id} • ${rep.waterBodyName}</span>
                    <span class="condition-badge ${badgeClass}" style="position:static;">${isVerified ? "Verified Observation" : "Unverified Citizen Submission"}</span>
                </div>
                <h3 style="font-size:1.05rem;">${rep.title}</h3>
                <p style="margin-bottom:0.65rem;">${rep.description}</p>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.75rem;">
                    <strong>Category:</strong> ${rep.category} &nbsp;|&nbsp; <strong>Spot:</strong> ${rep.location}
                </div>
                <div class="wb-card-footer">
                    <span>Observed: ${rep.date}</span>
                    <strong style="color:var(--ocean-700);">${rep.status}</strong>
                </div>
            </div>
        `;
        return card;
    }

    // ==================== 1. HOME VIEW ====================
    function renderHomeView() {
        const total = AQUA_DATA.waterBodies.length;
        const monitored = AQUA_DATA.waterBodies.filter(w => w.waterQuality !== null).length;
        const critical = AQUA_DATA.waterBodies.filter(w => w.condition === "Critical").length;
        const activeProj = AQUA_DATA.restorationProjects.length;

        document.getElementById("homeStatsStrip").innerHTML = `
            <div class="stat-item"><div class="stat-value">${total}</div><div class="stat-label">Documented Basins (Karnataka Focus)</div></div>
            <div class="stat-item"><div class="stat-value">${monitored}</div><div class="stat-label">Basins with CPCB/KSPCB Data</div></div>
            <div class="stat-item"><div class="stat-value">${activeProj}</div><div class="stat-label">Tracked Restoration Initiatives</div></div>
            <div class="stat-item"><div class="stat-value">${reports.length}</div><div class="stat-label">Public Citizen Observations</div></div>
        `;

        const featuredGrid = document.getElementById("homeFeaturedGrid");
        featuredGrid.innerHTML = "";
        ["bellandur-lake", "jakkur-lake", "cauvery-river", "ulsoor-lake", "kabini-reservoir", "sankey-tank"].forEach(id => {
            const wb = AQUA_DATA.waterBodies.find(w => w.id === id);
            if (wb) featuredGrid.appendChild(createWaterBodyCard(wb));
        });

        const attentionGrid = document.getElementById("homeAttentionGrid");
        attentionGrid.innerHTML = "";
        AQUA_DATA.waterBodies.filter(w => w.condition === "Critical").forEach(wb => {
            attentionGrid.appendChild(createWaterBodyCard(wb));
        });

        const restGrid = document.getElementById("homeRestorationGrid");
        restGrid.innerHTML = "";
        AQUA_DATA.restorationProjects.slice(0, 3).forEach(proj => {
            restGrid.appendChild(createProjectCard(proj));
        });

        const repGrid = document.getElementById("homeReportsGrid");
        repGrid.innerHTML = "";
        reports.slice(0, 3).forEach(r => repGrid.appendChild(createReportCard(r)));

        const factsGrid = document.getElementById("homeFactsGrid");
        factsGrid.innerHTML = AQUA_DATA.articles.map(art => `
            <div class="fact-card">
                <span class="eyebrow">${art.category} • ${art.readTime}</span>
                <h3 style="margin:0.3rem 0 0.5rem; font-size:1.1rem;">${art.title}</h3>
                <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:1rem;">${art.summary}</p>
                <button class="btn btn-outline" data-read-article="${art.id}">Read Guide →</button>
            </div>
        `).join("");

        factsGrid.querySelectorAll("[data-read-article]").forEach(btn => {
            btn.addEventListener("click", () => openArticleModal(btn.dataset.readArticle));
        });
    }

    // Hero Search & Quick Tags
    document.getElementById("heroSearchBtn").addEventListener("click", () => {
        const q = document.getElementById("heroSearchInput").value.trim();
        navigateTo("explore", { search: q });
    });

    document.getElementById("heroSearchInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            navigateTo("explore", { search: e.target.value.trim() });
        }
    });

    document.querySelectorAll("[data-quick-filter]").forEach(btn => {
        btn.addEventListener("click", () => {
            const val = btn.dataset.quickFilter;
            if (val === "Bengaluru Urban") navigateTo("explore", { state: "Karnataka", district: "Bengaluru Urban" });
            else if (val === "River") navigateTo("explore", { type: "River" });
            else if (val === "Critical") navigateTo("explore", { condition: "Critical" });
            else navigateTo("explore", { search: val });
        });
    });

    document.getElementById("viewAttentionBtn").addEventListener("click", () => {
        navigateTo("explore", { condition: "Critical" });
    });

    // ==================== 2. EXPLORE WATER BODIES ====================
    const filterState = document.getElementById("filterState");
    const filterDistrict = document.getElementById("filterDistrict");
    const filterTaluk = document.getElementById("filterTaluk");
    const filterType = document.getElementById("filterType");
    const filterCondition = document.getElementById("filterCondition");
    const filterRestoration = document.getElementById("filterRestoration");
    const exploreSearch = document.getElementById("exploreSearch");

    function populateHierarchyFilters() {
        const states = [...new Set(AQUA_DATA.waterBodies.map(w => w.state))];
        filterState.innerHTML = `<option value="All">All States</option>` + states.map(s => `<option value="${s}">${s}</option>`).join("");
        updateDistrictOptions();
    }

    function updateDistrictOptions() {
        const selState = filterState.value;
        const subset = selState === "All" ? AQUA_DATA.waterBodies : AQUA_DATA.waterBodies.filter(w => w.state === selState);
        const districts = [...new Set(subset.map(w => w.district))];
        const prev = filterDistrict.value;
        filterDistrict.innerHTML = `<option value="All">All Districts</option>` + districts.map(d => `<option value="${d}">${d}</option>`).join("");
        if (districts.includes(prev)) filterDistrict.value = prev;
        updateTalukOptions();
    }

    function updateTalukOptions() {
        const selState = filterState.value;
        const selDist = filterDistrict.value;
        let subset = AQUA_DATA.waterBodies;
        if (selState !== "All") subset = subset.filter(w => w.state === selState);
        if (selDist !== "All") subset = subset.filter(w => w.district === selDist);
        const taluks = [...new Set(subset.map(w => w.taluk))];
        const prev = filterTaluk.value;
        filterTaluk.innerHTML = `<option value="All">All Cities / Taluks</option>` + taluks.map(t => `<option value="${t}">${t}</option>`).join("");
        if (taluks.includes(prev)) filterTaluk.value = prev;
    }

    function applyExploreOptions(opts = {}) {
        if (opts.search !== undefined) exploreSearch.value = opts.search;
        if (opts.state) {
            filterState.value = opts.state;
            updateDistrictOptions();
        }
        if (opts.district) {
            filterDistrict.value = opts.district;
            updateTalukOptions();
        }
        if (opts.type) filterType.value = opts.type;
        if (opts.condition) filterCondition.value = opts.condition;
    }

    function renderExplore() {
        const q = exploreSearch.value.trim().toLowerCase();
        const st = filterState.value;
        const dist = filterDistrict.value;
        const tal = filterTaluk.value;
        const tp = filterType.value;
        const cond = filterCondition.value;
        const rest = filterRestoration.value;

        const filtered = AQUA_DATA.waterBodies.filter(wb => {
            if (st !== "All" && wb.state !== st) return false;
            if (dist !== "All" && wb.district !== dist) return false;
            if (tal !== "All" && wb.taluk !== tal) return false;
            if (tp !== "All" && wb.type !== tp) return false;
            if (cond !== "All" && wb.condition !== cond) return false;
            if (rest !== "All" && wb.restorationStatus !== rest) return false;
            if (q) {
                const hay = `${wb.name} ${wb.altNames} ${wb.state} ${wb.district} ${wb.taluk} ${wb.catchment} ${wb.shortDesc}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        document.getElementById("locationBreadcrumb").textContent =
            `India → ${st === "All" ? "All States" : st} → ${dist === "All" ? "All Districts" : dist} → ${tal === "All" ? "All Taluks" : tal}`;
        document.getElementById("exploreCount").textContent = `Showing ${filtered.length} water ${filtered.length === 1 ? "body" : "bodies"}`;

        const grid = document.getElementById("exploreGrid");
        grid.innerHTML = "";
        if (filtered.length === 0) {
            grid.innerHTML = `<div class="knowledge-panel" style="grid-column:1/-1; text-align:center;"><h3>No matching water bodies found</h3><p>Try clearing one of your location or condition filters.</p></div>`;
            return;
        }
        filtered.forEach(wb => grid.appendChild(createWaterBodyCard(wb)));
    }

    filterState.addEventListener("change", () => { updateDistrictOptions(); renderExplore(); });
    filterDistrict.addEventListener("change", () => { updateTalukOptions(); renderExplore(); });
    [filterTaluk, filterType, filterCondition, filterRestoration].forEach(el => el.addEventListener("change", renderExplore));
    exploreSearch.addEventListener("input", renderExplore);

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        exploreSearch.value = "";
        filterState.value = "All";
        updateDistrictOptions();
        filterType.value = "All";
        filterCondition.value = "All";
        filterRestoration.value = "All";
        renderExplore();
    });

    // ==================== 3. INDIVIDUAL WATER BODY PROFILE ====================
    function openWaterBodyProfile(id) {
        const wb = AQUA_DATA.waterBodies.find(w => w.id === id);
        if (!wb) return;

        viewSections.forEach(sec => sec.classList.remove("active"));
        document.getElementById("view-profile").classList.add("active");
        navButtons.forEach(btn => btn.classList.remove("active"));
        window.scrollTo({ top: 0, behavior: "smooth" });

        const linkedReports = reports.filter(r => r.waterBodyId === wb.id);
        const linkedProjects = AQUA_DATA.restorationProjects.filter(p => p.waterBodyId === wb.id);

        const container = document.getElementById("profileContent");
        container.innerHTML = `
            <div class="profile-hero">
                <div class="container">
                    <button class="btn btn-glass" id="backToExploreBtn">← Back to Explorer</button>
                    <div class="profile-grid-top">
                        <div>
                            <span class="eyebrow" style="color:var(--aqua-400);">${wb.type} • ${wb.taluk}, ${wb.district}, ${wb.state}</span>
                            <h1 style="font-size:2.3rem; margin:0.35rem 0;">${wb.name}</h1>
                            <p style="color:#94a3b8; font-size:0.9rem; margin-bottom:0.8rem;">Also known as: ${wb.altNames} &nbsp;|&nbsp; Coordinates: ${wb.coordinates[0].toFixed(4)}° N, ${wb.coordinates[1].toFixed(4)}° E</p>
                            <p style="color:#e2e8f0; margin-bottom:1.25rem;">${wb.shortDesc}</p>
                            <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-bottom:1.35rem;">
                                <span class="condition-badge ${getConditionClass(wb.condition)}" style="position:static;">Condition: ${wb.condition}</span>
                                <span class="tag-pill">${wb.area || wb.length}</span>
                                <span class="tag-pill">Restoration: ${wb.restorationStatus}</span>
                            </div>
                            <button class="btn btn-aqua" id="profileReportBtn">
                                <i data-lucide="megaphone"></i> Report an Observation Here
                            </button>
                        </div>
                        <div>
                            <img src="${wb.image}" alt="${wb.name}" class="profile-cover">
                        </div>
                    </div>
                </div>
            </div>

            <div class="container">
                <div class="profile-tabs" id="profileTabs">
                    <button class="prof-tab active" data-ptab="overview">Overview & Ecology</button>
                    <button class="prof-tab" data-ptab="quality">Water Quality Data</button>
                    <button class="prof-tab" data-ptab="issues">Environmental Issues</button>
                    <button class="prof-tab" data-ptab="restoration">Government & Restoration</button>
                    <button class="prof-tab" data-ptab="timeline">Timeline</button>
                    <button class="prof-tab" data-ptab="observations">Community Observations (${linkedReports.length})</button>
                </div>

                <div id="profileTabBody"></div>
            </div>
        `;

        document.getElementById("backToExploreBtn").addEventListener("click", () => navigateTo("explore"));
        document.getElementById("profileReportBtn").addEventListener("click", () => openReportModal(wb.id));

        const tabButtons = container.querySelectorAll(".prof-tab");
        function renderProfileTab(tabKey) {
            tabButtons.forEach(b => b.classList.toggle("active", b.dataset.ptab === tabKey));
            const body = document.getElementById("profileTabBody");

            if (tabKey === "overview") {
                body.innerHTML = `
                    <div class="cards-grid">
                        <div class="knowledge-panel" style="margin:0;">
                            <h3>History & Basin Context</h3>
                            <p style="margin-top:0.6rem; color:var(--text-muted);">${wb.overview.history}</p>
                            <h4 style="margin-top:1rem;">Catchment & Hydrological Role</h4>
                            <p style="margin-top:0.35rem; color:var(--text-muted);">${wb.overview.importance}</p>
                        </div>
                        <div class="knowledge-panel" style="margin:0;">
                            <h3>Ecological Significance & Uses</h3>
                            <p style="margin-top:0.6rem; color:var(--text-muted);">${wb.overview.ecology}</p>
                            <p style="margin-top:0.75rem;"><strong>Primary Uses:</strong> ${wb.overview.uses}</p>
                            <p style="margin-top:0.5rem;"><strong>Surrounding Communities:</strong> ${wb.overview.communities}</p>
                            <p style="margin-top:0.5rem;"><strong>Custodian Agencies:</strong> ${wb.agencies.join(", ")}</p>
                        </div>
                    </div>
                    <div class="knowledge-panel">
                        <h4>Official Reference Sources</h4>
                        <ul style="margin:0.6rem 0 0 1.2rem;">
                            ${wb.sources.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`).join("")}
                        </ul>
                    </div>
                `;
            } else if (tabKey === "quality") {
                if (!wb.waterQuality) {
                    body.innerHTML = `
                        <div class="knowledge-panel" style="text-align:center; padding:3rem 1.5rem;">
                            <h3>Water quality data currently unavailable.</h3>
                            <p style="color:var(--text-muted); max-width:540px; margin:0.5rem auto 0;">
                                AquaWatch does not invent or extrapolate sensor values where regular KSPCB/CPCB station telemetry is not published for this basin.
                            </p>
                        </div>
                    `;
                } else {
                    const wq = wb.waterQuality;
                    body.innerHTML = `
                        <div class="knowledge-panel" style="margin-top:0;">
                            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem;">
                                <div>
                                    <span class="eyebrow">Official Monitoring Record</span>
                                    <h3>${wq.station}</h3>
                                    <p style="font-size:0.88rem; color:var(--text-muted);">Source: <strong>${wq.source}</strong> &nbsp;|&nbsp; Reference Standard: <strong>${wq.standardUsed}</strong></p>
                                </div>
                                <div style="text-align:right;">
                                    <span class="condition-badge cond-Healthy" style="position:static;">${wb.dataConfidence}</span>
                                    <div style="font-size:0.82rem; color:var(--text-muted); margin-top:0.35rem;">Sampling Date: ${wq.samplingDate}</div>
                                </div>
                            </div>
                            <div class="wq-grid">
                                ${wq.parameters.map(p => `
                                    <div class="wq-metric-card">
                                        <div style="font-size:0.82rem; font-weight:700; color:var(--ocean-700);">${p.name}</div>
                                        <div class="wq-val">${p.value} <span style="font-size:0.85rem; font-weight:500;">${p.unit}</span></div>
                                        <div style="font-size:0.78rem; margin-bottom:0.5rem;">Benchmark: <strong>${p.standard}</strong> • <em>${p.status}</em></div>
                                        <p style="font-size:0.82rem; color:var(--text-muted);">${p.explain}</p>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                    `;
                }
            } else if (tabKey === "issues") {
                body.innerHTML = `
                    <div class="cards-grid">
                        <div class="knowledge-panel" style="margin:0;">
                            <span class="eyebrow">Agency & Scientific Records</span>
                            <h3>Documented Environmental Issues</h3>
                            <ul style="margin:0.8rem 0 0 1.2rem; display:flex; flex-direction:column; gap:0.6rem;">
                                ${wb.officialIssues.map(iss => `<li>${iss}</li>`).join("")}
                            </ul>
                        </div>
                        <div class="knowledge-panel" style="margin:0;">
                            <span class="eyebrow warning-text">Citizen Reports</span>
                            <h3>Recent Public Observations (${linkedReports.length})</h3>
                            ${linkedReports.length === 0
                                ? `<p style="margin-top:0.75rem; color:var(--text-muted);">No citizen reports filed for this water body yet.</p>`
                                : linkedReports.map(r => `
                                    <div style="padding:0.75rem 0; border-bottom:1px solid var(--border);">
                                        <strong>${r.title}</strong> <span style="font-size:0.75rem;">(${r.verification})</span>
                                        <p style="font-size:0.86rem; color:var(--text-muted);">${r.description}</p>
                                    </div>
                                `).join("")
                            }
                        </div>
                    </div>
                `;
            } else if (tabKey === "restoration") {
                if (linkedProjects.length === 0) {
                    body.innerHTML = `
                        <div class="knowledge-panel">
                            <h3>Restoration Status: ${wb.restorationStatus}</h3>
                            <p style="margin-top:0.5rem; color:var(--text-muted);">Custodian Agencies: ${wb.agencies.join(", ")}. Detailed project tenders are tracked at the district lake division level.</p>
                        </div>
                    `;
                } else {
                    const grid = document.createElement("div");
                    grid.className = "cards-grid";
                    linkedProjects.forEach(p => grid.appendChild(createProjectCard(p)));
                    body.innerHTML = "";
                    body.appendChild(grid);
                }
            } else if (tabKey === "timeline") {
                body.innerHTML = `
                    <div class="knowledge-panel" style="margin-top:0;">
                        <h3>Environmental & Restoration Timeline</h3>
                        <div class="timeline-list" style="margin-top:1.25rem;">
                            ${wb.timeline.map(t => `
                                <div class="timeline-entry">
                                    <strong>${t.date} — ${t.title}</strong>
                                    <p style="color:var(--text-muted); font-size:0.92rem;">${t.desc}</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                `;
            } else if (tabKey === "observations") {
                body.innerHTML = "";
                if (linkedReports.length === 0) {
                    body.innerHTML = `<div class="knowledge-panel"><p>No community observations recorded here yet. Click <strong>Report an Observation Here</strong> above to contribute.</p></div>`;
                } else {
                    const grid = document.createElement("div");
                    grid.className = "cards-grid";
                    linkedReports.forEach(r => grid.appendChild(createReportCard(r)));
                    body.appendChild(grid);
                }
            }
            lucide.createIcons();
        }

        tabButtons.forEach(btn => btn.addEventListener("click", () => renderProfileTab(btn.dataset.ptab)));
        renderProfileTab("overview");
    }

    // ==================== 4. INTERACTIVE LEAFLET MAP ====================
    function initOrUpdateMap(filterType = "All") {
        if (!activeMap) {
            activeMap = L.map("aquaMap").setView([12.96, 77.59], 8);
            L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
            attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, NRCAN",
            maxZoom: 18
            }).addTo(activeMap);
            mapMarkersLayer = L.layerGroup().addTo(activeMap);
        }

        setTimeout(() => activeMap.invalidateSize(), 120);
        mapMarkersLayer.clearLayers();

        const filtered = AQUA_DATA.waterBodies.filter(wb => {
            if (filterType === "All") return true;
            if (filterType === "Critical") return wb.condition === "Critical";
            return wb.type === filterType;
        });

        const sidebar = document.getElementById("mapSidebarList");
        sidebar.innerHTML = "";

        filtered.forEach(wb => {
            const color = wb.condition === "Critical" ? "#dc2626" : wb.condition === "Moderate" ? "#d97706" : "#0d9488";
            const marker = L.circleMarker(wb.coordinates, {
                radius: 10,
                fillColor: color,
                color: "#ffffff",
                weight: 2.5,
                opacity: 1,
                fillOpacity: 0.9
            }).addTo(mapMarkersLayer);

            marker.bindPopup(`
                <div style="min-width:200px;">
                    <strong>${wb.name}</strong><br>
                    <small>${wb.type} • ${wb.district}</small><br>
                    <span style="display:inline-block; margin:4px 0; font-weight:700; color:${color};">Condition: ${wb.condition}</span><br>
                    <button onclick="window.__openProfile('${wb.id}')" style="margin-top:6px; padding:5px 10px; background:#0284c7; color:#fff; border:none; border-radius:6px; cursor:pointer;">Open Full Profile</button>
                </div>
            `);

            const item = document.createElement("div");
            item.className = "map-list-item";
            item.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong>${wb.name}</strong>
                    <span class="condition-badge ${getConditionClass(wb.condition)}" style="position:static; font-size:0.7rem;">${wb.condition}</span>
                </div>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.2rem;">${wb.type} • ${wb.taluk}, ${wb.district}</div>
            `;
            item.addEventListener("click", () => {
                activeMap.setView(wb.coordinates, 13);
                marker.openPopup();
            });
            sidebar.appendChild(item);
        });
    }

    window.__openProfile = (id) => openWaterBodyProfile(id);

    document.querySelectorAll("#mapTypePills .pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#mapTypePills .pill-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            initOrUpdateMap(btn.dataset.mapType);
        });
    });

    // ==================== 5. WATER KNOWLEDGE HUB ====================
    function renderLearnView(category = "All") {
        const filteredArts = category === "All"
            ? AQUA_DATA.articles
            : AQUA_DATA.articles.filter(a => a.category === category);

        const artGrid = document.getElementById("learnArticlesGrid");
        artGrid.innerHTML = filteredArts.map(art => `
            <div class="fact-card">
                <span class="eyebrow">${art.category} • ${art.readTime}</span>
                <h3 style="margin:0.35rem 0 0.6rem;">${art.title}</h3>
                <p style="font-size:0.92rem; color:var(--text-muted); margin-bottom:1.1rem;">${art.summary}</p>
                <button class="btn btn-primary" data-art-id="${art.id}">Read Full Module</button>
            </div>
        `).join("");

        artGrid.querySelectorAll("[data-art-id]").forEach(btn => {
            btn.addEventListener("click", () => openArticleModal(btn.dataset.artId));
        });

        document.getElementById("paramGuideGrid").innerHTML = AQUA_DATA.parameterGuide.map(p => `
            <div class="param-box">
                <h4>${p.name}</h4>
                <span class="param-limit">${p.limit}</span>
                <p style="font-size:0.86rem; color:var(--text-muted);">${p.desc}</p>
            </div>
        `).join("");

        document.getElementById("mythFactList").innerHTML = AQUA_DATA.mythsVsFacts.map(m => `
            <div class="myth-item">
                <div style="color:var(--critical); font-size:0.86rem; font-weight:700;">MYTH: "${m.myth}"</div>
                <div style="color:var(--teal-600); font-size:0.9rem; margin-top:0.25rem;"><strong>FACT:</strong> ${m.fact}</div>
            </div>
        `).join("");

        renderQuizQuestion();
    }

    document.querySelectorAll("#learnCategoryPills .pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#learnCategoryPills .pill-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderLearnView(btn.dataset.learnCat);
        });
    });

    function renderQuizQuestion() {
        const container = document.getElementById("quizContainer");
        if (quizIndex >= AQUA_DATA.quiz.length) {
            container.innerHTML = `
                <div style="padding:1rem 0;">
                    <h3>Quiz Completed: ${quizScore} / ${AQUA_DATA.quiz.length}</h3>
                    <p style="color:var(--text-muted); margin:0.5rem 0 1rem;">Great job building your watershed literacy!</p>
                    <button class="btn btn-outline" id="restartQuizBtn">Retake Quiz</button>
                </div>
            `;
            document.getElementById("restartQuizBtn").addEventListener("click", () => {
                quizIndex = 0;
                quizScore = 0;
                renderQuizQuestion();
            });
            return;
        }

        const q = AQUA_DATA.quiz[quizIndex];
        container.innerHTML = `
            <p style="font-size:0.82rem; color:var(--text-muted); margin-top:0.4rem;">Question ${quizIndex + 1} of ${AQUA_DATA.quiz.length}</p>
            <h4 style="margin:0.4rem 0 0.8rem;">${q.question}</h4>
            <div id="quizOptions">
                ${q.options.map((opt, idx) => `<button class="quiz-option" data-opt="${idx}">${opt}</button>`).join("")}
            </div>
            <div id="quizFeedback" style="margin-top:0.85rem; font-size:0.88rem;"></div>
        `;

        container.querySelectorAll(".quiz-option").forEach(btn => {
            btn.addEventListener("click", () => {
                const chosen = Number(btn.dataset.opt);
                container.querySelectorAll(".quiz-option").forEach(b => b.disabled = true);
                if (chosen === q.answer) {
                    btn.classList.add("correct");
                    quizScore++;
                } else {
                    btn.classList.add("wrong");
                    container.querySelector(`[data-opt="${q.answer}"]`).classList.add("correct");
                }
                document.getElementById("quizFeedback").innerHTML = `
                    <p style="color:var(--navy-900); margin-bottom:0.6rem;">${q.explanation}</p>
                    <button class="btn btn-primary" id="nextQuizBtn">Next Question →</button>
                `;
                document.getElementById("nextQuizBtn").addEventListener("click", () => {
                    quizIndex++;
                    renderQuizQuestion();
                });
            });
        });
    }

    // ==================== 6. RESTORATION & ACTION ====================
    function createProjectCard(proj) {
        const card = document.createElement("article");
        card.className = "wb-card";
        const statusCls = proj.status === "Completed" ? "cond-Healthy" : proj.status === "Ongoing" ? "cond-Moderate" : "cond-Data";
        card.innerHTML = `
            <div class="wb-card-img" style="height:180px;">
                <img src="${proj.image}" alt="${proj.title}" loading="lazy">
                <span class="condition-badge ${statusCls}">${proj.status}</span>
            </div>
            <div class="wb-card-body">
                <div class="wb-location">${proj.agency}</div>
                <h3>${proj.title}</h3>
                <p>${proj.summary}</p>
                <div class="wb-card-footer">
                    <span>Updated: ${proj.lastUpdated}</span>
                    <span class="link-arrow">Project Details →</span>
                </div>
            </div>
        `;
        card.addEventListener("click", () => openProjectModal(proj));
        return card;
    }

    function renderRestorationView(status = "All") {
        const grid = document.getElementById("restorationGrid");
        grid.innerHTML = "";
        const list = status === "All"
            ? AQUA_DATA.restorationProjects
            : AQUA_DATA.restorationProjects.filter(p => p.status === status);
        list.forEach(p => grid.appendChild(createProjectCard(p)));
    }

    document.querySelectorAll("#restorationStatusPills .pill-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#restorationStatusPills .pill-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderRestorationView(btn.dataset.restStatus);
        });
    });

    // ==================== 7. COMMUNITY REPORTS FEED ====================
    const repFilterSearch = document.getElementById("repFilterSearch");
    const repFilterCategory = document.getElementById("repFilterCategory");
    const repFilterVerification = document.getElementById("repFilterVerification");

    function renderCommunityReports() {
        const q = repFilterSearch.value.trim().toLowerCase();
        const cat = repFilterCategory.value;
        const ver = repFilterVerification.value;

        const filtered = reports.filter(r => {
            if (cat !== "All" && r.category !== cat) return false;
            if (ver === "Verified" && r.verification !== "Verified") return false;
            if (ver === "Unverified" && r.verification !== "Unverified") return false;
            if (ver === "Action in Progress" && r.status !== "Action in Progress") return false;
            if (ver === "Resolved" && r.status !== "Resolved") return false;
            if (q) {
                const hay = `${r.id} ${r.waterBodyName} ${r.title} ${r.description} ${r.location}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const grid = document.getElementById("communityReportsGrid");
        grid.innerHTML = "";
        if (filtered.length === 0) {
            grid.innerHTML = `<div class="knowledge-panel" style="grid-column:1/-1; text-align:center;"><h3>No matching community reports</h3></div>`;
            return;
        }
        filtered.forEach(r => grid.appendChild(createReportCard(r)));
    }

    [repFilterSearch, repFilterCategory, repFilterVerification].forEach(el => {
        el.addEventListener("input", renderCommunityReports);
        el.addEventListener("change", renderCommunityReports);
    });

    // ==================== 8. INSIGHTS DASHBOARD ====================
    function renderInsightsDashboard() {
        const totalWB = AQUA_DATA.waterBodies.length;
        const withData = AQUA_DATA.waterBodies.filter(w => w.waterQuality !== null).length;
        const critical = AQUA_DATA.waterBodies.filter(w => w.condition === "Critical").length;
        const resolvedRep = reports.filter(r => r.status === "Resolved").length;

        document.getElementById("insightsKpiGrid").innerHTML = `
            <div class="stat-item"><div class="stat-value">${totalWB}</div><div class="stat-label">Total Water Bodies Listed</div></div>
            <div class="stat-item"><div class="stat-value">${withData}</div><div class="stat-label">Basins with Monitoring Data</div></div>
            <div class="stat-item"><div class="stat-value">${critical}</div><div class="stat-label">Critical Attention Basins</div></div>
            <div class="stat-item"><div class="stat-value">${reports.length} (${resolvedRep} Resolved)</div><div class="stat-label">Citizen Observations Logged</div></div>
        `;

        // Condition Chart
        const condCounts = {
            Healthy: AQUA_DATA.waterBodies.filter(w => w.condition === "Healthy").length,
            Moderate: AQUA_DATA.waterBodies.filter(w => w.condition === "Moderate").length,
            Critical: critical,
            "Data Limited": AQUA_DATA.waterBodies.filter(w => w.condition === "Data Limited").length
        };

        if (conditionChartInstance) conditionChartInstance.destroy();
        conditionChartInstance = new Chart(document.getElementById("conditionChart"), {
            type: "doughnut",
            data: {
                labels: Object.keys(condCounts),
                datasets: [{
                    data: Object.values(condCounts),
                    backgroundColor: ["#0d9488", "#d97706", "#dc2626", "#94a3b8"]
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        // Issues Distribution Chart
        const catMap = {};
        reports.forEach(r => {
            catMap[r.category] = (catMap[r.category] || 0) + 1;
        });

        if (issuesChartInstance) issuesChartInstance.destroy();
        issuesChartInstance = new Chart(document.getElementById("issuesChart"), {
            type: "bar",
            data: {
                labels: Object.keys(catMap),
                datasets: [{
                    label: "Citizen Reports",
                    data: Object.values(catMap),
                    backgroundColor: "#0284c7",
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
            }
        });

        // Karnataka District Summary Table
        const kaBodies = AQUA_DATA.waterBodies.filter(w => w.state === "Karnataka");
        const districts = [...new Set(kaBodies.map(w => w.district))];
        const tbody = document.querySelector("#districtSummaryTable tbody");
        tbody.innerHTML = districts.map(d => {
            const list = kaBodies.filter(w => w.district === d);
            const lakes = list.filter(w => w.type === "Lake" || w.type === "Wetland").length;
            const rivers = list.filter(w => w.type === "River" || w.type === "Reservoir").length;
            const crit = list.filter(w => w.condition === "Critical").length;
            return `
                <tr>
                    <td><strong>${d}</strong></td>
                    <td>${list.length}</td>
                    <td>${lakes}</td>
                    <td>${rivers}</td>
                    <td>${crit > 0 ? `<span style="color:var(--critical); font-weight:700;">${crit} Priority</span>` : "Stable / Monitored"}</td>
                </tr>
            `;
        }).join("");
    }

    // ==================== 9. MODALS (REPORT & READER) ====================
    const reportModal = document.getElementById("reportModal");
    const citizenReportForm = document.getElementById("citizenReportForm");
    const reportConfirmation = document.getElementById("reportConfirmation");
    const repWaterBodySelect = document.getElementById("repWaterBody");

    function populateReportSelect() {
        repWaterBodySelect.innerHTML = AQUA_DATA.waterBodies
            .map(w => `<option value="${w.id}">${w.name} (${w.district}, ${w.state})</option>`)
            .join("");
    }

    function openReportModal(preselectId = null) {
        citizenReportForm.reset();
        citizenReportForm.classList.remove("hidden");
        reportConfirmation.classList.add("hidden");
        document.getElementById("repDate").valueAsDate = new Date();
        if (preselectId) repWaterBodySelect.value = preselectId;
        reportModal.classList.add("open");
        lucide.createIcons();
    }

    function closeReportModal() {
        reportModal.classList.remove("open");
    }

    ["openReportModalBtn", "heroReportBtn", "bannerReportBtn"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", () => openReportModal());
    });
    document.getElementById("closeReportModalBtn").addEventListener("click", closeReportModal);
    document.getElementById("cancelReportBtn").addEventListener("click", closeReportModal);
    document.getElementById("doneReportBtn").addEventListener("click", () => {
        closeReportModal();
        navigateTo("reports");
    });

    citizenReportForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const wbId = repWaterBodySelect.value;
        const wb = AQUA_DATA.waterBodies.find(w => w.id === wbId);
        const newId = `AQW-2026-${Math.floor(1050 + Math.random() * 8900)}`;
        const fileInput = document.getElementById("repPhoto");

        const finalizeSubmission = (photoDataUrl) => {
            const newReport = {
                id: newId,
                waterBodyId: wb.id,
                waterBodyName: wb.name,
                location: document.getElementById("repLocation").value.trim(),
                category: document.getElementById("repCategory").value,
                title: document.getElementById("repTitle").value.trim(),
                description: document.getElementById("repDescription").value.trim(),
                date: document.getElementById("repDate").value,
                verification: "Unverified",
                status: "Submitted",
                photo: photoDataUrl,
                timeline: [`Submitted (${document.getElementById("repDate").value})`, "Pending Moderator Verification"]
            };

            reports.unshift(newReport);
            saveReports();
            document.getElementById("generatedReportId").textContent = newId;
            citizenReportForm.classList.add("hidden");
            reportConfirmation.classList.remove("hidden");
            lucide.createIcons();
        };

        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = () => finalizeSubmission(reader.result);
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            finalizeSubmission(null);
        }
    });

    // Reader Modal (Articles & Restoration Projects)
    const readerModal = document.getElementById("readerModal");
    document.getElementById("closeReaderModalBtn").addEventListener("click", () => readerModal.classList.remove("open"));

    function openArticleModal(artId) {
        const art = AQUA_DATA.articles.find(a => a.id === artId);
        if (!art) return;
        document.getElementById("readerModalHeader").innerHTML = `
            <span class="eyebrow">${art.category} • ${art.readTime}</span>
            <h2>${art.title}</h2>
        `;
        document.getElementById("readerModalBody").innerHTML = `
            <div style="display:flex; flex-direction:column; gap:0.85rem; line-height:1.7;">${art.content}</div>
        `;
        readerModal.classList.add("open");
    }

    function openProjectModal(proj) {
        document.getElementById("readerModalHeader").innerHTML = `
            <span class="eyebrow">${proj.agency}</span>
            <h2>${proj.title}</h2>
        `;
        document.getElementById("readerModalBody").innerHTML = `
            <p style="margin-bottom:1rem;"><strong>Location:</strong> ${proj.location} &nbsp;|&nbsp; <strong>Status:</strong> ${proj.status} &nbsp;|&nbsp; <strong>Area/Scope:</strong> ${proj.areaRestored}</p>
            <p style="margin-bottom:1rem; color:var(--text-muted);">${proj.summary}</p>
            <h4>Documented Work & Milestones</h4>
            <ul style="margin:0.5rem 0 1rem 1.2rem;">
                ${proj.workCompleted.map(w => `<li>${w}</li>`).join("")}
            </ul>
            <p style="margin-bottom:1rem;"><strong>Expected Ecological Outcomes:</strong> ${proj.expectedResults}</p>
            <h4>Project Update Timeline</h4>
            <div class="timeline-list" style="margin:0.75rem 0 1.25rem;">
                ${proj.timeline.map(t => `<div class="timeline-entry"><strong>${t.date}:</strong> ${t.event}</div>`).join("")}
            </div>
            <a href="${proj.sourceUrl}" target="_blank" rel="noopener" class="btn btn-outline">Official Agency Portal ↗</a>
        `;
        readerModal.classList.add("open");
    }

    // ==================== BOOTSTRAP ====================
    populateHierarchyFilters();
    populateReportSelect();
    renderHomeView();
    lucide.createIcons();
});