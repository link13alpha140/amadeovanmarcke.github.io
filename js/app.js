/* ============================================================================
 * PORTFOLIO ÉDITORIAL — AMADÉO VANMARCKE (Vanilla JS ES6, 100 % hors-ligne)
 * ============================================================================ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const ROUTES = ["accueil", "projets", "competences", "parcours", "veille", "contact"];

  let currentRoute = "accueil";
  let openProjectId = null;
  let projectFilter = "TOUS";
  let projectSearch = "";
  let veilleFilter = "TOUS";
  let veilleSearch = "";

  const viewRoot = document.getElementById("view-root");
  const toastEl = document.getElementById("toast");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let toastTimer = null;

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Capture d'écran du projet";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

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
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* ---- Page 1 : ACCUEIL (calme, aéré, façon whostmdz.fr) ---- */
  function renderAccueil() {
    const p = DATA.profile;
    const featured = DATA.projects.slice(0, 3);

    const featuredRows = featured
      .map(
        (prj) => `
      <div class="proj-item">
        <button class="proj-trigger" data-open-proj="${esc(prj.id)}">
          <div class="proj-meta-left">
            <span class="proj-date">${esc(prj.date)}</span>
            <span class="proj-code">${esc(prj.id)}</span>
          </div>
          <div class="proj-main">
            <div class="proj-title-line">
              <span class="proj-title">${esc(prj.title)}</span>
            </div>
            <p class="proj-summary">${esc(prj.shortDesc)}</p>
            <div class="bracket-tags">
              ${prj.stack.slice(0, 5).map((s) => `<span>[${esc(s)}]</span>`).join("")}
            </div>
          </div>
          <span class="proj-plus">→</span>
        </button>
      </div>`
      )
      .join("");

    return `
      <section class="hero">
        <div class="hero-eyebrow">
          <span class="hero-dot"></span>
          <span>BTS SIO 2 SLAM · Stage recherché à partir du 18 janvier 2027</span>
        </div>

        <h1 class="hero-title">Amadéo Vanmarcke<span class="accent">.</span></h1>

        <div class="hero-split">
          <div>
            <div class="hero-role">Étudiant &amp; Développeur</div>
            <div class="hero-subrole">BTS SIO SLAM · Lycée Bonaparte, Toulon</div>

            <p class="hero-bio">
              Étudiant en 2e année de BTS SIO option SLAM, je développe des applications web,
              mobiles Android et logicielles — avec un intérêt marqué pour le backend,
              l'IA exécutée en local et la sécurité applicative.
            </p>
            <p class="hero-bio">
              Découvrir <a href="#projets" class="inline-link" data-route="projets">mes projets</a>,
              <a href="#competences" class="inline-link" data-route="competences">les compétences E5</a>
              ou <a href="#parcours" class="inline-link" data-route="parcours">mon parcours</a>.
            </p>

            <div class="hero-links">
              <a href="${esc(p.github)}" target="_blank" rel="noopener" class="quiet-link">GitHub</a>
              <a href="#contact" class="quiet-link" data-route="contact">Email</a>
              <a href="${esc(p.cvPhotoUrl)}" target="_blank" rel="noopener" class="quiet-link">CV (PDF)</a>
              <a href="#veille" class="quiet-link" data-route="veille">Veille</a>
            </div>
          </div>

          <aside class="hero-aside" aria-label="Résumé technique">
            <div class="hero-aside-bar">
              <span>profile.ts</span>
              <span class="hero-aside-dots"><span></span><span></span><span></span></span>
            </div>
            <pre class="hero-code"><span class="tok-k">const</span> <span class="tok-v">profil</span> = {
  <span class="tok-k">formation</span>: <span class="tok-s">"BTS SIO 2 — SLAM"</span>,
  <span class="tok-k">ecole</span>:     <span class="tok-s">"Lycée Bonaparte, Toulon"</span>,
  <span class="tok-k">stack</span>:     [<span class="tok-s">"PHP"</span>, <span class="tok-s">"Python"</span>, <span class="tok-s">"Kotlin"</span>, <span class="tok-s">"C#"</span>, <span class="tok-s">"SQL"</span>],
  <span class="tok-k">stage1</span>:    <span class="tok-s">"DSI — Compass Group"</span>,
  <span class="tok-k">stage2027</span>: <span class="tok-s">"18 janvier 2027"</span>,
  <span class="tok-k">mobilite</span>:  <span class="tok-s">"Paris &amp; Toulon (Permis B)"</span>
};</pre>
          </aside>
        </div>
      </section>

      <section class="home-featured">
        <div class="section-bar">
          <span class="section-kicker">Sélection de réalisations</span>
          <a href="#projets" class="inline-link" data-route="projets" style="font-family:var(--font-mono);font-size:12.5px;">
            Voir les ${DATA.projects.length} projets →
          </a>
        </div>
        <div class="hairline-list">${featuredRows}</div>
      </section>
    `;
  }

  /* ---- Page 2 : PROJETS (liste éditoriale + accordéon avec vrai code) ---- */
  function renderProjets() {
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

    const rowsHtml =
      filtered.length === 0
        ? `<p style="padding:36px 4px;font-family:var(--font-mono);font-size:13px;color:var(--text-muted);">Aucun projet trouvé pour ce filtre.</p>`
        : filtered
            .map((p) => {
              const isOpen = openProjectId === p.id;
              const screensHtml =
                p.screenshots && p.screenshots.length
                  ? `<div>
                       <div class="detail-label">Aperçu</div>
                       <div class="screen-grid">
                         ${p.screenshots
                           .map(
                             (sc) => `
                           <figure class="screen-figure">
                             <button class="screen-thumb-btn" data-zoom-src="${esc(sc.src)}" data-zoom-caption="${esc(sc.caption || p.title)}" title="Cliquer pour agrandir">
                               <img src="${esc(sc.src)}" alt="${esc(sc.caption || p.title)}" loading="lazy">
                             </button>
                             ${sc.caption ? `<figcaption class="screen-caption">${esc(sc.caption)}</figcaption>` : ""}
                           </figure>`
                           )
                           .join("")}
                       </div>
                     </div>`
                  : "";

              const linksHtml =
                p.links && p.links.length
                  ? `<div style="display:flex;gap:16px;flex-wrap:wrap;font-family:var(--font-mono);font-size:12.5px;">
                       ${p.links
                         .map(
                           (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener" class="inline-link">${esc(l.label)} ↗</a>`
                         )
                         .join("")}
                     </div>`
                  : "";

              return `
          <article class="proj-item ${isOpen ? "open" : ""}" id="proj-${esc(p.id)}">
            <button class="proj-trigger" data-toggle-proj="${esc(p.id)}" aria-expanded="${isOpen}">
              <div class="proj-meta-left">
                <span class="proj-date">${esc(p.date)}</span>
                <span class="proj-code">${esc(p.id)}</span>
              </div>
              <div class="proj-main">
                <div class="proj-title-line">
                  <span class="proj-title">${esc(p.title)}</span>
                  <span class="proj-status">· ${esc(p.status)}</span>
                </div>
                <p class="proj-summary">${esc(p.shortDesc)}</p>
                <div class="bracket-tags">
                  ${p.stack.map((s) => `<span>[${esc(s)}]</span>`).join("")}
                </div>
              </div>
              <span class="proj-plus">${isOpen ? "−" : "+"}</span>
            </button>

            <div class="proj-details">
              <div>
                <div class="detail-label">Contexte</div>
                <p class="detail-text">${esc(p.overview)}</p>
              </div>
              <div>
                <div class="detail-label">Ce que j'ai développé</div>
                <ul class="clean-bullets">
                  ${p.built.map((item) => `<li>${esc(item)}</li>`).join("")}
                </ul>
              </div>
              <div>
                <div class="detail-label">Difficulté rencontrée &amp; solution</div>
                <div class="challenge-note">${esc(p.challenge)}</div>
              </div>
              ${screensHtml}
              <div class="detail-footer-row">
                <div class="e5-inline-list">
                  <span style="color:var(--text-muted);">Blocs E5 :</span>
                  ${p.e5Blocks.map((b) => `<span class="e5-chip">${esc(b)}</span>`).join("")}
                </div>
                ${linksHtml}
              </div>
            </div>
          </article>`;
            })
            .join("");

    return `
      <div class="page-wrap">
        <header class="page-header">
          <h1 class="page-title">Mes projets</h1>
          <p class="page-intro">
            Ateliers Professionnels BTS SIO (E5/E6), réalisations de stage et projets personnels.
            Cliquez sur une ligne pour consulter le contexte, les aperçus visuels et les blocs E5 couverts.
          </p>
        </header>

        <div class="filter-bar">
          <div class="term-search">
            <span class="term-search-prefix">$ grep -i</span>
            <input type="search" id="proj-search" placeholder="php, kotlin, fastapi, gsb..." value="${esc(projectSearch)}">
          </div>
          <div class="filter-tags">
            ${categories
              .map(
                (cat) => `
              <button class="tag-btn ${projectFilter === cat ? "active" : ""}" data-proj-filter="${esc(cat)}">
                ${esc(cat)}
              </button>`
              )
              .join("")}
          </div>
        </div>

        <section class="hairline-list">${rowsHtml}</section>
      </div>
    `;
  }

  /* ---- Page 3 : COMPÉTENCES & E5 (sobre, zéro jauge / zéro %) ---- */
  function renderCompetences() {
    const e5Rows = DATA.e5Competencies
      .map(
        (c) => `
      <div class="two-col-row">
        <div class="two-col-left">
          <span class="row-badge">${esc(c.code)} · ${c.projects.length} ${c.projects.length > 1 ? "réalisations" : "réalisation"}</span>
          <div class="row-org">${esc(c.title)}</div>
        </div>
        <div>
          <ul class="clean-bullets" style="margin-bottom:14px;">
            ${c.items.map((it) => `<li>${esc(it)}</li>`).join("")}
          </ul>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${c.projects
              .map((pid) => {
                const prj = DATA.projects.find((x) => x.id === pid);
                const label = prj ? `${pid} · ${prj.title.split("—")[0].trim()}` : pid;
                return `<button class="proj-ref-btn" data-open-proj="${esc(pid)}">${esc(label)} →</button>`;
              })
              .join("")}
          </div>
        </div>
      </div>`
      )
      .join("");

    const stackRows = DATA.skillGroups
      .map(
        (g) => `
      <div class="two-col-row">
        <div class="two-col-left">
          <div class="row-org">${esc(g.title)}</div>
        </div>
        <div class="bracket-tags" style="font-size:13px;gap:10px 14px;">
          ${g.items.map((it) => `<span>[${esc(it)}]</span>`).join("")}
        </div>
      </div>`
      )
      .join("");

    const practicesRows = DATA.goodPractices
      .map(
        (gp) => `
      <div class="two-col-row">
        <div class="two-col-left">
          <div class="row-org">${esc(gp.title)}</div>
        </div>
        <p class="detail-text">${esc(gp.desc)}</p>
      </div>`
      )
      .join("");

    return `
      <div class="page-wrap">
        <header class="page-header">
          <h1 class="page-title">Compétences &amp; E5</h1>
          <p class="page-intro">
            Correspondance entre les 6 blocs du référentiel BTS SIO SLAM et mes réalisations concrètes.
            Cliquez sur un projet lié pour ouvrir directement sa fiche technique.
          </p>
        </header>

        <section>
          <div class="sub-section-title">Référentiel BTS SIO — Épreuve E5</div>
          <div class="hairline-list">${e5Rows}</div>
        </section>

        <section class="sub-section">
          <div class="sub-section-title">Environnement technique</div>
          <div class="hairline-list">${stackRows}</div>
        </section>

        <section class="sub-section">
          <div class="sub-section-title">Bonnes pratiques appliquées</div>
          <div class="hairline-list">${practicesRows}</div>
        </section>
      </div>
    `;
  }

  /* ---- Page 4 : PARCOURS & EXPÉRIENCES ---- */
  function renderParcours() {
    const expRows = DATA.experiences
      .map(
        (e) => `
      <div class="two-col-row">
        <div class="two-col-left">
          <div class="row-org">${esc(e.org)}</div>
          <div class="row-meta">${esc(e.location)}</div>
          <span class="row-badge">${esc(e.type)}</span>
        </div>
        <div>
          <div class="row-meta" style="margin-bottom:4px;">${esc(e.period)}</div>
          <h2 class="row-heading">${esc(e.role)}</h2>
          <ul class="clean-bullets">
            ${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>
        </div>
      </div>`
      )
      .join("");

    const eduRows = DATA.education
      .map(
        (ed) => `
      <div class="two-col-row">
        <div class="two-col-left">
          <div class="row-org">${esc(ed.school)}</div>
          <span class="row-badge">${esc(ed.badge)}</span>
        </div>
        <div>
          <div class="row-meta" style="margin-bottom:4px;">${esc(ed.period)}</div>
          <h2 class="row-heading">${esc(ed.degree)}</h2>
          <p class="detail-text">${esc(ed.details)}</p>
        </div>
      </div>`
      )
      .join("");

    return `
      <div class="page-wrap">
        <header class="page-header">
          <h1 class="page-title">Parcours &amp; expériences</h1>
          <p class="page-intro">
            Mon parcours de formation en systèmes numériques et développement logiciel,
            mes stages en entreprise et mon expérience au Ministère des Armées.
          </p>
        </header>

        <section>
          <div class="sub-section-title">Expériences professionnelles &amp; stages</div>
          <div class="hairline-list">${expRows}</div>
        </section>

        <section class="sub-section">
          <div class="sub-section-title">Formation</div>
          <div class="hairline-list">${eduRows}</div>
        </section>
      </div>
    `;
  }

  /* ---- Page 5 : VEILLE TECHNOLOGIQUE ---- */
  function renderVeille() {
    const v = DATA.veille;
    const tags = ["TOUS", ...new Set(v.entries.map((e) => e.tag))];
    const q = veilleSearch.trim().toLowerCase();

    const filtered = v.entries.filter((e) => {
      const matchTag = veilleFilter === "TOUS" || e.tag === veilleFilter;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.source.toLowerCase().includes(q) ||
        e.tag.toLowerCase().includes(q);
      return matchTag && matchQ;
    });

    const uniqueSources = [
      { label: "Hugging Face", url: "https://huggingface.co/blog" },
      { label: "llama.cpp", url: "https://github.com/ggml-org/llama.cpp" },
      { label: "OWASP GenAI", url: "https://genai.owasp.org/" },
      { label: "CNIL IA", url: "https://www.cnil.fr/fr/intelligence-artificielle" },
      { label: "Android Developers", url: "https://android-developers.googleblog.com/" },
      { label: "FastAPI", url: "https://fastapi.tiangolo.com/" },
    ];

    const entriesHtml =
      filtered.length === 0
        ? `<p style="padding:32px 4px;font-family:var(--font-mono);font-size:13px;color:var(--text-muted);">Aucune fiche ne correspond à votre recherche.</p>`
        : filtered
            .map(
              (entry) => `
          <article class="veille-row">
            <div class="proj-meta-left">
              <span class="proj-date">${esc(entry.date)}</span>
              <span class="proj-code">${esc(entry.tag)}</span>
            </div>
            <div>
              <div class="proj-title-line">
                <h2 class="row-heading" style="margin-bottom:0;">${esc(entry.title)}</h2>
              </div>
              <div class="row-meta" style="margin:4px 0 10px;">
                ${esc(entry.source)} · <a href="${esc(entry.url)}" target="_blank" rel="noopener" class="inline-link">Consulter la source ↗</a>
              </div>
              <p class="detail-text">${esc(entry.summary)}</p>
              <div class="veille-impact">${esc(entry.impact)}</div>
            </div>
          </article>`
            )
            .join("");

    return `
      <div class="page-wrap">
        <header class="page-header">
          <h1 class="page-title">Veille technologique</h1>
          <p class="page-intro" style="color:var(--text);margin-bottom:10px;">
            ${esc(v.topic)}
          </p>
          <p class="page-intro">${esc(v.problematic)}</p>
          <div class="veille-sources">
            <span style="color:var(--text-muted);">Sources suivies :</span>
            ${uniqueSources
              .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" class="inline-link">${esc(s.label)}</a>`)
              .join("")}
          </div>
        </header>

        <div class="filter-bar">
          <div class="term-search">
            <span class="term-search-prefix">$ grep -i</span>
            <input type="search" id="veille-search" placeholder="mot-clé (rgpd, lora, owasp, android...)" value="${esc(veilleSearch)}">
          </div>
          <div class="filter-tags">
            ${tags
              .map(
                (t) => `
              <button class="tag-btn ${veilleFilter === t ? "active" : ""}" data-veille-filter="${esc(t)}">
                ${esc(t)}
              </button>`
              )
              .join("")}
          </div>
        </div>

        <section class="hairline-list">${entriesHtml}</section>

        <section class="sub-section">
          <div class="sub-section-title">Méthode &amp; outils utilisés</div>
          <div class="hairline-list">
            ${v.methodology
              .map(
                (m) => `
              <div class="two-col-row">
                <div class="two-col-left"><div class="row-org">${esc(m.tool)}</div></div>
                <p class="detail-text">${esc(m.role)}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  /* ---- Page 6 : CONTACT & CV (lignes 2 colonnes épurées) ---- */
  function renderContact() {
    const p = DATA.profile;

    return `
      <div class="page-wrap">
        <header class="page-header">
          <div class="contact-head-flex">
            <img class="contact-photo" src="${esc(p.photoUrl)}" alt="Photo de ${esc(p.shortName)}">
            <div>
              <h1 class="page-title" style="margin-bottom:8px;">Me contacter</h1>
              <p class="page-intro">
                Disponible pour un stage conventionné en développement web ou logiciel à partir du 18 janvier 2027.
              </p>
            </div>
          </div>
        </header>

        <section class="hairline-list">
          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">Email</div></div>
            <div class="action-row">
              <a href="mailto:${esc(p.email)}" class="inline-link">${esc(p.email)}</a>
              <button class="btn-subtle" id="copy-email-btn">Copier</button>
            </div>
          </div>

          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">GitHub</div></div>
            <div class="action-row">
              <a href="${esc(p.github)}" target="_blank" rel="noopener" class="inline-link">github.com/${esc(p.githubHandle)} ↗</a>
            </div>
          </div>

          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">Curriculum Vitae</div></div>
            <div>
              <div class="action-row">
                <a href="${esc(p.cvPhotoUrl)}" download class="btn-subtle">Télécharger CV (Photo · PDF)</a>
                <a href="${esc(p.cvAtsUrl)}" download class="inline-link">Version ATS (PDF)</a>
                <button class="quiet-link" id="toggle-pdf-btn">Afficher l'aperçu PDF</button>
              </div>
              <div id="pdf-preview-wrap" style="display:none;">
                <object class="pdf-frame" data="${esc(p.cvPhotoUrl)}" type="application/pdf">
                  <p style="padding:20px;font-family:var(--font-mono);font-size:12.5px;color:var(--text-soft);">
                    Aperçu PDF non supporté par ce navigateur — <a href="${esc(p.cvPhotoUrl)}" target="_blank" rel="noopener" class="inline-link">ouvrir directement le PDF</a>.
                  </p>
                </object>
              </div>
            </div>
          </div>

          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">Disponibilité</div></div>
            <p class="detail-text">Stage de 2e année BTS SIO SLAM à partir du <strong style="color:var(--text);">18 janvier 2027</strong>.</p>
          </div>

          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">Mobilité</div></div>
            <p class="detail-text">Paris / Île-de-France &amp; Toulon / Var (Permis B).</p>
          </div>

          <div class="two-col-row">
            <div class="two-col-left"><div class="row-org">Langues</div></div>
            <div class="detail-text">
              Français (langue maternelle) · Anglais niveau B2 (TOEIC Bridge : 97/100)
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ---- Routing & Events ---- */
  function navigate(route, opts = {}) {
    if (!ROUTES.includes(route)) route = "accueil";
    currentRoute = route;

    if (opts.openProject) {
      projectFilter = "TOUS";
      projectSearch = "";
      openProjectId = opts.openProject;
    }

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.route === route);
    });

    if (opts.pushHash !== false && window.location.hash !== `#${route}`) {
      history.replaceState(null, "", `#${route}`);
    }

    render();

    if (opts.openProject) {
      requestAnimationFrame(() => {
        const el = document.getElementById(`proj-${opts.openProject}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else if (!opts.preserveScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function render() {
    viewRoot.classList.remove("page-fade");
    void viewRoot.offsetWidth;

    if (currentRoute === "accueil") viewRoot.innerHTML = renderAccueil();
    else if (currentRoute === "projets") viewRoot.innerHTML = renderProjets();
    else if (currentRoute === "competences") viewRoot.innerHTML = renderCompetences();
    else if (currentRoute === "parcours") viewRoot.innerHTML = renderParcours();
    else if (currentRoute === "veille") viewRoot.innerHTML = renderVeille();
    else if (currentRoute === "contact") viewRoot.innerHTML = renderContact();

    viewRoot.classList.add("page-fade");
    bindEvents();
  }

  function bindEvents() {
    viewRoot.querySelectorAll("[data-route]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    viewRoot.querySelectorAll("[data-open-proj]").forEach((el) => {
      el.addEventListener("click", () => {
        navigate("projets", { openProject: el.dataset.openProj });
      });
    });

    viewRoot.querySelectorAll("[data-toggle-proj]").forEach((el) => {
      el.addEventListener("click", () => {
        const pid = el.dataset.toggleProj;
        openProjectId = openProjectId === pid ? null : pid;
        render();
      });
    });

    viewRoot.querySelectorAll("[data-proj-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        projectFilter = el.dataset.projFilter;
        render();
      });
    });

    viewRoot.querySelectorAll("[data-veille-filter]").forEach((el) => {
      el.addEventListener("click", () => {
        veilleFilter = el.dataset.veilleFilter;
        render();
      });
    });

    const projInput = document.getElementById("proj-search");
    if (projInput) {
      projInput.addEventListener("input", (e) => {
        projectSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("proj-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const veilleInput = document.getElementById("veille-search");
    if (veilleInput) {
      veilleInput.addEventListener("input", (e) => {
        veilleSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("veille-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    viewRoot.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(el.dataset.zoomSrc, el.dataset.zoomCaption);
      });
    });

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(DATA.profile.email)
            .then(() => showToast(`Copié : ${DATA.profile.email}`))
            .catch(() => showToast(DATA.profile.email));
        } else {
          showToast(DATA.profile.email);
        }
      });
    }

    const togglePdf = document.getElementById("toggle-pdf-btn");
    const pdfWrap = document.getElementById("pdf-preview-wrap");
    if (togglePdf && pdfWrap) {
      togglePdf.addEventListener("click", () => {
        const hidden = pdfWrap.style.display === "none";
        pdfWrap.style.display = hidden ? "block" : "none";
        togglePdf.textContent = hidden ? "Masquer l'aperçu PDF" : "Afficher l'aperçu PDF";
      });
    }
  }

  function init() {
    document.querySelectorAll("[data-route]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    window.addEventListener("hashchange", () => {
      const hash = window.location.hash.replace("#", "");
      if (ROUTES.includes(hash) && hash !== currentRoute) {
        navigate(hash, { pushHash: false });
      }
    });

    const initial = window.location.hash.replace("#", "");
    navigate(ROUTES.includes(initial) ? initial : "accueil", { pushHash: false });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
