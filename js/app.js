(() => {
  'use strict';

  // === STATE ===
  let activeCategory = 'all';
  let activeDealTypes = new Set();
  let searchQuery = '';

  // === DOM REFS ===
  const perksContainer = document.getElementById('perks-container');
  const searchInput = document.getElementById('search-input');
  const filterButtonsContainer = document.getElementById('filter-buttons');
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');
  const downloadBtn = document.getElementById('download-pdf');
  const clearSearchBtn = document.getElementById('clear-search');
  const langToggle = document.getElementById('lang-toggle');

  // === INIT ===
  function init() {
    applyLanguage();
    renderFilterButtons();
    renderDealFilters();
    renderPerks();
    bindEvents();
  }

  // === APPLY LANGUAGE TO STATIC DOM ===
  function applyLanguage() {
    document.documentElement.lang = I18N.getLang();

    // Header
    document.getElementById('site-title').textContent = I18N.ui('siteTitle');
    document.getElementById('site-subtitle').innerHTML = I18N.ui('siteSubtitle');
    document.getElementById('print-meta').innerHTML = I18N.ui('printMeta');

    // Toolbar
    searchInput.placeholder = I18N.ui('searchPlaceholder');
    searchInput.setAttribute('aria-label', I18N.ui('searchAriaLabel'));
    downloadBtn.setAttribute('aria-label', I18N.ui('downloadAriaLabel'));
    document.getElementById('download-text').textContent = I18N.ui('downloadText');

    // Filter "All" button
    document.getElementById('filter-all').textContent = I18N.ui('filterAll');

    // Empty state
    document.getElementById('empty-text').textContent = I18N.ui('emptyState');
    clearSearchBtn.textContent = I18N.ui('clearFilters');

    // Footer
    document.getElementById('footer-updated').textContent = I18N.ui('footerUpdated');
    document.getElementById('footer-source').textContent = I18N.ui('footerSource');
    document.getElementById('footer-print').textContent = I18N.ui('footerPrint');
    document.getElementById('footer-copyright').innerHTML = I18N.ui('footerCopyright');
    const contributeEl = document.getElementById('footer-contribute');
    if (contributeEl) contributeEl.firstChild.textContent = I18N.ui('footerContribute') + ' ';

    // Language toggle - highlight active flag
    langToggle.querySelectorAll('.lang-flag').forEach(f => {
      const isActive = f.dataset.lang === I18N.getLang();
      f.classList.toggle('active', isActive);
      f.setAttribute('aria-checked', isActive);
    });
  }

  // === RENDER FILTER BUTTONS ===
  function renderFilterButtons() {
    filterButtonsContainer.innerHTML = CATEGORIES.map(cat =>
      `<button class="filter-btn" data-category="${cat.id}" aria-pressed="false">${I18N.categoryName(cat.id)}</button>`
    ).join('');
  }

  // === RENDER DEAL FILTERS ===
  function renderDealFilters() {
    document.getElementById('deal-credits').textContent = I18N.ui('dealCredits');
    document.getElementById('deal-free').textContent = I18N.ui('dealFree');
    document.getElementById('deal-discount').textContent = I18N.ui('dealDiscount');

    document.querySelectorAll('.filter-btn--deal').forEach(btn => {
      const isActive = activeDealTypes.has(btn.dataset.deal);
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  // === RENDER PERKS ===
  function renderPerks() {
    const filtered = getFilteredPerks();

    if (filtered.length === 0) {
      perksContainer.innerHTML = '';
      emptyState.classList.remove('hidden');
      resultsCount.textContent = I18N.ui('resultsCount')(0);
      return;
    }

    emptyState.classList.add('hidden');
    resultsCount.textContent = I18N.ui('resultsCount')(filtered.length);

    const grouped = groupByCategory(filtered);

    perksContainer.innerHTML = CATEGORIES
      .filter(cat => grouped[cat.id] && grouped[cat.id].length > 0)
      .map(cat => `
        <section class="category-section" data-category="${cat.id}">
          <h2 class="category-heading" data-cat="${cat.id}">
            ${I18N.categoryName(cat.id)}
            <span class="category-count">${grouped[cat.id].length}</span>
          </h2>
          <div class="category-grid">
            ${grouped[cat.id].map(renderCard).join('')}
          </div>
        </section>
      `).join('');
  }

  // === RENDER CARD ===
  function renderCard(perk) {
    const program = I18N.perkField(perk.id, 'program') || perk.program;
    const value = I18N.perkField(perk.id, 'value') || perk.value;
    const description = I18N.perkField(perk.id, 'description') || perk.description;
    const requirements = I18N.perkField(perk.id, 'requirements') || perk.requirements;

    return `
      <article class="perk-card">
        <span class="perk-card__company">${perk.company}</span>
        <h3 class="perk-card__program">
          <a href="${perk.applyUrl}" class="perk-card__program-link" target="_blank" rel="noopener">${program}</a>
        </h3>
        <div class="perk-card__value">${value}</div>
        <p class="perk-card__description">${description}</p>
        ${requirements ? `<p class="perk-card__requirements">${requirements}</p>` : ''}
        <a href="${perk.applyUrl}" class="perk-card__apply no-print" target="_blank" rel="noopener">
          ${I18N.ui('applyBtn')} <span aria-hidden="true">&rarr;</span>
        </a>
      </article>
    `;
  }

  // === FILTERING ===
  function getFilteredPerks() {
    return PERKS.filter(perk => {
      const matchesCategory = activeCategory === 'all' || perk.category === activeCategory;
      const matchesDeal = activeDealTypes.size === 0 || activeDealTypes.has(perk.dealType);

      if (searchQuery === '') return matchesCategory && matchesDeal;

      const program = (I18N.perkField(perk.id, 'program') || perk.program).toLowerCase();
      const company = perk.company.toLowerCase();
      const description = (I18N.perkField(perk.id, 'description') || perk.description).toLowerCase();
      const value = (I18N.perkField(perk.id, 'value') || perk.value).toLowerCase();

      const matchesSearch = program.includes(searchQuery) ||
        company.includes(searchQuery) ||
        description.includes(searchQuery) ||
        value.includes(searchQuery);

      return matchesCategory && matchesDeal && matchesSearch;
    });
  }

  function groupByCategory(perks) {
    return perks.reduce((acc, perk) => {
      if (!acc[perk.category]) acc[perk.category] = [];
      acc[perk.category].push(perk);
      return acc;
    }, {});
  }

  // === UPDATE ACTIVE FILTER BUTTON ===
  function updateActiveFilter(categoryId) {
    document.querySelectorAll('.filter-btn:not(.filter-btn--deal)').forEach(btn => {
      const isActive = btn.dataset.category === categoryId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  // === EVENTS ===
  function bindEvents() {
    // Debounced search
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderPerks();
      }, 200);
    });

    // Category filter (event delegation)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn || btn.classList.contains('filter-btn--deal')) return;
      activeCategory = btn.dataset.category;
      updateActiveFilter(activeCategory);
      renderPerks();
    });

    // Deal-type filter (event delegation)
    document.getElementById('deal-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn--deal');
      if (!btn) return;
      const deal = btn.dataset.deal;
      if (activeDealTypes.has(deal)) {
        activeDealTypes.delete(deal);
      } else {
        activeDealTypes.add(deal);
      }
      renderDealFilters();
      renderPerks();
    });

    // Language toggle - click individual flags
    langToggle.addEventListener('click', (e) => {
      const flag = e.target.closest('.lang-flag');
      if (!flag || flag.dataset.lang === I18N.getLang()) return;
      I18N.setLang(flag.dataset.lang);
      applyLanguage();
      renderFilterButtons();
      renderDealFilters();
      renderPerks();
      updateActiveFilter(activeCategory);
    });

    // PDF download
    downloadBtn.addEventListener('click', () => {
      // Save current state
      const prevCategory = activeCategory;
      const prevDealTypes = new Set(activeDealTypes);
      const prevSearch = searchQuery;
      const prevInputVal = searchInput.value;

      // Reset to show all
      activeCategory = 'all';
      activeDealTypes.clear();
      searchQuery = '';
      searchInput.value = '';
      updateActiveFilter('all');
      renderDealFilters();
      renderPerks();

      // Print after DOM update
      requestAnimationFrame(() => {
        window.print();

        // Restore previous state
        activeCategory = prevCategory;
        activeDealTypes = prevDealTypes;
        searchQuery = prevSearch;
        searchInput.value = prevInputVal;
        updateActiveFilter(prevCategory);
        renderDealFilters();
        renderPerks();
      });
    });

    // Clear search button (in empty state)
    clearSearchBtn.addEventListener('click', () => {
      activeCategory = 'all';
      activeDealTypes.clear();
      searchQuery = '';
      searchInput.value = '';
      updateActiveFilter('all');
      renderDealFilters();
      renderPerks();
      searchInput.focus();
    });

    // Keyboard: Escape clears search
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        searchQuery = '';
        renderPerks();
        searchInput.blur();
      }
    });
  }

  // === GO ===
  document.addEventListener('DOMContentLoaded', init);
})();
