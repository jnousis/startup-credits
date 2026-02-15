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
  const langDropdown = document.getElementById('lang-dropdown');
  const langTrigger = langDropdown.querySelector('.lang-trigger');
  const langList = langDropdown.querySelector('.lang-list');

  // === INIT ===
  function init() {
    renderLangOptions();
    applyLanguage();
    renderFilterButtons();
    renderDealFilters();
    renderPerks();
    bindEvents();
  }

  // === RENDER LANGUAGE OPTIONS ===
  function renderLangOptions() {
    langList.innerHTML = I18N.LANGUAGES.map(l =>
      `<li class="lang-option" role="option" data-lang="${l.code}" aria-selected="${l.code === I18N.getLang()}">
        <span class="lang-option-flag">${l.flag}</span>
        <span class="lang-option-label">${l.label}</span>
      </li>`
    ).join('');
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

    // Language dropdown - update trigger to show current language
    const currentLang = I18N.LANGUAGES.find(l => l.code === I18N.getLang());
    if (currentLang) {
      langTrigger.querySelector('.lang-trigger-flag').textContent = currentLang.flag;
      langTrigger.querySelector('.lang-trigger-label').textContent = currentLang.label;
    }
    langList.querySelectorAll('.lang-option').forEach(opt => {
      opt.setAttribute('aria-selected', opt.dataset.lang === I18N.getLang());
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

    // Language dropdown - toggle open/close
    langTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langDropdown.classList.toggle('open');
      langTrigger.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        // Focus the current language option
        const current = langList.querySelector('[aria-selected="true"]');
        if (current) current.classList.add('focused');
      } else {
        langList.querySelectorAll('.lang-option').forEach(o => o.classList.remove('focused'));
      }
    });

    // Language dropdown - select language
    langList.addEventListener('click', (e) => {
      const option = e.target.closest('.lang-option');
      if (!option) return;
      const lang = option.dataset.lang;
      if (lang !== I18N.getLang()) {
        I18N.setLang(lang);
        applyLanguage();
        renderFilterButtons();
        renderDealFilters();
        renderPerks();
        updateActiveFilter(activeCategory);
      }
      langDropdown.classList.remove('open');
      langTrigger.setAttribute('aria-expanded', 'false');
      langList.querySelectorAll('.lang-option').forEach(o => o.classList.remove('focused'));
    });

    // Language dropdown - close on outside click
    document.addEventListener('click', (e) => {
      if (!langDropdown.contains(e.target)) {
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
        langList.querySelectorAll('.lang-option').forEach(o => o.classList.remove('focused'));
      }
    });

    // Language dropdown - keyboard navigation
    langDropdown.addEventListener('keydown', (e) => {
      const isOpen = langDropdown.classList.contains('open');
      const options = [...langList.querySelectorAll('.lang-option')];
      const focused = langList.querySelector('.lang-option.focused');
      let focusedIndex = focused ? options.indexOf(focused) : -1;

      if (e.key === 'Escape') {
        langDropdown.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
        options.forEach(o => o.classList.remove('focused'));
        langTrigger.focus();
        e.preventDefault();
        return;
      }

      if (!isOpen && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown')) {
        langDropdown.classList.add('open');
        langTrigger.setAttribute('aria-expanded', 'true');
        const current = langList.querySelector('[aria-selected="true"]');
        if (current) current.classList.add('focused');
        e.preventDefault();
        return;
      }

      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        options.forEach(o => o.classList.remove('focused'));
        focusedIndex = (focusedIndex + 1) % options.length;
        options[focusedIndex].classList.add('focused');
        options[focusedIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        options.forEach(o => o.classList.remove('focused'));
        focusedIndex = focusedIndex <= 0 ? options.length - 1 : focusedIndex - 1;
        options[focusedIndex].classList.add('focused');
        options[focusedIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (focused) focused.click();
      }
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
