/* CIS Assurance assessment application — generated from the source workbook. */
(() => {
  "use strict";

  const source = window.ASSESSMENT_DATA;
  const storageKey = "cis-assurance-assessment-v2";
  const settingsKey = "cis-assurance-settings-v1";
  const dimensions = ["policy", "implementation", "automation", "reporting"];
  const dimensionLabels = { policy: "Policy", implementation: "Implementation", automation: "Automation", reporting: "Reporting" };
  const internalResourceOptions = ["Full", "Partial", "None"];
  const cisControlsSummary = "The CIS Controls are a prioritised set of practical cyber security safeguards. They give organisations a clear baseline for reducing common risks, identifying capability gaps, prioritising investment and demonstrating measurable improvement.";
  const scoreMap = {
    "No Policy": 0, "Informal Policy": .25, "Partial Written Policy": .5, "Written Policy": .75, "Approved Written Policy": 1,
    "Not Implemented": 0, "Parts of Policy Implemented": .25, "Implemented on Some Systems": .5, "Implemented on Most Systems": .75, "Implemented on All Systems": 1,
    "Not Automated": 0, "Parts of Policy Automated": .25, "Automated on Some Systems": .5, "Automated on Most Systems": .75, "Automated on All Systems": 1,
    "Not Reported": 0, "Parts of Policy Reported": .25, "Reported on Some Systems": .5, "Reported on Most Systems": .75, "Reported on All Systems": 1,
  };

  const icons = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
    clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 10h6m-6 4h6m-6 4h4"/></svg>',
    evidence: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 3h12l4 4v14H4z"/><path d="M16 3v5h4M8 12h8m-8 4h6"/></svg>',
    products: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h14v18H5zM8 16l3-3 2 2 3-4"/><path d="M8 7h8"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.5 8.5 0 1 0 12 12Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m-4-4 4 4 4-4M5 19h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 17V5m-4 4 4-4 4 4M5 20h14"/></svg>',
    excel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h10l4 4v14H5zM15 3v5h4M8 11l5 6m0-6-5 6"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h10l4 4v14H5zM15 3v5h4"/><path d="M8 16h2.5a2 2 0 0 0 0-4H8v6m6 0v-6h3"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m4 20 4.2-1 10.7-10.7-3.2-3.2L5 15.8 4 20Z"/><path d="m13.8 7 3.2 3.2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m7 10 5 5 5-5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2.5 20 6v5.4c0 4.9-3.2 8.3-8 9.6-4.8-1.3-8-4.7-8-9.6V6l8-3.5Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5m-18 4 9 5 9-5"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5m0 3v.1"/></svg>',
    filecheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 3h10l4 4v14H5zM15 3v5h4"/><path d="m8 15 2.2 2.2L16 11.5"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5m0 3v.1"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16m-10 4v6m4-6v6M7 7l1 14h8l1-14M9 7V4h6v3"/></svg>',
  };

  const initialResponses = Object.fromEntries(source.controls.flatMap(control => control.safeguards.map(s => [s.id, {
    policy: "", implementation: "", automation: "", reporting: "",
    evidence: "", kpi: "",
  }])));

  const saved = safeParse(localStorage.getItem(storageKey));
  const state = {
    responses: { ...initialResponses, ...(saved?.responses || {}) },
    products: Array.isArray(saved?.products) ? saved.products.map((product) => ({ ...product, maturityLevel: isRoadmapStatus(product.status) ? "1" : String(product.maturityLevel || "1") })) : [],
    profile: { organisation: "", owner: "", period: "", startDate: "", branding: "", brandingWidth: 0, brandingHeight: 0, ...(saved?.profile || {}) },
    view: "start",
    control: "all",
    search: "",
    ig: "all",
    focus: "all",
    evidenceSearch: "",
    productSearch: "",
    productCapability: "all",
    productStatus: "all",
  };

  function safeParse(value) { try { return value ? JSON.parse(value) : null; } catch { return null; } }
  function escapeHtml(value) { return String(value ?? "").replace(/[&<>'"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c])); }
  function clamp(value, min = 0, max = 1) { return Math.min(max, Math.max(min, Number(value) || 0)); }
  function percent(value) { return `${Math.round(clamp(value) * 100)}%`; }
  function average(values) { const valid = values.filter(v => Number.isFinite(v)); return valid.length ? valid.reduce((a, b) => a + b, 0) / valid.length : 0; }
  function statusScore(value) { return Object.prototype.hasOwnProperty.call(scoreMap, value) ? scoreMap[value] : null; }
  function response(id) { return state.responses[id] || initialResponses[id]; }
  function allSafeguards() { return source.controls.flatMap(c => c.safeguards.map(s => ({ ...s, controlId: c.id, controlTitle: c.title }))); }
  function dimensionAverage(items, dimension) { return average(items.map(s => statusScore(response(s.id)[dimension])).filter(Number.isFinite)); }
  function controlMetrics(control) {
    const dims = Object.fromEntries(dimensions.map(d => [d, dimensionAverage(control.safeguards, d)]));
    return { ...dims, overall: average(Object.values(dims)), evidence: control.safeguards.filter(s => response(s.id).evidence.trim()).length / control.safeguards.length };
  }
  function allControlMetrics() { return source.controls.map(c => ({ control: c, ...controlMetrics(c) })); }
  function groupScores() { return [1, 2, 3].map(group => dimensionAverage(allSafeguards().filter(s => s.groups.includes(group)), "implementation")); }
  function maturity() {
    const safeguards = allSafeguards();
    const levels = [
      { name: "Policies complete", detail: "All safeguards", value: dimensionAverage(safeguards, "policy") },
      { name: "Foundational controls", detail: "Controls 1–5 implemented", value: dimensionAverage(safeguards.filter(s => s.controlId <= 5), "implementation") },
      { name: "Controls implemented", detail: "All safeguards", value: dimensionAverage(safeguards, "implementation") },
      { name: "Controls automated", detail: "Technical enforcement", value: dimensionAverage(safeguards, "automation") },
      { name: "Controls reported", detail: "Business oversight", value: dimensionAverage(safeguards, "reporting") },
    ];
    return { levels, rating: levels.reduce((sum, l) => sum + l.value, 0) };
  }
  function overallScore() { return average(allControlMetrics().map(m => m.overall)); }
  function evidenceCoverage() { const all = allSafeguards(); return all.filter(s => response(s.id).evidence.trim()).length / all.length; }
  function lowScore(s) {
    const r = response(s.id);
    return average([statusScore(r.policy), statusScore(r.implementation), statusScore(r.automation), statusScore(r.reporting)].filter(Number.isFinite));
  }
  function priorityGaps(limit = Infinity) { return allSafeguards().filter(s => statusScore(response(s.id).implementation) !== null && statusScore(response(s.id).implementation) < .5).sort((a, b) => lowScore(a) - lowScore(b)).slice(0, limit); }
  function riskText(score) { return score < .25 ? "Critical" : score < .5 ? "High" : score < .75 ? "Watch" : "On track"; }

  let saveTimer;
  function saveState() {
    clearTimeout(saveTimer);
    const indicator = document.getElementById("saveStatus");
    if (indicator) indicator.textContent = "Saving…";
    saveTimer = setTimeout(() => {
      localStorage.setItem(storageKey, JSON.stringify({ responses: state.responses, products: state.products, profile: state.profile, savedAt: new Date().toISOString() }));
      if (indicator) indicator.textContent = "Saved locally";
    }, 220);
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach(el => { const name = el.dataset.icon; if (icons[name]) el.innerHTML = icons[name]; });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function applyTheme(theme, persist = true) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const icon = icons[dark ? "sun" : "moon"];
    const actionLabel = dark ? "Light mode" : "Dark mode";
    const shortLabel = dark ? "Light" : "Dark";
    const sidebarButton = document.getElementById("themeToggle");
    const topButton = document.getElementById("themeToggleTop");
    if (sidebarButton) { sidebarButton.querySelector("[data-icon]")?.remove(); sidebarButton.innerHTML = `${icon}<span id="themeSidebarLabel">${shortLabel}</span>`; sidebarButton.setAttribute("aria-label", `Enable ${actionLabel.toLowerCase()}`); }
    if (topButton) { topButton.innerHTML = `${icon}<span class="button-label" id="themeTopLabel">${actionLabel}</span>`; topButton.setAttribute("aria-label", `Enable ${actionLabel.toLowerCase()}`); }
    if (persist) localStorage.setItem(settingsKey, JSON.stringify({ theme: dark ? "dark" : "light" }));
  }

  function toggleTheme() { applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); }

  function navigate(view) {
    state.view = view;
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${view}`));
    document.querySelectorAll(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.view === view));
    document.getElementById("breadcrumbCurrent").textContent = ({ start: "Start", dashboard: "Dashboard", assessment: "Assessment", evidence: "Evidence & KPIs", products: "Service Products", report: "Report centre" })[view];
    document.getElementById("sidebar").classList.remove("open");
    if (view === "dashboard") renderDashboard();
    if (view === "assessment") renderAssessment();
    if (view === "evidence") renderEvidence();
    if (view === "products") renderProducts();
    if (view === "report") renderReportPreview();
    renderSectionBranding();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSideNav() {
    const metrics = allControlMetrics();
    document.getElementById("controlNav").innerHTML = metrics.map(m => `<button class="control-chip ${String(state.control) === String(m.control.id) ? "active" : ""}" data-control="${m.control.id}" title="${escapeHtml(m.control.title)}">C${m.control.id} · ${Math.round(m.implementation * 100)}</button>`).join("");
    document.getElementById("navProgress").textContent = percent(overallScore());
    document.getElementById("navProductCount").textContent = String(state.products.length);
  }

  function renderKpis() {
    const maturityData = maturity();
    const gaps = priorityGaps();
    const controlsOnTrack = allControlMetrics().filter(m => m.implementation >= .75).length;
    const evidence = evidenceCoverage();
    const cards = [
      { icon: "shield", tone: "teal", label: "Overall maturity", value: percent(overallScore()), detail: `${maturityData.rating.toFixed(1)} of 5 maturity rating`, trend: "Live" },
      { icon: "layers", tone: "blue", label: "Controls on track", value: `${controlsOnTrack} / 18`, detail: "At least 75% implemented", trend: `${Math.round(controlsOnTrack / 18 * 100)}%` },
      { icon: "alert", tone: "red", label: "Priority gaps", value: String(gaps.length), detail: "Below partial implementation", trend: gaps.length ? "Action" : "Clear" },
      { icon: "filecheck", tone: "amber", label: "Evidence coverage", value: percent(evidence), detail: `${Math.round(evidence * 153)} of 153 safeguards`, trend: evidence >= .8 ? "Strong" : "Build" },
    ];
    document.getElementById("kpiGrid").innerHTML = cards.map(c => `<article class="kpi-card"><div class="kpi-icon tone-${c.tone}"><span data-icon="${c.icon}"></span></div><div class="kpi-copy"><span>${c.label}</span><strong>${c.value}</strong><small>${c.detail}</small></div><b class="kpi-trend">${c.trend}</b></article>`).join("");
    hydrateIcons(document.getElementById("kpiGrid"));
  }

  function renderControlChart() {
    const metrics = allControlMetrics();
    const width = 920, height = 270, left = 34, right = 10, top = 12, bottom = 38;
    const plotH = height - top - bottom, plotW = width - left - right, step = plotW / metrics.length, barW = Math.min(28, step * .62);
    const grid = [0, .25, .5, .75, 1].map(v => { const y = top + plotH * (1 - v); return `<line class="chart-grid" x1="${left}" y1="${y}" x2="${width-right}" y2="${y}"/><text class="chart-label" x="${left-7}" y="${y+3}" text-anchor="end">${Math.round(v*100)}%</text>`; }).join("");
    const bars = metrics.map((m, i) => {
      const x = left + i * step + (step - barW) / 2, h = plotH * m.implementation, y = top + plotH - h;
      const fill = m.implementation < .5 ? "var(--red)" : m.implementation < .75 ? "var(--amber)" : "var(--teal)";
      return `<g data-chart-control="${m.control.id}"><rect class="chart-bar" x="${x}" y="${y}" width="${barW}" height="${Math.max(h,2)}" rx="4" fill="${fill}"><title>Control ${m.control.id}: ${percent(m.implementation)}</title></rect><text class="chart-value" x="${x+barW/2}" y="${Math.max(y-5,9)}" text-anchor="middle">${Math.round(m.implementation*100)}</text><text class="chart-label" x="${x+barW/2}" y="${height-15}" text-anchor="middle">C${m.control.id}</text></g>`;
    }).join("");
    document.getElementById("controlChart").innerHTML = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Implementation percentage for all 18 CIS Controls">${grid}${bars}</svg>`;
  }

  function renderIgChart() {
    document.getElementById("igChart").innerHTML = groupScores().map((value, i) => `<div class="ig-row"><span class="ig-badge">IG${i+1}</span><div class="progress-track"><div class="progress-fill" style="width:${percent(value)}"></div></div><strong>${percent(value)}</strong></div>`).join("");
  }

  function renderMaturity() {
    const data = maturity();
    document.getElementById("maturityPill").textContent = `${data.rating.toFixed(1)} / 5`;
    document.getElementById("maturityList").innerHTML = data.levels.map((l, i) => `<div class="maturity-item"><span class="level-number">${i+1}</span><div><strong>${l.name}</strong><small>${l.detail}</small><div class="progress-track" style="margin-top:5px"><div class="progress-fill" style="width:${percent(l.value)}"></div></div></div><span class="maturity-value">${percent(l.value)}</span></div>`).join("");
  }

  function attackCapability() {
    const implementation = Object.fromEntries(allControlMetrics().map(m => [m.control.id, m.implementation]));
    const preventive = [[2,7,4,5,9],[2,7,4,5],[2,7,4,5],[2,7,4,5],[2,7,4,5],[2,7,4,5,6],[2,7,4,5,13,14,6],[2,7,4,5,12,13,6],[2,7,4,5,12,13,6],[12,13],[12,13]];
    const detective = [[1,8],[1,8],[1,8],[1,8],[1,8],[1,8],[1,8],[1,8],[1,8],[1,8,13],[1,8,13]];
    return source.attack.map((item, i) => ({ ...item, preventive: average((preventive[i] || []).map(id => implementation[id])), detective: average((detective[i] || []).map(id => implementation[id])) }));
  }

  function renderAttackChart() {
    document.getElementById("attackChart").innerHTML = `<div class="attack-grid">${attackCapability().map(a => `<div class="attack-row" title="Preventive ${percent(a.preventive)} · Detective ${percent(a.detective)}"><span>${escapeHtml(a.activity)}</span><div class="dual-bar"><i style="width:${percent(a.preventive)}"></i><i style="width:${percent(a.detective)}"></i></div><b>${Math.round(average([a.preventive,a.detective])*100)}</b></div>`).join("")}</div>`;
  }

  function renderPriorities() {
    const gaps = priorityGaps(7);
    document.getElementById("priorityList").innerHTML = gaps.length ? `<div class="priority-list">${gaps.map(s => `<div class="priority-item" data-open-safeguard="${s.id}"><span class="priority-id">${s.id}</span><div><strong>${escapeHtml(s.controlTitle)}</strong><small>${escapeHtml(s.detail)}</small></div><span class="risk-badge">${riskText(lowScore(s))}</span></div>`).join("")}</div>` : `<div class="empty-state">No high-priority implementation gaps found.</div>`;
  }

  const cafObjectiveNames = {
    A: "Managing security risk",
    B: "Protecting against cyber attack",
    C: "Detecting cyber security events",
    D: "Minimising incident impact",
  };

  function productPortfolioMetrics() {
    const products = state.products.map((product) => ({
      product,
      capability: capabilityById(product.capabilityType),
      maturity: effectiveProductMaturity(product),
    }));
    const controls = source.controls.map((control) => {
      const mapped = products.filter((item) => item.capability?.controlIds?.includes(control.id));
      return { id: control.id, title: control.title, count: mapped.length, maturity: mapped.length ? average(mapped.map((item) => item.maturity)) : null };
    });
    const caf = Object.entries(cafObjectiveNames).map(([id, name]) => {
      const mapped = products.filter((item) => item.capability?.cafRefs?.some((ref) => String(ref.id).startsWith(id)));
      return { id, name, count: mapped.length, maturity: mapped.length ? average(mapped.map((item) => item.maturity)) : null };
    });
    return { products, controls, caf };
  }

  function maturityColour(level) {
    return level < 1.5 ? "var(--red)" : level < 2.5 ? "var(--amber)" : level < 3.5 ? "var(--blue)" : level < 4.5 ? "var(--teal)" : "var(--green)";
  }

  function portfolioEmptyState(message) {
    return `<div class="portfolio-empty"><span data-icon="products"></span><h3>No Service Product data yet</h3><p>${escapeHtml(message)}</p><button class="button secondary" data-go="products">Add Service Products</button></div>`;
  }

  function renderProductDistributionCharts() {
    const target = document.getElementById("productDistributionCharts");
    const data = productPortfolioMetrics();
    if (!data.products.length) {
      target.innerHTML = portfolioEmptyState("Add products and select their capability types to see mapped CIS and CAF coverage.");
      hydrateIcons(target);
      return;
    }
    const width = 900, height = 235, left = 30, right = 10, top = 28, bottom = 34;
    const maxCount = Math.max(1, ...data.controls.map((item) => item.count));
    const plotH = height - top - bottom, step = (width - left - right) / data.controls.length, barW = Math.min(28, step * .62);
    const grid = [0, .5, 1].map((fraction) => {
      const y = top + plotH * (1 - fraction);
      return `<line class="chart-grid" x1="${left}" y1="${y}" x2="${width-right}" y2="${y}"/><text class="chart-label" x="${left-7}" y="${y+3}" text-anchor="end">${Math.round(maxCount*fraction)}</text>`;
    }).join("");
    const controlBars = data.controls.map((item, index) => {
      const x = left + index * step + (step - barW) / 2, barHeight = plotH * item.count / maxCount, y = top + plotH - barHeight;
      return `<g><rect class="chart-bar" x="${x}" y="${y}" width="${barW}" height="${Math.max(barHeight, item.count ? 3 : 1)}" rx="4" fill="${item.count ? "var(--blue)" : "var(--line)"}"><title>Control ${item.id}: ${item.count} mapped product${item.count === 1 ? "" : "s"}</title></rect><text class="chart-value" x="${x+barW/2}" y="${Math.max(y-6,12)}" text-anchor="middle">${item.count}</text><text class="chart-label" x="${x+barW/2}" y="${height-12}" text-anchor="middle">C${item.id}</text></g>`;
    }).join("");
    const cafMax = Math.max(1, ...data.caf.map((item) => item.count));
    const cafRows = data.caf.map((item) => `<div class="caf-distribution-row"><span class="caf-objective">${item.id}</span><div><strong>${escapeHtml(item.name)}</strong><div class="progress-track"><div class="caf-fill caf-${item.id.toLowerCase()}" style="width:${percent(item.count/cafMax)}"></div></div></div><b>${item.count}</b></div>`).join("");
    target.innerHTML = `<div class="distribution-split"><div><span class="chart-subtitle">CIS Control coverage</span><svg class="chart-svg product-count-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Number of Service Products mapped to each CIS Control">${grid}${controlBars}</svg></div><div class="caf-distribution"><span class="chart-subtitle">NCSC CAF objective coverage</span>${cafRows}<p class="chart-footnote">Counts are unique products mapped within each objective.</p></div></div>`;
  }

  function renderProductControlMaturityChart() {
    const target = document.getElementById("productControlMaturityChart");
    const data = productPortfolioMetrics();
    if (!data.products.length) {
      target.innerHTML = portfolioEmptyState("Control maturity will be averaged from the products mapped to each CIS Control.");
      hydrateIcons(target);
      return;
    }
    const width = 900, height = 260, left = 30, right = 10, top = 15, bottom = 38;
    const plotH = height - top - bottom, step = (width - left - right) / data.controls.length, barW = Math.min(28, step * .62);
    const grid = [0, 1, 2, 3, 4, 5].map((level) => { const y = top + plotH * (1-level/5); return `<line class="chart-grid" x1="${left}" y1="${y}" x2="${width-right}" y2="${y}"/><text class="chart-label" x="${left-7}" y="${y+3}" text-anchor="end">${level}</text>`; }).join("");
    const bars = data.controls.map((item, index) => {
      const value = item.maturity || 0, x = left + index * step + (step-barW)/2, barHeight = plotH * value / 5, y = top + plotH - barHeight;
      return `<g><rect class="chart-bar" x="${x}" y="${y}" width="${barW}" height="${Math.max(barHeight, 1)}" rx="4" fill="${item.maturity === null ? "var(--line)" : maturityColour(value)}"><title>Control ${item.id}: ${item.maturity === null ? "No mapped products" : `${value.toFixed(1)} average maturity from ${item.count} product${item.count === 1 ? "" : "s"}`}</title></rect><text class="chart-value" x="${x+barW/2}" y="${Math.max(y-6,10)}" text-anchor="middle">${item.maturity === null ? "–" : value.toFixed(1)}</text><text class="chart-label" x="${x+barW/2}" y="${height-14}" text-anchor="middle">C${item.id}</text></g>`;
    }).join("");
    target.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Average Service Product maturity for each CIS Control">${grid}${bars}</svg><div class="maturity-legend"><span><i class="level-1"></i>Initial</span><span><i class="level-2"></i>Managed</span><span><i class="level-3"></i>Defined</span><span><i class="level-4"></i>Measured</span><span><i class="level-5"></i>Optimising</span></div>`;
  }

  function renderProductMaturityChart() {
    const target = document.getElementById("productMaturityChart");
    const data = productPortfolioMetrics();
    if (!data.products.length) {
      target.innerHTML = portfolioEmptyState("Each product will appear here with its maturity level and capability mapping.");
      hydrateIcons(target);
      return;
    }
    const rows = [...data.products].sort((a, b) => b.maturity - a.maturity || String(a.product.product).localeCompare(String(b.product.product))).map((item) => {
      const maturity = maturityByLevel(item.maturity);
      return `<div class="product-maturity-row" title="${escapeHtml(isRoadmapStatus(item.product.status) ? "Roadmap products remain at Level 1 until implementation begins." : maturity.description)}"><div><strong>${escapeHtml(item.product.product || "Untitled service product")}</strong><small>${escapeHtml(item.capability?.name || "Capability not selected")} · ${escapeHtml(item.product.status)}</small></div><div class="product-maturity-track"><i style="width:${item.maturity*20}%;background:${maturityColour(item.maturity)}"></i><span>${escapeHtml(maturity.state)}</span></div><b>L${item.maturity}</b></div>`;
    }).join("");
    target.innerHTML = `<div class="product-maturity-scale"><span>1 Initial</span><span>3 Defined</span><span>5 Optimising</span></div><div class="product-maturity-list">${rows}</div>`;
  }

  function renderServiceProductDashboard() { renderProductDistributionCharts(); renderProductControlMaturityChart(); renderProductMaturityChart(); }

  function renderDashboard() { renderKpis(); renderControlChart(); renderIgChart(); renderMaturity(); renderAttackChart(); renderPriorities(); renderServiceProductDashboard(); renderSideNav(); }

  function optionMarkup(dimension, selected) {
    return `<option value="" ${selected ? "" : "selected"}>Select…</option>${source.options[dimension].map(o => `<option value="${escapeHtml(o)}" ${o === selected ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}`;
  }

  function safeguardMatches(s) {
    const q = state.search.toLowerCase().trim();
    const r = response(s.id);
    if (state.control !== "all" && Number(state.control) !== s.controlId) return false;
    if (state.ig !== "all" && !s.groups.includes(Number(state.ig))) return false;
    if (q && ![s.id, s.title, s.detail, s.assetClass, s.sensor, s.nist, s.cafMap, r.evidence, s.controlTitle].join(" ").toLowerCase().includes(q)) return false;
    if (state.focus === "gap" && !(statusScore(r.implementation) !== null && statusScore(r.implementation) < .5)) return false;
    if (state.focus === "evidence" && r.evidence.trim()) return false;
    if (state.focus === "complete" && statusScore(r.implementation) !== 1) return false;
    return true;
  }

  function renderAssessmentFilters() {
    const controlFilter = document.getElementById("controlFilter");
    controlFilter.innerHTML = `<option value="all">All 18 controls</option>${source.controls.map(c => `<option value="${c.id}">C${c.id} · ${escapeHtml(c.title)}</option>`).join("")}`;
    controlFilter.value = state.control;
    document.getElementById("igFilter").value = state.ig;
    document.getElementById("focusFilter").value = state.focus;
    document.getElementById("assessmentSearch").value = state.search;
  }

  function renderControlSummary() {
    const selected = state.control === "all" ? null : source.controls.find(c => c.id === Number(state.control));
    const controls = selected ? [selected] : source.controls;
    const safeguards = controls.flatMap(c => c.safeguards);
    const implementation = dimensionAverage(safeguards, "implementation");
    const evidence = safeguards.filter(s => response(s.id).evidence.trim()).length / safeguards.length;
    const gaps = safeguards.filter(s => statusScore(response(s.id).implementation) !== null && statusScore(response(s.id).implementation) < .5).length;
    const cafRefs = [...new Map(safeguards.flatMap((s) => s.cafMappings || []).map((mapping) => [mapping.id, mapping])).values()].sort((a,b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
    const shownCaf = cafRefs.slice(0, 14);
    document.getElementById("controlSummary").innerHTML = `<div class="control-summary-main"><div class="ring" style="--value:${percent(implementation)}"><strong>${percent(implementation)}</strong></div><div><h2>${selected ? `Control ${selected.id}: ${escapeHtml(selected.title)}` : "All CIS Controls"}</h2><p>${safeguards.length} safeguards · ${percent(evidence)} evidence coverage · ${gaps} priority gaps</p></div></div><div class="summary-stats"><div class="summary-stat"><span>Policy</span><strong>${percent(dimensionAverage(safeguards,"policy"))}</strong></div><div class="summary-stat"><span>Automation</span><strong>${percent(dimensionAverage(safeguards,"automation"))}</strong></div><div class="summary-stat"><span>Reporting</span><strong>${percent(dimensionAverage(safeguards,"reporting"))}</strong></div></div><div class="control-caf-strip"><strong>NCSC CAF v4.0 mapped references</strong><div class="mapping-tags">${shownCaf.length ? shownCaf.map((ref) => `<span class="mapping-tag caf" title="${escapeHtml(ref.description)}">${escapeHtml(ref.id)} · ${escapeHtml(ref.title)}</span>`).join("") : `<span class="mapping-empty">No direct CAF mapping is listed for this control.</span>`}${cafRefs.length > shownCaf.length ? `<span class="mapping-tag caf">+${cafRefs.length-shownCaf.length} more</span>` : ""}</div></div>`;
  }

  function renderSafeguards() {
    const items = allSafeguards().filter(safeguardMatches);
    document.getElementById("resultCount").textContent = `${items.length} safeguard${items.length === 1 ? "" : "s"} shown`;
    document.getElementById("safeguardList").innerHTML = items.length ? items.map(s => {
      const r = response(s.id);
      const mapping = [["CAF", s.cafMap], ["Cyber Essentials", s.ceMap], ["ISO", s.isoMap], ["ATT&CK", s.attackTypes]].filter(([,v]) => String(v || "").trim());
      return `<article class="safeguard-card" id="safeguard-${s.id.replace(".","-")}"><div class="safeguard-top"><span class="safeguard-id">${s.id}</span><div class="safeguard-copy"><h3>${escapeHtml(s.title || `Safeguard ${s.id}`)}</h3><p>${escapeHtml(s.detail)}</p><div class="tag-row"><span class="tag">${escapeHtml(s.nist)}</span><span class="tag">${escapeHtml(s.assetClass || "General")}</span><span class="tag">IG${s.groups.join(" · IG")}</span>${s.sensor ? `<span class="tag">${escapeHtml(s.sensor)}</span>` : ""}</div></div>${dimensions.map(d => `<label class="score-field"><span>${dimensionLabels[d]}</span><select data-response-id="${s.id}" data-dimension="${d}">${optionMarkup(d, r[d])}</select></label>`).join("")}<button class="expand-button" data-expand="${s.id}" aria-label="Show evidence and mappings"><span data-icon="chevron"></span></button></div><div class="safeguard-details"><div><label class="evidence-field"><span>Evidence, observation or audit note</span><textarea data-response-id="${s.id}" data-dimension="evidence" placeholder="Record evidence, links, owners or observations…">${escapeHtml(r.evidence)}</textarea></label>${mapping.length ? `<div class="mapping-box">${mapping.map(([label,value]) => `<strong>${label}:</strong> ${escapeHtml(String(value).replace(/\n/g," · "))}`).join("<br>")}</div>` : ""}</div><label class="evidence-field"><span>Key performance indicator</span><input data-response-id="${s.id}" data-dimension="kpi" value="${escapeHtml(r.kpi)}" placeholder="e.g. % assets inventoried"></label></div></article>`;
    }).join("") : `<div class="empty-state"><h3>No safeguards match these filters</h3><p>Adjust the search or focus filters to see more results.</p></div>`;
    hydrateIcons(document.getElementById("safeguardList"));
  }

  function renderAssessment() { renderAssessmentFilters(); renderControlSummary(); renderSafeguards(); renderSideNav(); }

  function renderEvidence() {
    const all = allSafeguards();
    const withEvidence = all.filter(s => response(s.id).evidence.trim());
    const withKpi = all.filter(s => response(s.id).kpi.trim());
    const strong = all.filter(s => response(s.id).evidence.trim() && statusScore(response(s.id).implementation) >= .75);
    const cards = [
      { icon: "filecheck", tone: "teal", label: "Evidence recorded", value: String(withEvidence.length), detail: `${percent(withEvidence.length/all.length)} coverage` },
      { icon: "layers", tone: "blue", label: "KPIs defined", value: String(withKpi.length), detail: `${percent(withKpi.length/all.length)} of safeguards` },
      { icon: "shield", tone: "teal", label: "Audit ready", value: String(strong.length), detail: "Evidence + ≥75% implementation" },
      { icon: "alert", tone: "amber", label: "Evidence gaps", value: String(all.length-withEvidence.length), detail: "Require supporting material" },
    ];
    document.getElementById("evidenceKpis").innerHTML = cards.map(c => `<article class="kpi-card"><div class="kpi-icon tone-${c.tone}"><span data-icon="${c.icon}"></span></div><div class="kpi-copy"><span>${c.label}</span><strong>${c.value}</strong><small>${c.detail}</small></div></article>`).join("");
    hydrateIcons(document.getElementById("evidenceKpis"));
    const q = state.evidenceSearch.toLowerCase().trim();
    const filtered = all.filter(s => !q || [s.id,s.controlTitle,s.detail,response(s.id).evidence,response(s.id).kpi].join(" ").toLowerCase().includes(q));
    document.getElementById("evidenceTable").innerHTML = filtered.map(s => { const r = response(s.id); const ready = r.evidence.trim(); return `<tr><td><strong>${s.id}</strong></td><td>C${s.controlId} · ${escapeHtml(s.controlTitle)}</td><td><p>${escapeHtml(r.evidence || "No evidence recorded")}</p></td><td><p>${escapeHtml(r.kpi || "—")}</p></td><td><span class="readiness ${ready ? "ready" : "missing"}">${ready ? "Evidence held" : "Missing"}</span></td></tr>`; }).join("");
  }

  function capabilityById(id) { return source.capabilityTypes.find((capability) => capability.id === id); }
  function maturityByLevel(level) { return source.serviceProductMaturityLevels.find((item) => item.level === String(level)) || source.serviceProductMaturityLevels[0]; }
  function isRoadmapStatus(status) { return status === "1-3 Year Roadmap" || status === "5 Year plus Roadmap"; }
  function effectiveProductMaturity(product) {
    if (isRoadmapStatus(product?.status)) return 1;
    return Math.min(5, Math.max(1, Number(product?.maturityLevel) || 1));
  }
  function productStatusClass(status) {
    if (status === "Fully implemented") return "status-live";
    if (status.startsWith("Part implemented")) return "status-part";
    if (status.startsWith("1-3")) return "status-roadmap";
    return "status-long";
  }
  function createProduct() {
    return {
      id: `product-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      product: "",
      capabilityType: source.capabilityTypes[0]?.id || "",
      primaryFunction: "",
      keyProtection: "",
      status: source.serviceProductStatuses[0],
      maturityLevel: "1",
      responsibleTeam: "",
      contractEndDate: "",
      supplier: "",
      reseller: "",
      internalResource: "",
    };
  }
  function productMatches(product) {
    const q = state.productSearch.toLowerCase().trim();
    const capability = capabilityById(product.capabilityType);
    if (state.productCapability !== "all" && product.capabilityType !== state.productCapability) return false;
    if (state.productStatus !== "all" && product.status !== state.productStatus) return false;
    if (q && ![product.product, capability?.name, product.primaryFunction, product.keyProtection, product.responsibleTeam, product.supplier, product.reseller, product.internalResource, product.status].join(" ").toLowerCase().includes(q)) return false;
    return true;
  }
  function productFieldOptions(items, selected) { return items.map((item) => `<option value="${escapeHtml(item.id ?? item)}" ${(item.id ?? item) === selected ? "selected" : ""}>${escapeHtml(item.name ?? item)}</option>`).join(""); }
  function productCommercialFields(product) {
    return `<label class="field"><span>Contract end date</span><input type="date" data-product-id="${product.id}" data-product-field="contractEndDate" value="${escapeHtml(product.contractEndDate || "")}"></label><label class="field"><span>Supplier</span><input data-product-id="${product.id}" data-product-field="supplier" value="${escapeHtml(product.supplier || "")}" placeholder="Product or service supplier"></label><label class="field"><span>Reseller</span><input data-product-id="${product.id}" data-product-field="reseller" value="${escapeHtml(product.reseller || "")}" placeholder="Reseller or procurement partner"></label><label class="field"><span>Internal resource</span><select data-product-id="${product.id}" data-product-field="internalResource"><option value="" ${product.internalResource ? "" : "selected"}>Select…</option>${productFieldOptions(internalResourceOptions, product.internalResource || "")}</select></label>`;
  }
  function renderProducts() {
    const total = state.products.length;
    const live = state.products.filter((p) => p.status === "Fully implemented").length;
    const onboarding = state.products.filter((p) => p.status.startsWith("Part implemented")).length;
    const roadmap = total - live - onboarding;
    const mappedControls = new Set(state.products.flatMap((p) => capabilityById(p.capabilityType)?.controlIds ?? [])).size;
    const averageMaturity = total ? average(state.products.map(effectiveProductMaturity)) : 0;
    const averageMaturityState = total ? maturityByLevel(Math.round(averageMaturity)).state : "No products recorded";
    const cards = [
      { icon: "products", tone: "teal", label: "Service products", value: String(total), detail: "Recorded in the capability portfolio" },
      { icon: "shield", tone: "teal", label: "Fully implemented", value: String(live), detail: total ? `${percent(live / total)} of products` : "No products recorded" },
      { icon: "layers", tone: "blue", label: "Onboarding / expanding", value: String(onboarding), detail: "Part implemented" },
      { icon: "layers", tone: "amber", label: "Average maturity", value: total ? `${averageMaturity.toFixed(1)} / 5` : "—", detail: `${averageMaturityState} · ${mappedControls} of 18 CIS Controls covered` },
    ];
    document.getElementById("productKpis").innerHTML = cards.map((c) => `<article class="kpi-card"><div class="kpi-icon tone-${c.tone}"><span data-icon="${c.icon}"></span></div><div class="kpi-copy"><span>${c.label}</span><strong>${c.value}</strong><small>${c.detail}</small></div></article>`).join("");
    hydrateIcons(document.getElementById("productKpis"));
    const capabilityFilter = document.getElementById("productCapabilityFilter");
    capabilityFilter.innerHTML = `<option value="all">All capability types</option>${productFieldOptions(source.capabilityTypes, state.productCapability)}`;
    capabilityFilter.value = state.productCapability;
    const statusFilter = document.getElementById("productStatusFilter");
    statusFilter.innerHTML = `<option value="all">All statuses</option>${source.serviceProductStatuses.map((status) => `<option value="${escapeHtml(status)}">${escapeHtml(status)}</option>`).join("")}`;
    statusFilter.value = state.productStatus;
    document.getElementById("productSearch").value = state.productSearch;
    const filtered = state.products.filter(productMatches);
    document.getElementById("productResultCount").textContent = `${filtered.length} of ${total} service product${total === 1 ? "" : "s"} shown`;
    document.getElementById("productList").innerHTML = filtered.length ? filtered.map((product) => {
      const capability = capabilityById(product.capabilityType);
      const effectiveMaturity = effectiveProductMaturity(product);
      const maturity = maturityByLevel(effectiveMaturity);
      const roadmap = isRoadmapStatus(product.status);
      const controls = (capability?.controlIds ?? []).map((id) => source.controls.find((c) => c.id === id)).filter(Boolean);
      const cafRefs = capability?.cafRefs ?? [];
      const visibleCaf = cafRefs.slice(0, 12);
      return `<article class="product-card" data-product-card="${product.id}"><div class="product-card-header"><div class="product-heading"><span class="product-heading-icon"><span data-icon="products"></span></span><div><h2>${escapeHtml(product.product || "Untitled service product")}</h2><p>${escapeHtml(capability?.name || "Select a capability type")} · Level ${maturity.level} ${escapeHtml(maturity.state)} · ${escapeHtml(product.responsibleTeam || "Team not assigned")}</p></div></div><div class="product-card-actions"><span class="product-status-pill ${productStatusClass(product.status)}">${escapeHtml(product.status)}</span><button class="delete-product" data-delete-product="${product.id}" aria-label="Delete ${escapeHtml(product.product || "service product")}"><span data-icon="trash"></span></button></div></div><div class="product-card-body"><div class="product-form-grid"><label class="field"><span>Product</span><input data-product-id="${product.id}" data-product-field="product" value="${escapeHtml(product.product)}" placeholder="Product or service name"></label><label class="field"><span>Capability type</span><select data-product-id="${product.id}" data-product-field="capabilityType">${productFieldOptions(source.capabilityTypes, product.capabilityType)}</select></label><label class="field"><span>Primary function</span><input data-product-id="${product.id}" data-product-field="primaryFunction" value="${escapeHtml(product.primaryFunction)}" placeholder="What the product primarily does"></label><label class="field"><span>Responsible Team</span><input data-product-id="${product.id}" data-product-field="responsibleTeam" value="${escapeHtml(product.responsibleTeam)}" placeholder="Owning or operating team"></label><label class="field field-wide"><span>Key protection</span><textarea rows="3" data-product-id="${product.id}" data-product-field="keyProtection" placeholder="The key protection or security outcome delivered">${escapeHtml(product.keyProtection)}</textarea></label><label class="field"><span>Status</span><select data-product-id="${product.id}" data-product-field="status">${productFieldOptions(source.serviceProductStatuses, product.status)}</select></label><label class="field"><span>Maturity level</span><select data-product-id="${product.id}" data-product-field="maturityLevel">${source.serviceProductMaturityLevels.map((item) => `<option value="${item.level}" ${item.level === String(product.maturityLevel || "1") ? "selected" : ""}>Level ${item.level} — ${escapeHtml(item.state)}</option>`).join("")}</select></label></div><aside class="mapping-panel"><div class="mapping-panel-head"><strong>Automatic framework mapping</strong><span>${controls.length} CIS · ${cafRefs.length} CAF</span></div><div class="product-maturity"><span class="maturity-level-badge">L${maturity.level}</span><div><strong>${escapeHtml(maturity.state)}</strong><p>${escapeHtml(maturity.description)}</p></div></div><div class="mapping-group"><span>CIS Controls</span><div class="mapping-tags">${controls.length ? controls.map((control) => `<span class="mapping-tag" title="${escapeHtml(control.title)}">C${control.id} · ${escapeHtml(control.title)}</span>`).join("") : `<span class="mapping-empty">Choose a capability type to map CIS Controls.</span>`}</div></div><div class="mapping-group"><span>NCSC CAF v4.0 references</span><div class="mapping-tags">${visibleCaf.length ? visibleCaf.map((ref) => `<span class="mapping-tag caf" title="${escapeHtml(ref.description)}">${escapeHtml(ref.id)} · ${escapeHtml(ref.title)}</span>`).join("") : `<span class="mapping-empty">No direct CAF mapping is present for the selected CIS Controls.</span>`}${cafRefs.length > visibleCaf.length ? `<span class="mapping-tag caf">+${cafRefs.length-visibleCaf.length} more</span>` : ""}</div></div></aside></div></article>`;
    }).join("") : `<div class="empty-state"><h3>${total ? "No service products match these filters" : "No service products recorded"}</h3><p>${total ? "Adjust the search or filters to see more results." : "Add a product to begin mapping the security capability portfolio."}</p>${total ? "" : `<button class="button primary" data-add-product><span data-icon="plus"></span>Add first service product</button>`}</div>`;
    filtered.forEach((product) => document.querySelector(`[data-product-card="${CSS.escape(product.id)}"] .product-form-grid`)?.insertAdjacentHTML("beforeend", productCommercialFields(product)));
    hydrateIcons(document.getElementById("productList"));
    renderSideNav();
  }

  function updateProduct(id, field, value, shouldRender = true) {
    const product = state.products.find((item) => item.id === id);
    if (!product) return;
    product[field] = value;
    if (isRoadmapStatus(product.status)) product.maturityLevel = "1";
    saveState();
    if (shouldRender) renderProducts();
  }

  function renderReportPreview() {
    const org = state.profile.organisation || "Your organisation";
    const data = maturity();
    const controls = allControlMetrics();
    const productMaturityAverage = state.products.length ? average(state.products.map(effectiveProductMaturity)).toFixed(1) : "—";
    const profileLine = [state.profile.owner && `Owner: ${state.profile.owner}`, state.profile.period && `Period: ${state.profile.period}`, state.profile.startDate && `Started: ${formatDisplayDate(state.profile.startDate)}`].filter(Boolean).join(" · ");
    const branding = state.profile.branding ? `<img class="report-branding" src="${state.profile.branding}" alt="Organisation branding">` : "";
    document.getElementById("reportPreview").innerHTML = `<div class="report-cover">${branding}<span class="report-logo">CIS ASSURANCE · ${escapeHtml(source.meta.version.toUpperCase())}</span><h2>CIS Controls Self-Assessment Report</h2><p>${escapeHtml(org)}</p><p>${escapeHtml(profileLine || new Date().toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric" }))}</p><p class="report-cover-explainer">${escapeHtml(cisControlsSummary)}</p></div><div class="report-body"><span class="panel-kicker">Executive summary</span><h2>Current security posture</h2><div class="report-score-row"><div class="report-score"><span>Overall maturity</span><strong>${percent(overallScore())}</strong></div><div class="report-score"><span>Maturity rating</span><strong>${data.rating.toFixed(1)} / 5</strong></div><div class="report-score"><span>Evidence coverage</span><strong>${percent(evidenceCoverage())}</strong></div></div><p class="report-context"><strong>About this self-assessment:</strong> ${escapeHtml(cisControlsSummary)} Results reflect the organisation's recorded responses and should be validated through appropriate assurance and evidence review.</p><span class="panel-kicker">Control implementation</span><h2>Performance by control</h2><div class="report-bars">${controls.map(m => `<div class="report-bar"><span>C${m.control.id}</span><div class="progress-track"><div class="progress-fill" style="width:${percent(m.implementation)}"></div></div><strong>${percent(m.implementation)}</strong></div>`).join("")}</div><div style="margin-top:26px"><span class="panel-kicker">Service portfolio</span><h2>${state.products.length} security service product${state.products.length === 1 ? "" : "s"}</h2><p style="color:var(--muted);font-size:.75rem">${state.products.filter((p) => p.status === "Fully implemented").length} fully implemented · ${state.products.filter((p) => p.status.startsWith("Part implemented")).length} onboarding or expanding · average maturity ${productMaturityAverage}${state.products.length ? " / 5" : ""}</p></div></div>`;
  }

  function formatDisplayDate(value) { const date = value ? new Date(`${value}T00:00:00`) : null; return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : value || ""; }
  function syncProfileInputs() {
    document.querySelectorAll("[data-profile-field]").forEach((input) => { if (input !== document.activeElement) input.value = state.profile[input.dataset.profileField] || ""; });
  }
  function renderBrandingControl() {
    [["brandingPreview","removeBranding"],["startBrandingPreview","removeStartBranding"]].forEach(([previewId,removeId]) => {
      const preview=document.getElementById(previewId), remove=document.getElementById(removeId); if(!preview||!remove)return;
      preview.innerHTML = state.profile.branding ? `<img src="${state.profile.branding}" alt="Uploaded organisation branding">` : `<span data-icon="image"></span><small>No branding uploaded</small>`;
      remove.hidden = !state.profile.branding; hydrateIcons(preview);
    });
  }
  function renderSectionBranding() {
    ["dashboard","assessment","evidence","products","report"].forEach((view) => {
      const intro=document.querySelector(`#view-${view} .page-intro`); if(!intro)return;
      intro.querySelector(".section-branding")?.remove(); intro.classList.toggle("has-branding",Boolean(state.profile.branding));
      if(state.profile.branding) intro.insertAdjacentHTML("beforeend",`<img class="section-branding" src="${state.profile.branding}" alt="Organisation branding">`);
    });
  }
  function clearBranding() { state.profile.branding=""; state.profile.brandingWidth=0; state.profile.brandingHeight=0; saveState(); renderBrandingControl(); renderSectionBranding(); renderReportPreview(); showToast("Report branding removed"); }
  async function setBranding(file) {
    if (!file?.type?.startsWith("image/")) { showToast("Choose a PNG, JPEG or WebP image"); return; }
    if (file.size > 10 * 1024 * 1024) { showToast("Branding image must be smaller than 10 MB"); return; }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = url; });
      const scale = Math.min(1, 600 / img.naturalWidth, 220 / img.naturalHeight);
      const width = Math.max(1, Math.round(img.naturalWidth * scale)), height = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
      const context = canvas.getContext("2d"); context.fillStyle = "#ffffff"; context.fillRect(0, 0, width, height); context.drawImage(img, 0, 0, width, height);
      state.profile.branding = canvas.toDataURL("image/jpeg", .9); state.profile.brandingWidth = width; state.profile.brandingHeight = height;
      saveState(); renderBrandingControl(); renderSectionBranding(); renderReportPreview(); showToast("Organisation branding added");
    } catch { showToast("The branding image could not be processed"); }
    finally { URL.revokeObjectURL(url); }
  }

  function updateResponse(id, dimension, value) {
    state.responses[id] = { ...response(id), [dimension]: value };
    saveState();
    renderSideNav();
    renderControlSummary();
  }

  function downloadJson() {
    const exportData = { metadata: { title: source.meta.title, version: source.meta.version, cafVersion: source.meta.cafVersion, exportedAt: new Date().toISOString(), source: source.meta.sourceWorkbook }, assessment: source.controls.map(c => ({ id: c.id, title: c.title, description: c.description, safeguards: c.safeguards.map(s => ({ ...s, response: response(s.id) })) })), serviceProducts: state.products.map((product) => ({ ...product, maturityLevel: String(effectiveProductMaturity(product)), maturity: maturityByLevel(effectiveProductMaturity(product)), automaticMapping: capabilityById(product.capabilityType) })) };
    downloadBlob(new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" }), `CIS-Assessment-${isoDate()}.json`);
    showToast("Assessment data exported");
  }

  function cafReferenceText(safeguard) { return (safeguard.cafMappings || []).map((mapping) => `${mapping.id} · ${mapping.title}`).join("\n"); }

  async function exportExcel() {
    if (!window.CISExcelIO) { showToast("Excel support could not be loaded"); return; }
    const assessmentHeaders = ["Safeguard ID", "Control ID", "Control Title", "Safeguard Title", "Asset Class", "Security Function", "Implementation Groups", "Policy", "Implementation", "Automation", "Reporting", "Evidence", "KPI", "NCSC CAF v4.0 References"];
    const assessmentRows = [assessmentHeaders, ...allSafeguards().map((safeguard) => {
      const current = response(safeguard.id);
      return [safeguard.id, safeguard.controlId, safeguard.controlTitle, safeguard.title, safeguard.assetClass, safeguard.nist, `IG${safeguard.groups.join(", IG")}`, current.policy, current.implementation, current.automation, current.reporting, current.evidence, current.kpi, cafReferenceText(safeguard)];
    })];
    const productHeaders = ["Product ID", "Product", "Capability Type", "Primary Function", "Key Protection", "Status", "Maturity Level", "Maturity State", "Maturity Description", "Responsible Team", "Contract End Date", "Supplier", "Reseller", "Internal Resource", "Mapped CIS Controls", "Mapped NCSC CAF v4.0 References"];
    const productRows = [productHeaders, ...state.products.map((product) => {
      const capability = capabilityById(product.capabilityType);
      const maturity = maturityByLevel(effectiveProductMaturity(product));
      const controls = (capability?.controlIds || []).map((id) => `C${id} · ${source.controls.find((control) => control.id === id)?.title || ""}`).join("\n");
      const caf = (capability?.cafRefs || []).map((ref) => `${ref.id} · ${ref.title}`).join("\n");
      return [product.id, product.product, capability?.name || "", product.primaryFunction, product.keyProtection, product.status, maturity.level, maturity.state, maturity.description, product.responsibleTeam, product.contractEndDate || "", product.supplier || "", product.reseller || "", product.internalResource || "", controls, caf];
    })];
    const maxListRows = Math.max(source.options.policy.length, source.options.implementation.length, source.options.automation.length, source.options.reporting.length, source.capabilityTypes.length, source.serviceProductStatuses.length, source.serviceProductMaturityLevels.length, internalResourceOptions.length);
    const listRows = [["Policy", "Implementation", "Automation", "Reporting", "Capability Types", "Service Product Status", "Maturity Level", "Internal Resource"]];
    for (let index = 0; index < maxListRows; index += 1) listRows.push([source.options.policy[index] || "", source.options.implementation[index] || "", source.options.automation[index] || "", source.options.reporting[index] || "", source.capabilityTypes[index]?.name || "", source.serviceProductStatuses[index] || "", source.serviceProductMaturityLevels[index]?.level || "", internalResourceOptions[index] || ""]);
    const instructions = [
      ["CIS Assurance Excel Round Trip", ""],
      ["CIS version", `${source.meta.version} (${source.meta.release})`],
      ["CAF version", source.meta.cafVersion],
      ["Exported", new Date().toLocaleString("en-GB")],
      ["How to update", "Edit the coloured input columns on Assessment Responses and Service Products, save as .xlsx, then choose Import Excel in the application."],
      ["Important", "Do not change Safeguard IDs. Invalid dropdown values are ignored during import. Mapped CIS and CAF columns are reference-only and are regenerated from the selected capability type."],
    ];
    try {
      const workbook = await window.CISExcelIO.createWorkbookBlob({ title: `CIS Controls Assessment ${source.meta.version}`, sheets: [
        { name: "Instructions", rows: instructions, widths: [24, 100], readonlyColumns: [0, 1] },
        { name: "Assessment Responses", rows: assessmentRows, widths: [14, 10, 36, 42, 18, 18, 18, 28, 34, 31, 31, 55, 32, 55], readonlyColumns: [0,1,2,3,4,5,6,13], validations: [
          { range: "H2:H154", formula: "Lists!$A$2:$A$7" }, { range: "I2:I154", formula: "Lists!$B$2:$B$7" },
          { range: "J2:J154", formula: "Lists!$C$2:$C$7" }, { range: "K2:K154", formula: "Lists!$D$2:$D$7" },
        ] },
        { name: "Service Products", rows: productRows, widths: [26, 28, 38, 38, 55, 48, 15, 28, 58, 28, 20, 28, 28, 18, 55, 55], readonlyColumns: [0,7,8,14,15], validations: [
          { range: "C2:C1001", formula: `Lists!$E$2:$E$${source.capabilityTypes.length + 1}` }, { range: "F2:F1001", formula: `Lists!$F$2:$F$${source.serviceProductStatuses.length + 1}` }, { range: "G2:G1001", formula: `Lists!$G$2:$G$${source.serviceProductMaturityLevels.length + 1}` }, { range: "N2:N1001", formula: `Lists!$H$2:$H$${internalResourceOptions.length + 1}` },
        ] },
        { name: "Lists", rows: listRows, widths: [30,35,33,33,42,52,18,22], readonlyColumns: [0,1,2,3,4,5,6,7], hidden: true },
      ] });
      downloadBlob(workbook, `CIS-Assurance-${source.meta.version}-${isoDate()}.xlsx`);
      showToast("Excel workbook exported");
    } catch (error) { console.error(error); showToast("The Excel workbook could not be generated"); }
  }

  function rowsAsObjects(rows) {
    if (!Array.isArray(rows) || !rows.length) return [];
    const headers = rows[0].map((header) => String(header || "").trim());
    return rows.slice(1).map((row) => Object.fromEntries(headers.map((header, index) => [header, String(row[index] ?? "").trim()])));
  }

  async function importExcelFile(file) {
    if (!window.CISExcelIO) { showToast("Excel support could not be loaded"); return; }
    try {
      const sheets = await window.CISExcelIO.readWorkbook(file);
      const assessmentRows = rowsAsObjects(sheets["Assessment Responses"]);
      if (!assessmentRows.length) throw new Error("The workbook does not contain an Assessment Responses sheet with data.");
      const safeguardMap = new Map(allSafeguards().map((safeguard) => [safeguard.id, safeguard]));
      const nextResponses = structuredClone(state.responses);
      const warnings = [];
      let importedResponses = 0;
      const fields = { Policy: "policy", Implementation: "implementation", Automation: "automation", Reporting: "reporting" };
      for (const row of assessmentRows) {
        const id = row["Safeguard ID"];
        if (!id) continue;
        if (!safeguardMap.has(id)) { warnings.push(`Unknown safeguard ${id}`); continue; }
        const current = { ...response(id) };
        for (const [header, field] of Object.entries(fields)) {
          const value = row[header];
          if (source.options[field].includes(value)) current[field] = value;
          else if (value) warnings.push(`${id}: invalid ${header}`);
        }
        current.evidence = row.Evidence ?? current.evidence;
        current.kpi = row.KPI ?? current.kpi;
        nextResponses[id] = current;
        importedResponses += 1;
      }
      const hasProductSheet = Array.isArray(sheets["Service Products"]);
      const productRows = rowsAsObjects(sheets["Service Products"] || []);
      const importedProducts = hasProductSheet ? [] : structuredClone(state.products);
      for (const row of productRows) {
        if (!Object.values(row).some(Boolean)) continue;
        const capability = source.capabilityTypes.find((item) => item.name === row["Capability Type"] || item.id === row["Capability Type"]);
        if (!capability) { warnings.push(`${row.Product || "Product row"}: invalid capability type`); continue; }
        const status = source.serviceProductStatuses.includes(row.Status) ? row.Status : source.serviceProductStatuses[0];
        if (row.Status && row.Status !== status) warnings.push(`${row.Product || "Product row"}: invalid status`);
        const rawMaturity = String(row["Maturity Level"] || "").trim();
        const maturityMatch = rawMaturity.match(/^(?:Level\s*)?([1-5])$/i)?.[1];
        const requestedMaturity = maturityMatch || "1";
        const maturity = maturityByLevel(requestedMaturity);
        if (rawMaturity && !maturityMatch) warnings.push(`${row.Product || "Product row"}: invalid maturity level`);
        const effectiveImportedMaturity = isRoadmapStatus(status) ? "1" : maturity.level;
        if (isRoadmapStatus(status) && maturity.level !== "1") warnings.push(`${row.Product || "Product row"}: roadmap maturity reset to Level 1`);
        const internalResource = internalResourceOptions.includes(row["Internal Resource"]) ? row["Internal Resource"] : "";
        if (row["Internal Resource"] && !internalResource) warnings.push(`${row.Product || "Product row"}: invalid internal resource`);
        importedProducts.push({ id: row["Product ID"] || `product-${Date.now()}-${Math.random().toString(36).slice(2,8)}`, product: row.Product || "", capabilityType: capability.id, primaryFunction: row["Primary Function"] || "", keyProtection: row["Key Protection"] || "", status, maturityLevel: effectiveImportedMaturity, responsibleTeam: row["Responsible Team"] || "", contractEndDate: row["Contract End Date"] || "", supplier: row.Supplier || "", reseller: row.Reseller || "", internalResource });
      }
      state.responses = nextResponses;
      state.products = importedProducts;
      saveState();
      navigate(state.view);
      showToast(`Imported ${importedResponses} safeguards and ${importedProducts.length} service products${warnings.length ? ` · ${warnings.length} values ignored` : ""}`);
    } catch (error) { console.error(error); showToast(error.message || "The Excel workbook could not be imported"); }
  }

  function downloadBlob(blob, filename) { const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1200); }
  function isoDate() { return new Date().toISOString().slice(0, 10); }

  class PdfDocument {
    constructor() { this.pages = []; this.page = null; this.images = []; this.margin = 48; this.cursor = 790; this.newPage(); }
    newPage() { this.page = []; this.pages.push(this.page); this.cursor = 790; return this.page; }
    clean(text) { return String(text ?? "").normalize("NFKD").replace(/[^\x20-\x7E]/g, c => ({ "–":"-", "—":"-", "’":"'", "“":"\"", "”":"\"", "•":"-" }[c] || " ")).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)"); }
    color(hex) { const h = hex.replace("#", ""); return [0,2,4].map(i => parseInt(h.slice(i,i+2),16)/255).map(v => v.toFixed(3)).join(" "); }
    text(text, x, y, size = 10, bold = false, color = "#152834") { this.page.push(`BT /F${bold ? 2 : 1} ${size} Tf ${this.color(color)} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${this.clean(text)}) Tj ET`); }
    rect(x,y,w,h,fill) { this.page.push(`${this.color(fill)} rg ${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`); }
    line(x1,y1,x2,y2,color="#dce5e9",width=.7) { this.page.push(`${this.color(color)} RG ${width} w ${x1} ${y1} m ${x2} ${y2} l S`); }
    imageJpeg(dataUrl,x,y,w,h,pixelWidth,pixelHeight) { const base64=String(dataUrl||"").split(",")[1]; if(!base64)return; const binary=atob(base64); const name=`Im${this.images.length+1}`; this.images.push({name,binary,width:pixelWidth,height:pixelHeight}); this.page.push(`q ${w.toFixed(1)} 0 0 ${h.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} cm /${name} Do Q`); }
    wrap(text, maxChars) { const words = String(text ?? "").split(/\s+/); const lines=[]; let line=""; for (const word of words) { if ((line+" "+word).trim().length > maxChars && line) { lines.push(line); line=word; } else line=(line+" "+word).trim(); } if(line) lines.push(line); return lines; }
    paragraph(text, x, size=9, maxChars=90, color="#607481", leading=13) { const lines=this.wrap(text,maxChars); this.ensure(lines.length*leading+4); for(const line of lines){ this.text(line,x,this.cursor,size,false,color); this.cursor-=leading; } this.cursor-=4; }
    heading(text, size=16) { this.ensure(size+22); this.text(text,this.margin,this.cursor,size,true,"#152834"); this.cursor-=size+13; }
    kicker(text) { this.ensure(18); this.text(String(text).toUpperCase(),this.margin,this.cursor,7,true,"#008873"); this.cursor-=16; }
    ensure(height) { if(this.cursor-height < 44) this.newPage(); }
    toBlob() {
      const objects = [];
      objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
      const kids=[];
      objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
      objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
      let n=5; const imageRefs=[];
      this.images.forEach(image => { const objectNum=n++; imageRefs.push(`/${image.name} ${objectNum} 0 R`); objects[objectNum]=`<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.binary.length} >>\nstream\n${image.binary}\nendstream`; });
      this.pages.forEach(commands => { const pageNum=n++, contentNum=n++; kids.push(`${pageNum} 0 R`); const stream=commands.join("\n"); objects[pageNum]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${imageRefs.length ? ` /XObject << ${imageRefs.join(" ")} >>` : ""} >> /Contents ${contentNum} 0 R >>`; objects[contentNum]=`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`; });
      objects[2] = `<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${kids.length} >>`;
      let pdf="%PDF-1.4\n%1234\n", offsets=[0];
      for(let i=1;i<objects.length;i++){ offsets[i]=pdf.length; pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`; }
      const xref=pdf.length;
      pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
      for(let i=1;i<objects.length;i++) pdf += `${String(offsets[i]).padStart(10,"0")} 00000 n \n`;
      pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
      return new Blob([Uint8Array.from(pdf, character => character.charCodeAt(0) & 255)], { type:"application/pdf" });
    }
  }

  function buildPdf() {
    const pdf = new PdfDocument();
    const org = state.profile.organisation.trim() || "Organisation";
    const owner = state.profile.owner.trim() || "Assessment owner not recorded";
    const period = state.profile.period.trim() || new Date().toLocaleDateString("en-GB", { month:"long", year:"numeric" });
    const commentary = document.getElementById("reportCommentary")?.value.trim();
    const includeAppendix = document.getElementById("includeAppendix")?.checked ?? true;
    const mat = maturity(), controls = allControlMetrics(), groups = groupScores(), gaps = priorityGaps(12);

    pdf.rect(0,0,595,842,"#0c2835");
    pdf.rect(0,0,14,842,"#00a88f");
    if(state.profile.branding){ const sourceWidth=Number(state.profile.brandingWidth)||600, sourceHeight=Number(state.profile.brandingHeight)||200, ratio=sourceWidth/sourceHeight; let logoWidth=115, logoHeight=logoWidth/ratio; if(logoHeight>58){logoHeight=58;logoWidth=logoHeight*ratio;} pdf.rect(547-logoWidth-7,735-7,logoWidth+14,logoHeight+14,"#ffffff"); pdf.imageJpeg(state.profile.branding,547-logoWidth,735,logoWidth,logoHeight,sourceWidth,sourceHeight); }
    pdf.text(`CIS ASSURANCE  /  CONTROLS ${source.meta.version.toUpperCase()}`,48,768,9,true,"#72ddcf");
    pdf.text("CIS Controls",48,650,31,true,"#ffffff");
    pdf.text("Self-Assessment Report",48,611,28,true,"#ffffff");
    pdf.text(org,48,548,14,false,"#c2d6dc");
    pdf.text(`Reporting period: ${period}`,48,519,10,false,"#8eabb5");
    pdf.text(`Assessment owner: ${owner}`,48,501,10,false,"#8eabb5");
    if(state.profile.startDate) pdf.text(`Assessment started: ${formatDisplayDate(state.profile.startDate)}`,48,483,10,false,"#8eabb5");
    pdf.text("ABOUT THE CIS CONTROLS",48,430,8,true,"#72ddcf");
    pdf.wrap(cisControlsSummary,78).slice(0,4).forEach((line,index)=>pdf.text(line,48,410-index*13,8.5,false,"#b6cdd4"));
    pdf.rect(48,100,499,1,"#33515d");
    pdf.text(`Generated ${new Date().toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric" })}`,48,75,9,false,"#8eabb5");

    pdf.newPage();
    pdf.kicker("Executive summary"); pdf.heading("Security posture at a glance",20);
    const cards=[ ["Overall maturity",percent(overallScore())],["Maturity rating",`${mat.rating.toFixed(1)} / 5`],["Evidence coverage",percent(evidenceCoverage())] ];
    cards.forEach((c,i)=>{ const x=48+i*166; pdf.rect(x,682,151,70,"#f4f7f8"); pdf.text(c[0],x+12,731,8,false,"#607481"); pdf.text(c[1],x+12,699,20,true,"#152834"); });
    pdf.cursor=650;
    pdf.kicker("About this self-assessment"); pdf.paragraph(`${cisControlsSummary} Results reflect the organisation's recorded responses and should be validated through appropriate assurance and evidence review.`,48,8.5,94,"#405863",13);
    if(commentary){ pdf.kicker("Executive commentary"); pdf.paragraph(commentary,48,9,92,"#405863",14); }
    pdf.kicker("Implementation group coverage");
    groups.forEach((v,i)=>{ pdf.ensure(31); pdf.text(`IG${i+1}`,48,pdf.cursor,9,true,"#152834"); pdf.rect(82,pdf.cursor-2,390,10,"#eaf0f2"); pdf.rect(82,pdf.cursor-2,390*v,10,"#00a88f"); pdf.text(percent(v),486,pdf.cursor,9,true,"#152834"); pdf.cursor-=29; });
    pdf.cursor-=10; pdf.kicker("Five-level maturity model");
    mat.levels.forEach((l,i)=>{ pdf.ensure(36); pdf.rect(48,pdf.cursor-3,23,23,"#e4f7f3"); pdf.text(String(i+1),56,pdf.cursor+4,8,true,"#008873"); pdf.text(l.name,82,pdf.cursor+6,9,true,"#152834"); pdf.text(l.detail,82,pdf.cursor-7,7,false,"#607481"); pdf.rect(342,pdf.cursor,135,7,"#eaf0f2"); pdf.rect(342,pdf.cursor,135*l.value,7,"#2b6de5"); pdf.text(percent(l.value),489,pdf.cursor,8,true,"#152834"); pdf.cursor-=34; });

    pdf.newPage(); pdf.kicker("Control performance"); pdf.heading("Implementation by CIS Control",19);
    pdf.paragraph("Implementation scores below are calculated from the safeguard responses in the assessment workbook. Scores below 50% are highlighted as priorities.",48,8.5,95);
    controls.forEach(m=>{ pdf.ensure(28); const y=pdf.cursor; pdf.text(`C${m.control.id}`,48,y,8,true,"#152834"); pdf.text(m.control.title.slice(0,48),77,y,7.5,false,"#405863"); pdf.rect(355,y-1,145,8,"#eaf0f2"); pdf.rect(355,y-1,145*m.implementation,8,m.implementation<.5?"#dc5a63":m.implementation<.75?"#e99a22":"#00a88f"); pdf.text(percent(m.implementation),510,y,8,true,"#152834"); pdf.cursor-=27; });

    pdf.newPage(); pdf.kicker("Improvement plan"); pdf.heading("Priority implementation gaps",19);
    pdf.paragraph("Safeguards with less than partial implementation are ranked first. Evidence should be validated before remediation plans are agreed.",48,8.5,95);
    gaps.forEach((s,i)=>{ pdf.ensure(62); const r=response(s.id); pdf.rect(48,pdf.cursor-7,32,22,"#ffeaec"); pdf.text(s.id,55,pdf.cursor,8,true,"#dc5a63"); pdf.text(`${i+1}. ${s.controlTitle}`,92,pdf.cursor+4,9,true,"#152834"); pdf.text(`Implementation: ${r.implementation}  |  Policy: ${r.policy}`,92,pdf.cursor-10,7.5,false,"#607481"); const detail=pdf.wrap(s.detail,82).slice(0,2); detail.forEach((line,j)=>pdf.text(line,92,pdf.cursor-24-j*11,7.2,false,"#405863")); pdf.cursor-=62; pdf.line(48,pdf.cursor+7,547,pdf.cursor+7); });

    if(state.products.length){
      pdf.newPage(); pdf.kicker("Security capability portfolio"); pdf.heading("Service Products",19);
      pdf.paragraph("Products and services are automatically aligned to CIS Controls v8.1.2 and NCSC CAF v4.0 through their selected capability type.",48,8.5,95);
      state.products.forEach((product) => {
        const capability=capabilityById(product.capabilityType), maturity=maturityByLevel(effectiveProductMaturity(product));
        const controls=(capability?.controlIds??[]).map((id)=>`C${id}`).join(", "), caf=(capability?.cafRefs??[]).map((ref)=>ref.id).join(", ");
        const protection=pdf.wrap(product.keyProtection||"No key protection recorded",88).slice(0,2);
        const commercial=[product.supplier&&`Supplier: ${product.supplier}`,product.reseller&&`Reseller: ${product.reseller}`,product.contractEndDate&&`Contract end: ${formatDisplayDate(product.contractEndDate)}`,product.internalResource&&`Internal resource: ${product.internalResource}`].filter(Boolean);
        pdf.ensure(119+protection.length*10+commercial.length*10);
        pdf.text(product.product||"Untitled service product",48,pdf.cursor,10,true,"#152834"); pdf.text(product.status,390,pdf.cursor,7.5,true,"#008873"); pdf.cursor-=15;
        pdf.text(`Capability: ${capability?.name||"Not selected"}`,48,pdf.cursor,7.5,false,"#405863"); pdf.cursor-=11;
        pdf.text(`Maturity: Level ${maturity.level} - ${maturity.state}`,48,pdf.cursor,7.5,true,"#008873"); pdf.cursor-=11;
        pdf.text(`Primary function: ${product.primaryFunction||"Not recorded"}`,48,pdf.cursor,7.5,false,"#607481"); pdf.cursor-=11;
        pdf.text(`Responsible team: ${product.responsibleTeam||"Not assigned"}`,48,pdf.cursor,7.5,false,"#607481"); pdf.cursor-=11;
        commercial.forEach((line)=>{pdf.text(line,48,pdf.cursor,7.2,false,"#607481");pdf.cursor-=10;}); pdf.cursor-=2;
        protection.forEach((line)=>{pdf.text(line,48,pdf.cursor,7.2,false,"#405863");pdf.cursor-=10;});
        pdf.text(`CIS: ${controls||"No mapping"}`,48,pdf.cursor,7,true,"#2b6de5"); pdf.cursor-=10;
        pdf.text(`CAF: ${caf.slice(0,105)||"No direct mapping"}${caf.length>105?"...":""}`,48,pdf.cursor,7,true,"#008873"); pdf.cursor-=18; pdf.line(48,pdf.cursor+7,547,pdf.cursor+7);
      });
    }

    if(includeAppendix){
      pdf.newPage(); pdf.kicker("Assessment appendix"); pdf.heading("Detailed safeguard responses",19);
      pdf.paragraph("The appendix records the response and evidence state for all 153 CIS safeguards at the time the report was generated.",48,8.5,95);
      allSafeguards().forEach(s=>{ const r=response(s.id); const evidence=String(r.evidence||"No evidence recorded"); const detailLines=pdf.wrap(s.detail,88).slice(0,2); const evidenceLines=pdf.wrap(evidence,88).slice(0,2); const cafRefs=(s.cafMappings||[]).map((mapping)=>`${mapping.id} ${mapping.title}`).join(", "); const height=96+(detailLines.length+evidenceLines.length)*10; pdf.ensure(height); pdf.text(`${s.id}  ${s.title||s.controlTitle}`,48,pdf.cursor,9,true,"#152834"); pdf.cursor-=15; detailLines.forEach(line=>{pdf.text(line,48,pdf.cursor,7.2,false,"#405863");pdf.cursor-=10;}); pdf.cursor-=3; pdf.text(`Policy: ${r.policy}`,48,pdf.cursor,7,false,"#607481"); pdf.cursor-=10; pdf.text(`Implementation: ${r.implementation}`,48,pdf.cursor,7,false,"#607481"); pdf.cursor-=10; pdf.text(`Automation: ${r.automation}  |  Reporting: ${r.reporting}`,48,pdf.cursor,7,false,"#607481"); pdf.cursor-=12; pdf.text(`NCSC CAF v4.0: ${cafRefs||"No direct mapping"}`.slice(0,112),48,pdf.cursor,7,true,"#008873"); pdf.cursor-=13; pdf.text("Evidence:",48,pdf.cursor,7,true,"#008873"); pdf.cursor-=10; evidenceLines.forEach(line=>{pdf.text(line,48,pdf.cursor,7,false,"#607481");pdf.cursor-=10;}); pdf.cursor-=12; pdf.line(48,pdf.cursor+7,547,pdf.cursor+7); });
    }

    pdf.pages.forEach((page,index)=>{ if(index===0)return; const old=pdf.page; pdf.page=page; pdf.text(`CIS Controls Assessment  |  ${org}`,48,24,7,false,"#8fa1ab"); pdf.text(`${index+1}`,532,24,7,true,"#607481"); pdf.page=old; });
    return pdf.toBlob();
  }

  function downloadPdf() {
    try { downloadBlob(buildPdf(), `CIS-Controls-Assessment-${isoDate()}.pdf`); showToast("PDF assessment report generated"); }
    catch (error) { console.error(error); showToast("The PDF could not be generated"); }
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => navigate(button.dataset.view)));
    document.addEventListener("click", event => {
      const go = event.target.closest("[data-go]"); if (go) navigate(go.dataset.go);
      const control = event.target.closest("[data-control]"); if (control) { state.control = control.dataset.control; navigate("assessment"); }
      const chartControl = event.target.closest("[data-chart-control]"); if (chartControl) { state.control = chartControl.dataset.chartControl; navigate("assessment"); }
      const priority = event.target.closest("[data-open-safeguard]"); if (priority) { const s=allSafeguards().find(x=>x.id===priority.dataset.openSafeguard); state.control=String(s.controlId); state.search=s.id; navigate("assessment"); setTimeout(()=>document.getElementById(`safeguard-${s.id.replace(".","-")}`)?.scrollIntoView({behavior:"smooth",block:"center"}),100); }
      const expand = event.target.closest("[data-expand]"); if (expand) expand.closest(".safeguard-card").classList.toggle("expanded");
      const addProduct = event.target.closest("[data-add-product]"); if (addProduct) { state.products.unshift(createProduct()); saveState(); renderProducts(); }
      const deleteProduct = event.target.closest("[data-delete-product]"); if (deleteProduct && window.confirm("Remove this service product from the register?")) { state.products = state.products.filter((product) => product.id !== deleteProduct.dataset.deleteProduct); saveState(); renderProducts(); showToast("Service product removed"); }
      if (event.target.matches("[data-close-modal]")) document.getElementById("resetModal").hidden = true;
    });
    document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    document.getElementById("themeToggleTop").addEventListener("click", toggleTheme);
    document.getElementById("controlFilter").addEventListener("change", e => { state.control=e.target.value; renderAssessment(); });
    document.getElementById("igFilter").addEventListener("change", e => { state.ig=e.target.value; renderSafeguards(); });
    document.getElementById("focusFilter").addEventListener("change", e => { state.focus=e.target.value; renderSafeguards(); });
    document.getElementById("assessmentSearch").addEventListener("input", e => { state.search=e.target.value; renderSafeguards(); });
    document.getElementById("evidenceSearch").addEventListener("input", e => { state.evidenceSearch=e.target.value; renderEvidence(); });
    document.getElementById("addProduct").addEventListener("click", () => { state.products.unshift(createProduct()); saveState(); renderProducts(); });
    document.getElementById("productSearch").addEventListener("input", (e) => { state.productSearch = e.target.value; renderProducts(); });
    document.getElementById("productCapabilityFilter").addEventListener("change", (e) => { state.productCapability = e.target.value; renderProducts(); });
    document.getElementById("productStatusFilter").addEventListener("change", (e) => { state.productStatus = e.target.value; renderProducts(); });
    document.getElementById("productList").addEventListener("input", (e) => { const el=e.target.closest("input[data-product-id],textarea[data-product-id]"); if(!el)return; updateProduct(el.dataset.productId,el.dataset.productField,el.value,false); });
    document.getElementById("productList").addEventListener("change", (e) => { const el=e.target.closest("[data-product-id]"); if(!el)return; updateProduct(el.dataset.productId,el.dataset.productField,el.value,true); });
    document.getElementById("safeguardList").addEventListener("change", e => { const el=e.target.closest("[data-response-id]"); if(!el)return; updateResponse(el.dataset.responseId,el.dataset.dimension,el.value); });
    document.getElementById("safeguardList").addEventListener("input", e => { const el=e.target.closest("textarea[data-response-id],input[data-response-id]"); if(!el)return; updateResponse(el.dataset.responseId,el.dataset.dimension,el.value); });
    document.querySelectorAll("[data-profile-field]").forEach((input) => input.addEventListener("input", () => { state.profile[input.dataset.profileField] = input.value; syncProfileInputs(); saveState(); if (state.view === "report") renderReportPreview(); }));
    document.getElementById("reportCommentary").addEventListener("input",renderReportPreview);
    document.getElementById("startAssessment").addEventListener("click", () => { document.getElementById("startProfile").hidden = false; syncProfileInputs(); document.getElementById("startOrg").focus(); document.getElementById("startProfile").scrollIntoView({ behavior: "smooth", block: "center" }); });
    ["brandingUpload","startBrandingUpload"].forEach((id) => document.getElementById(id).addEventListener("change", async (event) => { const file=event.target.files?.[0]; if(file) await setBranding(file); event.target.value=""; }));
    ["removeBranding","removeStartBranding"].forEach((id) => document.getElementById(id).addEventListener("click", clearBranding));
    document.getElementById("exportJson").addEventListener("click",downloadJson);
    document.getElementById("exportExcel").addEventListener("click",exportExcel);
    document.getElementById("importExcelInput").addEventListener("change", async (event) => { const file=event.target.files?.[0]; if(file) await importExcelFile(file); event.target.value=""; });
    document.getElementById("downloadPdf").addEventListener("click",downloadPdf);
    document.getElementById("downloadPdfLarge").addEventListener("click",downloadPdf);
    document.getElementById("printReport").addEventListener("click",()=>{navigate("dashboard");setTimeout(()=>window.print(),150);});
    document.getElementById("confirmReset").addEventListener("click",()=>{state.responses=structuredClone(initialResponses);saveState();document.getElementById("resetModal").hidden=true;renderDashboard();showToast("Assessment responses cleared");});
  }

  function init() {
    const settings=safeParse(localStorage.getItem(settingsKey));
    hydrateIcons(); applyTheme(settings?.theme === "dark" ? "dark" : "light", false); syncProfileInputs(); renderBrandingControl(); renderSectionBranding(); renderSideNav(); renderDashboard(); bindEvents();
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
