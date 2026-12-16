/* ==========================================================================
   IDEIA GLASS — MULTI-PAGE INTERACTIVE APPLICATION ENGINE
   Works seamlessly across index.html, catalogo.html, simulador.html,
   profissionais.html, manuais.html, espaco-lapidar.html & orcamento.html
   with URL query state (?cat=, ?perfil=, ?modelo=, ?assunto=).
   ========================================================================== */

(() => {
  const DATA = window.IDEIA_DATA;
  if (!DATA) return;

  const params = new URLSearchParams(window.location.search);

  const state = {
    category: params.get("cat") || "todos",
    opening: params.get("abertura") || "todos",
    finish: params.get("cor") || "todos",
    query: "",
    compareIds: [],
    finder: { space: "pequeno", priority: "espaco", finish: "preto" },
    manualCat: "todos",
    quoteProfile: params.get("perfil") || "consumidor",
    lastFocusedEl: null
  };

  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initHeroSwatcher();
    initPersonaRouter();
    initHomeFeatured();
    initCatalog();
    initFinder();
    initManuals();
    initQuoteForm();
    initModals();
  });

  /* 1. Accessible Mobile Drawer */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mobileNav");
    if (!toggle || !nav) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("aria-hidden", String(!open));
      nav.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 2. Hero Interactive Finish Swatcher (Home) */
  function initHeroSwatcher() {
    const group = document.getElementById("heroSwatchGroup");
    const img = document.getElementById("heroPreviewImg");
    const caption = document.getElementById("heroPreviewCaption");
    if (!group || !img) return;

    DATA.heroFinishes.forEach((f, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `swatch-btn${idx === 0 ? " is-active" : ""}`;
      btn.setAttribute("aria-pressed", String(idx === 0));
      const meta = DATA.finishMeta[f.id] || { swatch: "#222" };
      btn.innerHTML = `<span class="swatch-dot" style="background:${meta.swatch}" aria-hidden="true"></span><span>${f.label}</span>`;

      btn.addEventListener("click", () => {
        group.querySelectorAll(".swatch-btn").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        img.style.opacity = "0.35";
        setTimeout(() => {
          img.src = f.img;
          img.alt = f.caption;
          caption.textContent = f.caption;
          img.style.opacity = "1";
        }, 120);
      });

      group.appendChild(btn);
    });
  }

  /* 3. Persona Router Strip (Home -> Dedicated Pages) */
  function initPersonaRouter() {
    const tabs = document.querySelectorAll(".persona-tab");
    const title = document.getElementById("personaTitle");
    const desc = document.getElementById("personaDesc");
    const cta = document.getElementById("personaCta");
    if (!tabs.length || !title || !cta) return;

    const configs = {
      consumidor: {
        title: "Vai reformar ou construir? Escolha o box certo sem dúvida.",
        desc: "A Ideia Glass fabrica os kits e ferragens de alto padrão e conecta você a uma vidraçaria parceira credenciada na sua região para medição e instalação.",
        ctaText: "Abrir Assistente de Box Ideal →",
        ctaHref: "simulador.html"
      },
      arquiteto: {
        title: "Especifique ferragens que acompanham os metais do seu projeto.",
        desc: "Compare até 10 acabamentos, acesse manuais técnicos de folga de vidro e agende visita guiada com seu cliente no Espaço Lapidar (Bela Vista, SP).",
        ctaText: "Ir ao Portal Arquiteto Ideal →",
        ctaHref: "profissionais.html#arquiteto"
      },
      vidraceiro: {
        title: "Mais margem, padronização de estoque e indicação de clientes.",
        desc: "Participe do programa Vidraceiro Ideal ou fale com nossa equipe de distribuição para acessar lançamentos patenteados, reposição e treinamentos.",
        ctaText: "Ir ao Portal Vidraceiro & B2B →",
        ctaHref: "profissionais.html#vidraceiro"
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const cfg = configs[tab.dataset.persona];
        if (!cfg) return;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        title.textContent = cfg.title;
        desc.textContent = cfg.desc;
        cta.textContent = cfg.ctaText;
        cta.href = cfg.ctaHref;
      });
    });
  }

  /* 4. Home Featured Highlights (4 Flagship Lines -> Detail Modal or Catalog) */
  function initHomeFeatured() {
    const grid = document.getElementById("homeFeaturedGrid");
    if (!grid) return;

    const featuredIds = ["box-nobre", "box-flex", "box-duplex", "porta-nobre", "box-elegance-oblongo", "box-encanto"];
    const items = featuredIds.map((id) => DATA.products.find((p) => p.id === id)).filter(Boolean);

    grid.innerHTML = items.map((p) => buildProductCardHtml(p, false)).join("");
    grid.querySelectorAll("[data-open-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openProductDetail(btn.dataset.openDetail, btn));
    });
  }

  function buildProductCardHtml(p, showCompare = true) {
    const isCompared = state.compareIds.includes(p.id);
    const swatchesHtml = p.finishes
      .slice(0, 5)
      .map((fid) => {
        const m = DATA.finishMeta[fid];
        return m ? `<span class="mini-swatch" style="background:${m.swatch}" title="${m.label}" aria-hidden="true"></span>` : "";
      })
      .join("");

    return `
      <article class="product-card">
        <div class="product-media">
          <img src="${p.img}" alt="${p.name} — ${p.categoryLabel} Ideia Glass" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel} · ${p.openingLabel}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-summary">${p.highlight}.</p>
          <div class="product-swatches" aria-label="Acabamentos disponíveis: ${p.finishes.map((f) => DATA.finishMeta[f]?.label || f).join(", ")}">
            ${swatchesHtml}
            <span class="swatch-count">${p.finishes.length} cores</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-dark btn-sm btn-detail" data-open-detail="${p.id}">
              Ver Ficha Técnica
            </button>
            ${
              showCompare
                ? `<button type="button" class="compare-toggle${isCompared ? " is-selected" : ""}" data-toggle-compare="${p.id}" aria-pressed="${isCompared}">
                    ${isCompared ? "✓ Comparando" : "+ Comparar"}
                  </button>`
                : `<a href="orcamento.html?modelo=${encodeURIComponent(p.name)}" class="btn btn-outline btn-sm">Orçar</a>`
            }
          </div>
        </div>
      </article>
    `;
  }

  /* 5. Real Multi-Facet Product Catalog + Comparator (catalogo.html) */
  function initCatalog() {
    const grid = document.getElementById("catalogGrid");
    if (!grid) return;

    const pills = document.querySelectorAll("#categoryPills .pill-btn");
    const searchInput = document.getElementById("catalogSearch");
    const openingSel = document.getElementById("openingFilter");
    const finishSel = document.getElementById("finishFilter");
    const resetBtn = document.getElementById("resetFiltersBtn");

    // Sync initial URL query filters
    if (openingSel && state.opening !== "todos") openingSel.value = state.opening;
    if (finishSel && state.finish !== "todos") finishSel.value = state.finish;
    pills.forEach((p) => {
      const active = p.dataset.cat === state.category;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.cat;
        pills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
        });
        renderCatalog();
      });
    });

    searchInput?.addEventListener("input", (e) => {
      state.query = e.target.value.trim().toLowerCase();
      renderCatalog();
    });

    openingSel?.addEventListener("change", (e) => {
      state.opening = e.target.value;
      renderCatalog();
    });

    finishSel?.addEventListener("change", (e) => {
      state.finish = e.target.value;
      renderCatalog();
    });

    resetBtn?.addEventListener("click", () => {
      state.category = "todos";
      state.opening = "todos";
      state.finish = "todos";
      state.query = "";
      if (searchInput) searchInput.value = "";
      if (openingSel) openingSel.value = "todos";
      if (finishSel) finishSel.value = "todos";
      pills.forEach((p) => {
        const isAll = p.dataset.cat === "todos";
        p.classList.toggle("is-active", isAll);
        p.setAttribute("aria-selected", String(isAll));
      });
      renderCatalog();
    });

    document.getElementById("clearCompareBtn")?.addEventListener("click", () => {
      state.compareIds = [];
      updateCompareTray();
      renderCatalog();
    });

    document.getElementById("openCompareBtn")?.addEventListener("click", openCompareModal);

    renderCatalog();
  }

  function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const countEl = document.getElementById("resultCount");
    const resetBtn = document.getElementById("resetFiltersBtn");
    if (!grid) return;

    const filtered = DATA.products.filter((p) => {
      if (state.category !== "todos" && p.category !== state.category) return false;
      if (state.opening !== "todos" && p.opening !== state.opening) return false;
      if (state.finish !== "todos") {
        const matchesPreto = state.finish === "preto" && (p.finishes.includes("preto") || p.finishes.includes("preto-fosco"));
        if (!matchesPreto && !p.finishes.includes(state.finish)) return false;
      }
      if (state.query) {
        const hay = `${p.name} ${p.categoryLabel} ${p.openingLabel} ${p.spaceLabel} ${p.highlight} ${p.description} ${p.glassSpec}`.toLowerCase();
        if (!hay.includes(state.query)) return false;
      }
      return true;
    });

    const hasActiveFilter =
      state.category !== "todos" || state.opening !== "todos" || state.finish !== "todos" || Boolean(state.query);
    if (resetBtn) resetBtn.hidden = !hasActiveFilter;

    if (countEl) {
      countEl.textContent =
        filtered.length === 1 ? "Mostrando 1 produto" : `Mostrando ${filtered.length} de ${DATA.products.length} produtos`;
    }

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3 style="margin:0 0 8px;font-family:var(--font-display);">Nenhum modelo encontrado com essa combinação</h3>
          <p style="margin:0 0 16px;color:var(--fg-muted);">Tente limpar um dos filtros ou testar outro acabamento.</p>
          <button type="button" class="btn btn-dark" id="inlineResetBtn">Mostrar todos os 16 modelos</button>
        </div>
      `;
      document.getElementById("inlineResetBtn")?.addEventListener("click", () => {
        document.getElementById("resetFiltersBtn")?.click();
      });
      return;
    }

    grid.innerHTML = filtered.map((p) => buildProductCardHtml(p, true)).join("");

    grid.querySelectorAll("[data-open-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openProductDetail(btn.dataset.openDetail, btn));
    });

    grid.querySelectorAll("[data-toggle-compare]").forEach((btn) => {
      btn.addEventListener("click", () => toggleCompare(btn.dataset.toggleCompare));
    });
  }

  function toggleCompare(productId) {
    const idx = state.compareIds.indexOf(productId);
    if (idx > -1) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 3) {
        showToast("Você pode comparar até 3 modelos por vez. Remova um para adicionar outro.");
        return;
      }
      state.compareIds.push(productId);
    }
    updateCompareTray();
    renderCatalog();
  }

  function updateCompareTray() {
    const tray = document.getElementById("compareTray");
    const count = document.getElementById("compareCount");
    const names = document.getElementById("compareNames");
    if (!tray) return;

    const len = state.compareIds.length;
    if (len === 0) {
      tray.classList.remove("is-visible");
      tray.setAttribute("aria-hidden", "true");
      return;
    }

    const labels = state.compareIds
      .map((id) => DATA.products.find((p) => p.id === id)?.name)
      .filter(Boolean)
      .join(" · ");
    count.textContent = `${len}/3`;
    names.textContent = labels;
    tray.classList.add("is-visible");
    tray.setAttribute("aria-hidden", "false");
  }

  /* 6. Product Technical Sheet Modal */
  function openProductDetail(productId, triggerEl) {
    const product = DATA.products.find((p) => p.id === productId);
    const modal = document.getElementById("detailModal");
    const content = document.getElementById("detailContent");
    if (!product || !modal || !content) return;

    state.lastFocusedEl = triggerEl || document.activeElement;

    const finishButtons = product.finishes
      .map((fid, i) => {
        const m = DATA.finishMeta[fid];
        if (!m) return "";
        const hasPhoto = Boolean(product.finishPhotos && product.finishPhotos[fid]);
        return `<button type="button" class="pill-btn${i === 0 ? " is-active" : ""}" data-modal-finish="${fid}" style="display:inline-flex;align-items:center;gap:6px;padding:0 12px;min-height:38px;font-size:0.78rem;">
          <span class="mini-swatch" style="background:${m.swatch};width:14px;height:14px;"></span>
          <span>${m.label}${hasPhoto ? " ✦" : ""}</span>
        </button>`;
      })
      .join("");

    content.innerHTML = `
      <div>
        <img src="${product.img}" alt="${product.name}" class="detail-img" id="modalProductImg" />
        <p style="font-size:0.78rem;color:var(--fg-muted);margin:10px 0 6px;font-weight:600;">
          Acabamentos disponíveis${product.finishPhotos ? " (✦ clique para trocar foto)" : ""}:
        </p>
        <div class="filter-pills" id="modalFinishPills">${finishButtons}</div>
      </div>
      <div>
        <span class="eyebrow">${product.categoryLabel}</span>
        <h2 class="section-title" id="detailTitle" style="font-size:1.75rem;margin-bottom:10px;">${product.name}</h2>
        <p style="margin:0;color:var(--fg-secondary);font-size:0.95rem;">${product.description}</p>

        <ul class="spec-list">
          <li><strong>Sistema</strong><span>${product.openingLabel}</span></li>
          <li><strong>Indicação</strong><span>${product.spaceLabel}</span></li>
          <li><strong>Vão / Uso</strong><span>${product.clearance}</span></li>
          <li><strong>Especificação</strong><span>${product.glassSpec}</span></li>
        </ul>

        <div class="hero-actions" style="margin-bottom:0;">
          <a href="orcamento.html?modelo=${encodeURIComponent(product.name)}" class="btn btn-brand">Solicitar Orçamento deste Modelo</a>
          <a href="${product.manualUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Manual Técnico →</a>
        </div>
      </div>
    `;

    content.querySelectorAll("[data-modal-finish]").forEach((btn) => {
      btn.addEventListener("click", () => {
        content.querySelectorAll("[data-modal-finish]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const fid = btn.dataset.modalFinish;
        if (product.finishPhotos && product.finishPhotos[fid]) {
          document.getElementById("modalProductImg").src = product.finishPhotos[fid];
        }
      });
    });

    openModal(modal);
  }

  /* 7. Side-by-Side Comparator Modal (catalogo.html) */
  function openCompareModal() {
    if (state.compareIds.length < 2) {
      showToast("Selecione pelo menos 2 modelos no catálogo para comparar lado a lado.");
      return;
    }
    const items = state.compareIds.map((id) => DATA.products.find((p) => p.id === id)).filter(Boolean);
    const wrap = document.getElementById("compareTableWrap");
    const modal = document.getElementById("compareModal");
    if (!wrap || !modal) return;

    state.lastFocusedEl = document.activeElement;

    wrap.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Critério</th>
            ${items.map((p) => `<th>${p.name}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Categoria</strong></td>
            ${items.map((p) => `<td>${p.categoryLabel}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Sistema de Abertura</strong></td>
            ${items.map((p) => `<td>${p.openingLabel}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Indicação de Espaço</strong></td>
            ${items.map((p) => `<td>${p.spaceLabel}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Vão Livre / Conforto</strong></td>
            ${items.map((p) => `<td>${p.clearance}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Vidro &amp; Engenharia</strong></td>
            ${items.map((p) => `<td>${p.glassSpec}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Cores Disponíveis</strong></td>
            ${items.map((p) => `<td>${p.finishes.map((f) => DATA.finishMeta[f]?.label || f).join(", ")}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Ação</strong></td>
            ${items
              .map(
                (p) =>
                  `<td><a href="orcamento.html?modelo=${encodeURIComponent(p.name)}" class="btn btn-brand btn-sm">Orçar este</a></td>`
              )
              .join("")}
          </tr>
        </tbody>
      </table>
    `;

    openModal(modal);
  }

  /* 8. 3-Step Intelligent Bathroom Recommendation Engine (simulador.html) */
  function initFinder() {
    const groups = document.querySelectorAll("[data-finder-group]");
    if (!groups.length) return;

    groups.forEach((group) => {
      const key = group.dataset.finderGroup;
      group.querySelectorAll(".option-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          group.querySelectorAll(".option-chip").forEach((c) => c.classList.remove("is-active"));
          chip.classList.add("is-active");
          state.finder[key] = chip.dataset.val;
          renderFinderRecommendations();
        });
      });
    });

    renderFinderRecommendations();
  }

  function renderFinderRecommendations() {
    const list = document.getElementById("finderResultsList");
    const headline = document.getElementById("finderHeadline");
    if (!list) return;

    const { space, priority, finish } = state.finder;

    const scored = DATA.products
      .filter((p) => p.category !== "acessorio")
      .map((p) => {
        let score = 0;
        if (space === "divisoria" && p.category === "porta") score += 6;
        if (space !== "divisoria" && p.category !== "porta") score += 3;
        if (p.space.includes(space)) score += 5;

        if (priority === "espaco" && (p.opening === "articulado" || p.opening === "giro")) score += 5;
        if (priority === "amortecedor" && (p.id === "box-nobre" || p.id === "porta-nobre")) score += 6;
        if (priority === "roldana" && ["box-elegance-oblongo", "box-encanto", "box-due", "porta-vision"].includes(p.id)) score += 5;
        if (priority === "sauna" && p.opening === "sauna") score += 7;

        if (p.finishes.includes(finish)) score += 2;
        return { product: p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);

    const finishLabel = DATA.finishMeta[finish]?.label || finish;
    if (headline) headline.textContent = `Top 2 escolhas com acabamento ${finishLabel}`;

    list.innerHTML = scored
      .map(({ product: p }, idx) => {
        const previewImg = (p.finishPhotos && p.finishPhotos[finish]) || p.img;
        return `
          <article class="rec-item">
            <img src="${previewImg}" alt="${p.name}" />
            <div>
              <span class="product-cat">#${idx + 1} Recomendado · ${p.openingLabel}</span>
              <h4>${p.name}</h4>
              <p>${p.highlight}.</p>
              <div class="rec-actions">
                <a href="orcamento.html?modelo=${encodeURIComponent(`${p.name} (${finishLabel})`)}" class="btn btn-brand btn-sm">Solicitar Orçamento</a>
                <button type="button" class="btn btn-outline btn-sm" data-rec-detail="${p.id}">Ver Ficha</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    list.querySelectorAll("[data-rec-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openProductDetail(btn.dataset.recDetail, btn));
    });
  }

  /* 9. Searchable Technical Manuals (manuais.html) */
  function initManuals() {
    const grid = document.getElementById("manualsGrid");
    if (!grid) return;

    const input = document.getElementById("manualSearch");
    const pills = document.querySelectorAll("#manualPills .pill-btn");

    const render = () => {
      const q = (input?.value || "").trim().toLowerCase();
      const items = DATA.manuals.filter((m) => {
        const catOk = state.manualCat === "todos" || m.category.toLowerCase() === state.manualCat;
        const qOk = !q || `${m.name} ${m.category} ${m.type}`.toLowerCase().includes(q);
        return catOk && qOk;
      });

      grid.innerHTML = items.length
        ? items
            .map(
              (m) => `
            <a class="manual-row" href="${m.url}" target="_blank" rel="noopener noreferrer">
              <span class="manual-meta">
                <span class="manual-tag">${m.type}</span>
                <strong>${m.name}</strong>
              </span>
              <span class="manual-link">Abrir →</span>
            </a>
          `
            )
            .join("")
        : `<p class="result-count">Nenhum manual encontrado para essa busca.</p>`;
    };

    pills.forEach((p) => {
      p.addEventListener("click", () => {
        state.manualCat = p.dataset.mcat;
        pills.forEach((x) => {
          const active = x === p;
          x.classList.toggle("is-active", active);
          x.setAttribute("aria-selected", String(active));
        });
        render();
      });
    });

    input?.addEventListener("input", render);
    render();
  }

  /* 10. Validated 3-Track Quote Form (orcamento.html) */
  function initQuoteForm() {
    const form = document.getElementById("quoteForm");
    if (!form) return;

    const modelSel = document.getElementById("qModel");
    if (modelSel) {
      modelSel.innerHTML =
        `<option value="Ainda quero recomendação da equipe">Ainda quero recomendação da equipe</option>` +
        DATA.products.map((p) => `<option value="${p.name}">${p.name} (${p.categoryLabel})</option>`).join("");

      const urlModel = params.get("modelo");
      if (urlModel) {
        const match = Array.from(modelSel.options).find((o) => urlModel.startsWith(o.value));
        if (match) modelSel.value = match.value;
        else modelSel.add(new Option(urlModel, urlModel, true, true));
      }
    }

    const urlAssunto = params.get("assunto");
    if (urlAssunto) {
      const notes = document.getElementById("qNotes");
      if (notes && !notes.value) notes.value = `Assunto: ${urlAssunto}. `;
    }

    document.querySelectorAll(".profile-btn").forEach((btn) => {
      btn.addEventListener("click", () => setQuoteProfile(btn.dataset.profile));
    });
    setQuoteProfile(state.quoteProfile);

    const validators = {
      qName: (v) => (v.trim().length >= 2 ? "" : "Informe seu nome completo."),
      qPhone: (v) => (v.replace(/\D/g, "").length >= 10 ? "" : "Informe um telefone ou WhatsApp com DDD (ex.: 11 99999-9999)."),
      qCity: (v) => (v.trim().length >= 3 ? "" : "Informe sua cidade e estado para localizar a revenda mais próxima.")
    };

    const validateField = (id) => {
      const input = document.getElementById(id);
      const errId = input?.getAttribute("aria-describedby");
      const errEl = errId ? document.getElementById(errId) : null;
      const msg = validators[id](input.value);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errEl) errEl.textContent = msg;
      return !msg;
    };

    Object.keys(validators).forEach((id) => {
      document.getElementById(id)?.addEventListener("blur", () => validateField(id));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const allValid = Object.keys(validators).map(validateField).every(Boolean);
      if (!allValid) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      const summary = [
        `Perfil: ${state.quoteProfile.toUpperCase()}`,
        `Nome: ${document.getElementById("qName").value.trim()}`,
        `Telefone: ${document.getElementById("qPhone").value.trim()}`,
        `Cidade/UF: ${document.getElementById("qCity").value.trim()}`,
        `Linha: ${document.getElementById("qModel").value}`,
        document.getElementById("qCompany").value.trim() ? `Empresa: ${document.getElementById("qCompany").value.trim()}` : "",
        document.getElementById("qNotes").value.trim() ? `Detalhes: ${document.getElementById("qNotes").value.trim()}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const successBox = document.getElementById("quoteSuccess");
      successBox.innerHTML = `
        <strong>Solicitação validada e pronta para envio!</strong>
        <p style="margin:6px 0 12px;">Neste protótipo interativo, a integração com o CRM / WhatsApp oficial da Ideia Glass recebe exatamente os dados abaixo:</p>
        <pre style="margin:0 0 12px;padding:10px;border-radius:8px;background:#fff;color:#0e1012;font-family:var(--font-mono);font-size:0.76rem;white-space:pre-wrap;">${summary}</pre>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-dark btn-sm" id="copySummaryBtn">Copiar Resumo</button>
          <a href="https://www.ideiaglass.com.br/precos/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Ir ao Formulário Oficial →</a>
        </div>
      `;
      successBox.classList.add("is-visible");
      showToast("Solicitação preparada com sucesso!");

      document.getElementById("copySummaryBtn")?.addEventListener("click", () => {
        navigator.clipboard?.writeText(summary);
        showToast("Resumo copiado para a área de transferência.");
      });
    });
  }

  function setQuoteProfile(profile) {
    const safeProfile = ["consumidor", "arquiteto", "vidraceiro"].includes(profile) ? profile : "consumidor";
    state.quoteProfile = safeProfile;
    document.querySelectorAll(".profile-btn").forEach((b) => {
      const active = b.dataset.profile === safeProfile;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    const notice = document.getElementById("quotePolicyNotice");
    const companyWrap = document.getElementById("qCompanyWrap");
    const companyLabel = document.getElementById("qCompanyLabel");
    const submitBtn = document.getElementById("quoteSubmitBtn");
    if (!notice || !submitBtn) return;

    if (safeProfile === "consumidor") {
      notice.textContent =
        "Transparência no atendimento: a Ideia Glass é fabricante dos kits e ferragens (não realiza instalação direta). Conectamos seu pedido às vidraçarias credenciadas mais próximas da sua região.";
      if (companyWrap) companyWrap.hidden = true;
      submitBtn.textContent = "Encontrar Revenda e Solicitar Orçamento";
    } else if (safeProfile === "arquiteto") {
      notice.textContent =
        "Canal Arquiteto Ideal: suporte consultivo para especificação de acabamentos, medidas de vão e agendamento no Espaço Lapidar com seu cliente.";
      if (companyWrap) companyWrap.hidden = false;
      if (companyLabel) companyLabel.textContent = "Escritório de Arquitetura / CAU (opcional)";
      submitBtn.textContent = "Solicitar Apoio Técnico de Especificação";
    } else {
      notice.textContent =
        "Canal B2B (Vidraceiro & Distribuidor): condições comerciais de fábrica, programa Vidraceiro Ideal, mostruários e peças de reposição.";
      if (companyWrap) companyWrap.hidden = false;
      if (companyLabel) companyLabel.textContent = "Nome da Vidraçaria / Distribuidora ou CNPJ";
      submitBtn.textContent = "Solicitar Tabela Comercial B2B";
    }
  }

  /* 11. Accessible Modal Manager */
  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeAllModals);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });
  }

  function openModal(modal) {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close")?.focus();
  }

  function closeAllModals() {
    document.querySelectorAll(".modal.is-open").forEach((m) => {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
    state.lastFocusedEl?.focus();
  }

  /* 12. Toast Feedback */
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
  }
})();
