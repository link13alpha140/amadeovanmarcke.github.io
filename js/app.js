/* ============================================================================
 * PORTFOLIO BTS SIO SLAM — MOTEUR D'INTERFACE (Vanilla JS ES6)
 * ============================================================================ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const TABS = ["dashboard", "projets", "competences", "parcours", "veille", "contact"];

  let currentTab = "dashboard";
  let projectFilter = "TOUS";
  let projectSearch = "";
  let veilleFilter = "TOUS";

  const viewRoot = document.getElementById("view-root");
  const modal = document.getElementById("project-modal");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const ICONS = {
    code: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    check: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    terminal: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    briefcase: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
    globe: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    git: `<svg class="kpi-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
    external: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---- Vue 1 : VUE D'ENSEMBLE ---- */
  function renderDashboard() {
    const kpiHtml = DATA.kpis
      .map(
        (k) => `
      <button class="kpi-card" data-accent="${esc(k.accent)}" data-goto="${esc(k.targetTab)}">
        ${ICONS[k.icon] || ICONS.code}
        <div class="kpi-body">
          <div class="kpi-value">${esc(k.value)}</div>
          <div class="kpi-label">${esc(k.label)}</div>
        </div>
      </button>`
      )
      .join("");

    const summaryRows = DATA.serviceSummary
      .map(
        (r) => `
      <div class="kv-row">
        <span class="kv-label">${esc(r.label)}</span>
        <span class="kv-val ${r.tone === "emerald" ? "emerald" : ""}">${esc(r.value)}</span>
      </div>`
      )
      .join("");

    const domainRows = DATA.domainCoverage
      .map(
        (m) => `
      <div class="meter-item" title="${esc(m.detail)}">
        <div class="meter-top">
          <span class="pill pill-${esc(m.tone)}">${esc(m.tag)}</span>
          <span class="meter-val">${esc(m.metric)}</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill ${esc(m.tone)}" style="width:${m.barWidth}%"></div>
        </div>
        <div class="meter-sub">${esc(m.detail)}</div>
      </div>`
      )
      .join("");

    const examRows = DATA.examReadiness.rows
      .map(
        (r) => `
      <div class="kv-row">
        <span class="kv-label">${esc(r.label)}</span>
        <span class="kv-val ${r.tone === "emerald" ? "emerald" : ""}">${esc(r.value)}</span>
      </div>`
      )
      .join("");

    const feedRows = DATA.projects
      .map(
        (p) => `
      <button class="feed-row" data-project-id="${esc(p.id)}">
        <span class="feed-id">${esc(p.id)}</span>
        <span class="feed-content">
          <span class="feed-title">${esc(p.title)}</span>
          <span class="feed-sep">—</span>
          <span class="feed-desc">${esc(p.shortDesc)}</span>
        </span>
        <span class="pill pill-${esc(p.badgeTone)}">${esc(p.badgeText)}</span>
        <span class="feed-date">${esc(p.date)}</span>
      </button>`
      )
      .join("");

    const techBars = DATA.techUsageBars
      .map(
        (t) => `
      <div class="meter-item">
        <div class="meter-top">
          <span class="meter-name">${esc(t.name)}</span>
          <span class="meter-val emerald">${esc(t.count)}</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill emerald" style="width:${t.pct}%"></div>
        </div>
      </div>`
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <section class="kpi-grid" aria-label="Indicateurs clés">${kpiHtml}</section>

        <section class="bento-3">
          <div class="panel">
            <div class="panel-header">
              <div class="panel-title">ENVIRONNEMENT &amp; PROFIL</div>
              <button class="panel-action" data-goto="contact">Voir CV →</button>
            </div>
            <div class="kv-list">${summaryRows}</div>
            <div class="panel-footnote">
              Parcours passé par un Bac Pro SN RISC et 18 mois de service à Paris-Balard (Gendarmerie de l'Air) avant la spécialisation en développement SLAM.
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <div class="panel-title">DOMAINES PRATIQUÉS</div>
              <button class="panel-action" data-goto="competences">Stack complète →</button>
            </div>
            <div class="meter-list">${domainRows}</div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <div class="panel-title">SUIVI ÉPREUVES E5 / E6</div>
              <button class="panel-action" data-goto="competences">Matrice E5 →</button>
            </div>
            <div class="kv-list">${examRows}</div>
            <div class="panel-footnote">${esc(DATA.examReadiness.note)}</div>
          </div>
        </section>

        <section class="bento-2-asym">
          <div class="panel">
            <div class="panel-header">
              <div class="panel-title">RÉALISATIONS &amp; DÉPÔTS</div>
              <button class="panel-action" data-goto="projets">Tous les projets (${DATA.projects.length}) →</button>
            </div>
            <div class="feed-list">${feedRows}</div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <div class="panel-title">TECHNOLOGIES UTILISÉES</div>
            </div>
            <div class="meter-list">${techBars}</div>
            <div class="panel-footnote amber">
              Comptage réel sur les ${DATA.projects.length} projets présentés. Cliquez sur une ligne à gauche pour ouvrir la fiche et voir un extrait de code.
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ---- Vue 2 : PROJETS & AP ---- */
  function renderProjects() {
    const categories = ["TOUS", "BTS / E6", "BTS / E5", "WEB", "MOBILE", "DESKTOP", "IA & BACKEND", "STAGE"];

    const filtered = DATA.projects.filter((p) => {
      const matchCat = projectFilter === "TOUS" || p.category === projectFilter;
      const q = projectSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)) ||
        p.id.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    const filterHtml = categories
      .map(
        (cat) => `
      <button class="filter-btn ${projectFilter === cat ? "active" : ""}" data-proj-filter="${esc(cat)}">
        ${esc(cat)}
      </button>`
      )
      .join("");

    const cardsHtml =
      filtered.length === 0
        ? `<div class="panel" style="grid-column:1/-1;text-align:center;padding:34px;color:var(--text-muted);">
             Aucun projet ne correspond à ce filtre.
           </div>`
        : filtered
            .map(
              (p) => `
        <button class="project-card" data-project-id="${esc(p.id)}">
          <div class="project-card-top">
            <div class="project-card-id-row">
              <span class="feed-id">${esc(p.id)}</span>
              <span class="pill pill-${esc(p.badgeTone)}">${esc(p.badgeText)}</span>
              <span class="pill pill-slate">${esc(p.status)}</span>
              ${p.codeSnippet ? `<span class="pill pill-emerald">CODE</span>` : ""}
            </div>
            <span class="feed-date">${esc(p.date)}</span>
          </div>
          <div>
            <div class="project-card-title">${esc(p.title)}</div>
            <div class="project-card-context">${esc(p.context)}</div>
          </div>
          <p class="project-card-desc">${esc(p.shortDesc)}</p>
          <div class="tag-row">
            ${p.stack.map((s) => `<span class="tech-chip">${esc(s)}</span>`).join("")}
          </div>
          <div class="project-card-footer">
            <div class="e5-mini-badges">
              <span style="font-family:var(--font-mono);font-size:9.5px;color:var(--text-muted);margin-right:2px;">E5:</span>
              ${p.e5Blocks.map((b) => `<span class="e5-mini">${esc(b)}</span>`).join("")}
            </div>
            <span class="open-cta">Voir la fiche →</span>
          </div>
        </button>`
            )
            .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div class="panel">
          <div class="toolbar">
            <div class="filter-pills">${filterHtml}</div>
            <div class="search-box">
              ${ICONS.search}
              <input type="search" id="project-search-input" placeholder="Filtrer par techno, nom..." value="${esc(projectSearch)}">
            </div>
          </div>
        </div>
        <section class="projects-grid">${cardsHtml}</section>
      </div>
    `;
  }

  /* ---- Vue 3 : COMPÉTENCES E5 / E6 ---- */
  function renderCompetences() {
    const e5Html = DATA.e5Competencies
      .map((c) => {
        const count = c.projects.length;
        const barPct = Math.min(100, Math.round((count / DATA.projects.length) * 100));
        return `
      <article class="e5-card">
        <div class="e5-card-head">
          <div class="e5-code-title">
            <span class="pill pill-emerald">${esc(c.code)}</span>
            <h3 class="e5-title">${esc(c.title)}</h3>
          </div>
          <span class="meter-val emerald">${count} ${count > 1 ? "réalisations" : "réalisation"}</span>
        </div>
        <div class="meter-track">
          <div class="meter-fill emerald" style="width:${barPct}%"></div>
        </div>
        <ul class="e5-list">
          ${c.items.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
        <div class="e5-projects-bar">
          <span style="font-family:var(--font-mono);font-size:10px;color:var(--text-muted);">PROJETS LIÉS :</span>
          ${c.projects
            .map((pid) => {
              const prj = DATA.projects.find((x) => x.id === pid);
              const label = prj ? `${pid} · ${prj.title.split("—")[0].trim()}` : pid;
              return `<button class="e5-proj-link" data-project-id="${esc(pid)}">${esc(label)}</button>`;
            })
            .join("")}
        </div>
      </article>`;
      })
      .join("");

    const practicesHtml = DATA.goodPractices
      .map(
        (gp) => `
      <div class="practice-card">
        <h4>${esc(gp.title)}</h4>
        <p>${esc(gp.desc)}</p>
      </div>`
      )
      .join("");

    const groupsHtml = DATA.skillGroups
      .map(
        (g) => `
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${esc(g.title)}</div>
        </div>
        <div class="tag-row">
          ${g.items.map((it) => `<span class="tech-chip">${esc(it)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">TABLEAU DE SYNTHÈSE — 6 BLOCS DE COMPÉTENCES E5 (BTS SIO SLAM)</div>
            <span class="pill pill-emerald">6 / 6 BLOCS COUVERTS</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);">
            Correspondance directe entre les blocs du référentiel BTS SIO et les projets réalisés. Cliquez sur un identifiant (<span style="color:var(--cyan);font-family:var(--font-mono);">AP-01</span>, <span style="color:var(--cyan);font-family:var(--font-mono);">DEV-02</span>…) pour ouvrir la fiche et son extrait de code.
          </p>
        </div>

        <section class="e5-grid">${e5Html}</section>

        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">BONNES PRATIQUES APPLIQUÉES</div>
          </div>
          <div class="practices-grid">${practicesHtml}</div>
        </section>

        <section class="bento-2">${groupsHtml}</section>
      </div>
    `;
  }

  /* ---- Vue 4 : PARCOURS & STAGES ---- */
  function renderParcours() {
    const expHtml = DATA.experiences
      .map(
        (e) => `
      <article class="exp-card" data-tone="${esc(e.tone)}">
        <div class="exp-top">
          <div class="exp-title-group">
            <span class="feed-id">${esc(e.id)}</span>
            <span class="pill pill-${esc(e.tone)}">${esc(e.type)}</span>
            <h3 class="exp-role">${esc(e.role)}</h3>
          </div>
          <span class="exp-period">${esc(e.period)}</span>
        </div>
        <div class="exp-org">${esc(e.org)} <span>· ${esc(e.location)}</span></div>
        <ul class="e5-list">
          ${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");

    const eduHtml = DATA.education
      .map(
        (ed) => `
      <article class="panel">
        <div class="panel-header">
          <div class="panel-title">${esc(ed.period)}</div>
          <span class="pill pill-emerald">${esc(ed.badge)}</span>
        </div>
        <h3 style="font-size:14.5px;font-weight:700;color:#f3fbf8;margin-bottom:4px;">${esc(ed.degree)}</h3>
        <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--emerald);margin-bottom:8px;">${esc(ed.school)}</div>
        <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.55;">${esc(ed.details)}</p>
      </article>`
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">FORMATION</div>
          </div>
          <div class="bento-2">${eduHtml}</div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">EXPÉRIENCES PROFESSIONNELLES &amp; STAGES (${DATA.experiences.length})</div>
            <span class="pill pill-cyan">DSI · MINISTÈRE DES ARMÉES · IT</span>
          </div>
          <div class="timeline">${expHtml}</div>
        </section>
      </div>
    `;
  }

  /* ---- Vue 5 : VEILLE TECHNOLOGIQUE ---- */
  function renderVeille() {
    const v = DATA.veille;
    const tags = ["TOUS", ...new Set(v.entries.map((e) => e.tag))];
    const filtered = v.entries.filter((e) => veilleFilter === "TOUS" || e.tag === veilleFilter);

    const methodHtml = v.methodology
      .map(
        (m) => `
      <div class="practice-card">
        <h4>${esc(m.tool)}</h4>
        <p>${esc(m.role)}</p>
      </div>`
      )
      .join("");

    const entriesHtml = filtered
      .map(
        (entry) => `
      <article class="veille-entry">
        <div class="veille-entry-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="feed-id">${esc(entry.id)}</span>
            <span class="pill pill-${esc(entry.tone)}">${esc(entry.tag)}</span>
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${esc(entry.source)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="feed-date">${esc(entry.date)}</span>
            <a class="panel-action" href="${esc(entry.url)}" target="_blank" rel="noopener">Source ${ICONS.external}</a>
          </div>
        </div>
        <h3 class="veille-entry-title">${esc(entry.title)}</h3>
        <p style="font-size:12.6px;color:var(--text-secondary);line-height:1.55;">${esc(entry.summary)}</p>
        <div class="veille-impact">
          <strong style="color:var(--emerald);font-family:var(--font-mono);font-size:10.5px;letter-spacing:0.05em;">CE QUE J'EN RETIENS :</strong>
          ${esc(entry.impact)}
        </div>
      </article>`
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <section class="veille-banner">
          <span class="pill pill-emerald">SUJET DE VEILLE — ÉPREUVE E5</span>
          <h2 class="veille-topic">${esc(v.topic)}</h2>
          <p class="veille-prob"><strong style="color:var(--text-primary);">Problématique :</strong> ${esc(v.problematic)}</p>
          <p style="font-size:12px;color:var(--text-muted);margin-top:8px;">${esc(v.whyThisTopic)}</p>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">OUTILS &amp; MÉTHODE DE VEILLE</div>
          </div>
          <div class="practices-grid" style="grid-template-columns:repeat(4,minmax(0,1fr));">${methodHtml}</div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">FICHES DE VEILLE (${filtered.length})</div>
            <div class="filter-pills">
              ${tags
                .map(
                  (t) => `
                <button class="filter-btn ${veilleFilter === t ? "active" : ""}" data-veille-filter="${esc(t)}">
                  ${esc(t)}
                </button>`
                )
                .join("")}
            </div>
          </div>
          <div class="bento-2">${entriesHtml}</div>
        </section>
      </div>
    `;
  }

  /* ---- Vue 6 : CV & CONTACT ---- */
  function renderContact() {
    const p = DATA.profile;

    const langHtml = p.languages
      .map(
        (l) => `
      <div class="kv-row">
        <span class="kv-label" style="color:var(--text-primary);font-weight:600;">${esc(l.name)}</span>
        <span class="kv-val emerald">${esc(l.level)}</span>
      </div>`
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <section class="bento-2">
          <div class="panel" style="gap:14px;">
            <div class="panel-header" style="margin-bottom:0;">
              <div class="panel-title">PRÉSENTATION</div>
              <span class="pill pill-emerald">STAGE JANV. 2027</span>
            </div>
            <div class="profile-hero">
              <img class="profile-photo" src="${esc(p.photoUrl)}" alt="Photo de ${esc(p.shortName)}">
              <div style="flex:1;min-width:220px;">
                <h2 style="font-size:19px;font-weight:700;color:#f3fbf8;">${esc(p.shortName)}</h2>
                <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--emerald);margin:3px 0 8px;">${esc(p.headline)}</div>
                <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.55;">${esc(p.bio)}</p>
              </div>
            </div>
            <div class="tag-row">
              ${p.interests.map((i) => `<span class="tech-chip">${esc(i)}</span>`).join("")}
            </div>
          </div>

          <div class="panel" style="gap:14px;">
            <div class="panel-header" style="margin-bottom:0;">
              <div class="panel-title">CONTACT &amp; DOCUMENTS</div>
            </div>

            <div class="contact-grid">
              <div class="contact-tile">
                <div>
                  <div class="contact-tile-label">EMAIL</div>
                  <div class="contact-tile-val">${esc(p.email)}</div>
                </div>
                <button class="btn-icon" id="copy-email-btn" title="Copier l'email" aria-label="Copier l'email">
                  ${ICONS.copy}
                </button>
              </div>

              <div class="contact-tile">
                <div>
                  <div class="contact-tile-label">GITHUB</div>
                  <div class="contact-tile-val">
                    <a href="${esc(p.github)}" target="_blank" rel="noopener">github.com/${esc(p.githubHandle)}</a>
                  </div>
                </div>
                <a class="btn-icon" href="${esc(p.github)}" target="_blank" rel="noopener" title="Ouvrir GitHub">
                  ${ICONS.external}
                </a>
              </div>

              <div class="contact-tile">
                <div>
                  <div class="contact-tile-label">STAGE RECHERCHÉ</div>
                  <div class="contact-tile-val" style="color:var(--emerald);">À partir du 18 janv. 2027</div>
                </div>
              </div>

              <div class="contact-tile">
                <div>
                  <div class="contact-tile-label">MOBILITÉ</div>
                  <div class="contact-tile-val">Paris &amp; Toulon (Permis B)</div>
                </div>
              </div>
            </div>

            <div class="kv-list">${langHtml}</div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;">
              <a class="btn-primary" href="${esc(p.cvPhotoUrl)}" download>
                Télécharger CV (Photo)
              </a>
              <a class="btn-outline" href="${esc(p.cvAtsUrl)}" download>
                Télécharger CV (ATS)
              </a>
              <a class="btn-outline" href="mailto:${esc(p.email)}?subject=Contact%20Portfolio%20BTS%20SIO%20SLAM">
                Envoyer un e-mail
              </a>
            </div>
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div class="panel-title">CURRICULUM VITAE — SYNTHÈSE &amp; PDF</div>
            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
              <button class="panel-action" id="toggle-pdf-btn">Afficher l'aperçu PDF intégré</button>
              <a class="panel-action" href="${esc(p.cvPhotoUrl)}" target="_blank" rel="noopener">Ouvrir le PDF ${ICONS.external}</a>
            </div>
          </div>
          <div class="bento-3" style="margin-bottom:4px;">
            <div class="practice-card">
              <h4>Formation</h4>
              <p><strong style="color:var(--text-primary);">BTS SIO 2 SLAM</strong> — Lycée Bonaparte, Toulon (2025–2027)<br>
              <strong style="color:var(--text-primary);">Bac Pro SN RISC</strong> — Mention Très Bien, Lycée Cisson (2020–2023)</p>
            </div>
            <div class="practice-card">
              <h4>Expériences principales</h4>
              <p><strong style="color:var(--text-primary);">Stagiaire DSI Innovation</strong> — Compass Group France (2026)<br>
              <strong style="color:var(--text-primary);">Gendarme Adjoint Volontaire</strong> — Ministère des Armées, Balard (2023–2025)</p>
            </div>
            <div class="practice-card">
              <h4>Versions disponibles</h4>
              <p>Deux PDF prêts au téléchargement : <strong style="color:var(--text-primary);">CV avec photo</strong> (entretiens / oral BTS) et <strong style="color:var(--text-primary);">CV ATS</strong> (candidatures en ligne).</p>
            </div>
          </div>
          <div id="pdf-preview-wrap" style="display:none;margin-top:12px;">
            <object class="pdf-frame" data="${esc(p.cvPhotoUrl)}" type="application/pdf">
              <div style="padding:28px;text-align:center;color:var(--text-secondary);">
                <p style="margin-bottom:12px;">Votre navigateur ne permet pas l'aperçu PDF intégré.</p>
                <a class="btn-primary" href="${esc(p.cvPhotoUrl)}" target="_blank" rel="noopener">Ouvrir ou télécharger le CV (PDF)</a>
              </div>
            </object>
          </div>
        </section>
      </div>
    `;
  }

  /* ---- Modale fiche projet (avec difficulté résolue + extrait de code réel) ---- */
  function openProjectModal(projectId) {
    const p = DATA.projects.find((x) => x.id === projectId);
    if (!p) return;

    document.getElementById("modal-id").textContent = p.id;
    const catEl = document.getElementById("modal-category");
    catEl.textContent = p.badgeText;
    catEl.className = `pill pill-${p.badgeTone}`;
    document.getElementById("modal-status").textContent = p.status;
    document.getElementById("modal-date").textContent = p.date;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-context").textContent = p.context;

    const e5Detail = p.e5Blocks
      .map((code) => {
        const blk = DATA.e5Competencies.find((c) => c.code === code);
        return `<span class="pill pill-emerald" title="${esc(blk ? blk.title : code)}">${esc(code)}${blk ? ` · ${esc(blk.title)}` : ""}</span>`;
      })
      .join("");

    const codeBlockHtml = p.codeSnippet
      ? `<div>
           <div class="modal-section-title">Extrait de code réel</div>
           <div class="code-window">
             <div class="code-window-bar">
               <span>${esc(p.codeSnippet.file)}</span>
               <span class="code-window-lang">${esc(p.codeSnippet.lang)}</span>
             </div>
             <pre><code>${esc(p.codeSnippet.code)}</code></pre>
           </div>
         </div>`
      : "";

    const linksHtml =
      p.links && p.links.length
        ? `<div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:4px;">
             ${p.links
               .map(
                 (l) => `<a class="btn-primary" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${ICONS.external}</a>`
               )
               .join("")}
           </div>`
        : "";

    document.getElementById("modal-body").innerHTML = `
      <div>
        <div class="modal-section-title">Contexte &amp; besoin</div>
        <p class="modal-text">${esc(p.overview)}</p>
      </div>
      <div>
        <div class="modal-section-title">Ce que j'ai développé</div>
        <ul class="e5-list">
          ${p.built.map((f) => `<li>${esc(f)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="modal-section-title">Difficulté rencontrée &amp; solution</div>
        <div class="challenge-box">${esc(p.challenge)}</div>
      </div>
      ${codeBlockHtml}
      <div>
        <div class="modal-section-title">Stack technique</div>
        <div class="tag-row">
          ${p.stack.map((s) => `<span class="tech-chip">${esc(s)}</span>`).join("")}
        </div>
      </div>
      <div>
        <div class="modal-section-title">Blocs E5 couverts</div>
        <div class="tag-row">${e5Detail}</div>
      </div>
      ${linksHtml}
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  function setTab(tabName, pushHash = true) {
    if (!TABS.includes(tabName)) tabName = "dashboard";
    currentTab = tabName;

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (pushHash && window.location.hash !== `#${tabName}`) {
      history.replaceState(null, "", `#${tabName}`);
    }

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCurrentView() {
    viewRoot.classList.remove("view-fade");
    void viewRoot.offsetWidth;

    if (currentTab === "dashboard") viewRoot.innerHTML = renderDashboard();
    else if (currentTab === "projets") viewRoot.innerHTML = renderProjects();
    else if (currentTab === "competences") viewRoot.innerHTML = renderCompetences();
    else if (currentTab === "parcours") viewRoot.innerHTML = renderParcours();
    else if (currentTab === "veille") viewRoot.innerHTML = renderVeille();
    else if (currentTab === "contact") viewRoot.innerHTML = renderContact();

    viewRoot.classList.add("view-fade");
    bindDynamicEvents();
  }

  function bindDynamicEvents() {
    viewRoot.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", () => setTab(el.dataset.goto));
    });

    viewRoot.querySelectorAll("[data-project-id]").forEach((el) => {
      el.addEventListener("click", () => openProjectModal(el.dataset.projectId));
    });

    viewRoot.querySelectorAll("[data-proj-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        projectFilter = el.dataset.projFilter;
        renderCurrentView();
      });
    });

    viewRoot.querySelectorAll("[data-veille-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        veilleFilter = el.dataset.veilleFilter;
        renderCurrentView();
      });
    });

    const searchInput = document.getElementById("project-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        projectSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderCurrentView();
        const nextInput = document.getElementById("project-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(DATA.profile.email)
            .then(() => showToast(`Adresse copiée : ${DATA.profile.email}`))
            .catch(() => showToast(DATA.profile.email));
        } else {
          showToast(DATA.profile.email);
        }
      });
    }

    const togglePdfBtn = document.getElementById("toggle-pdf-btn");
    const pdfWrap = document.getElementById("pdf-preview-wrap");
    if (togglePdfBtn && pdfWrap) {
      togglePdfBtn.addEventListener("click", () => {
        const isHidden = pdfWrap.style.display === "none";
        pdfWrap.style.display = isHidden ? "block" : "none";
        togglePdfBtn.textContent = isHidden
          ? "Masquer l'aperçu PDF intégré"
          : "Afficher l'aperçu PDF intégré";
      });
    }
  }

  function init() {
    document.getElementById("role-pill").textContent = DATA.profile.rolePill;
    document.getElementById("role-summary").textContent = DATA.profile.roleSummary;
    document.getElementById("role-right-meta").textContent = DATA.profile.roleRightMeta;

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-tab-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setTab(link.dataset.tabLink);
      });
    });

    document.getElementById("modal-close").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        return;
      }
      if (
        document.activeElement &&
        ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (e.key >= "1" && e.key <= "6" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        closeProjectModal();
        setTab(TABS[Number(e.key) - 1]);
      }
    });

    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (TABS.includes(hash) && hash !== currentTab) {
        setTab(hash, false);
      }
    });

    const initialHash = window.location.hash.replace("#", "");
    setTab(TABS.includes(initialHash) ? initialHash : "dashboard", false);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
