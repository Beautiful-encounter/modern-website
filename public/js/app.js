// ========== LANGUAGE MANAGEMENT ==========
const I18N = {
  en: {
    loading: 'Loading...',
    all: '-- All --'
  },
  zh: {
    loading: '載入中...',
    all: '-- 全部 --'
  }
};

let currentLanguage = localStorage.getItem('language') || 'en';
let cardsData = [];
let decksData = [];

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  initializeLanguage();
  setupNavigation();
  loadGameData();
  setupEventListeners();
  goToPage('home');
});

function initializeLanguage() {
  setLanguage(currentLanguage);
}

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);

  const langBtn = document.getElementById('langBtn');
  langBtn.textContent = lang === 'en' ? '🌍 中文' : '🌍 EN';

  // Update all data-en/data-zh elements
  document.querySelectorAll('[data-en][data-zh]').forEach(element => {
    const text = lang === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-zh');
    
    if (element.tagName === 'OPTION') {
      element.textContent = text;
    } else if (element.tagName === 'LABEL') {
      element.textContent = text;
    } else if (element.tagName === 'BUTTON' && element.className.includes('btn')) {
      element.textContent = text;
    } else if (!['INPUT', 'SELECT'].includes(element.tagName)) {
      element.textContent = text;
    }
  });

  // Refresh current page content
  const activePage = document.querySelector('.page.active');
  if (activePage) {
    const pageId = activePage.id;
    if (pageId === 'page-cards') loadCardsPage();
    if (pageId === 'page-decks') loadDecksPage();
  }
}

function toggleLanguage() {
  setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
}

// ========== NAVIGATION SYSTEM ==========
function setupNavigation() {
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      goToPage(page);
    });
  });

  document.getElementById('langBtn').addEventListener('click', toggleLanguage);
}

function goToPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  // Show target page
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) {
    targetPage.classList.add('active');
    
    // Load page content
    if (pageName === 'cards') {
      loadCardsPage();
    } else if (pageName === 'decks') {
      loadDecksPage();
    } else if (pageName === 'beginner') {
      loadBeginnerPage();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
  }
}

// ========== DATA LOADING ==========
async function loadGameData() {
  try {
    // Load cards
    const cardsRes = await fetch('/api/cards?work_tag=SAO');
    const cardsResult = await cardsRes.json();
    if (cardsResult.success) {
      cardsData = cardsResult.data;
    }

    // Load decks
    const decksRes = await fetch('/api/decks?work_tag=SAO');
    const decksResult = await decksRes.json();
    if (decksResult.success) {
      decksData = decksResult.data;
    }
  } catch (error) {
    console.error('Error loading game data:', error);
  }
}

// ========== CARD DATABASE PAGE ==========
function loadCardsPage() {
  filterCards();
}

function filterCards() {
  const cardTypeFilter = document.getElementById('cardTypeFilter').value;
  const powerWindowFilter = document.getElementById('powerWindowFilter').value;

  let filtered = cardsData;

  if (cardTypeFilter) {
    filtered = filtered.filter(c => c.card_type === cardTypeFilter);
  }
  if (powerWindowFilter) {
    filtered = filtered.filter(c => c.power_window === powerWindowFilter);
  }

  displayCards(filtered);
}

function displayCards(cards) {
  const grid = document.getElementById('cardsGrid');
  grid.innerHTML = '';

  if (cards.length === 0) {
    const msg = currentLanguage === 'en' ? 'No cards found' : '未找到卡牌';
    grid.innerHTML = `<p>${msg}</p>`;
    return;
  }

  cards.forEach(card => {
    const cardTypeLabel = currentLanguage === 'en' 
      ? (card.card_type === 'Character' ? 'Character' : card.card_type === 'Event' ? 'Event' : 'Field')
      : (card.card_type === 'Character' ? '角色卡' : card.card_type === 'Event' ? '事件卡' : '場地卡');

    const effectText = currentLanguage === 'en'
      ? (card.effect_en || card.effect_zh || card.dependency_en || card.dependency_zh || card.dependency || '')
      : (card.effect_zh || card.effect_en || card.dependency_zh || card.dependency_en || card.dependency || '');
    
    const cardEl = document.createElement('div');
    cardEl.className = 'card-item';
    cardEl.innerHTML = `
      <div class="card-header">
        <div class="card-name">${currentLanguage === 'en' ? card.name_en : card.name_zh}</div>
        <div class="card-role">${cardTypeLabel}</div>
      </div>
      <div class="card-stats">
        <div class="stat"><strong>Cost:</strong> ${card.cost}</div>
        <div class="stat"><strong>Power:</strong> ${card.power}</div>
        <div class="stat"><strong>Window:</strong> ${card.power_window}</div>
      </div>
      <div class="card-description">
        <p><strong>${currentLanguage === 'en' ? 'Effect:' : '效果：'}</strong></p>
        <p>${effectText}</p>
      </div>
      <button class="btn btn-sm" onclick="showCardDetail('${card.id}')">
        ${currentLanguage === 'en' ? 'Details' : '詳情'}
      </button>
    `;
    grid.appendChild(cardEl);
  });
}

function resetCardFilters() {
  document.getElementById('cardTypeFilter').value = '';
  document.getElementById('powerWindowFilter').value = '';
  filterCards();
}

function showCardDetail(cardId) {
  const card = cardsData.find(c => c.id === cardId);
  if (!card) return;

  const cardTypeLabel = currentLanguage === 'en' 
    ? (card.card_type === 'Character' ? 'Character Card' : card.card_type === 'Event' ? 'Event Card' : 'Field Card')
    : (card.card_type === 'Character' ? '角色卡' : card.card_type === 'Event' ? '事件卡' : '場地卡');

  const effectText = currentLanguage === 'en'
    ? (card.effect_en || card.effect_zh || '')
    : (card.effect_zh || card.effect_en || '');
  const dependencyText = currentLanguage === 'en'
    ? (card.dependency_en || card.dependency_zh || card.dependency || '')
    : (card.dependency_zh || card.dependency_en || card.dependency || '');
  const failureText = currentLanguage === 'en'
    ? (card.failure_mode_en || card.failure_mode_zh || card.failure_mode || '')
    : (card.failure_mode_zh || card.failure_mode_en || card.failure_mode || '');
  const notesText = currentLanguage === 'en'
    ? (card.notes_en || card.notes_zh || card.notes || '')
    : (card.notes_zh || card.notes_en || card.notes || '');

  const requiredEnergyLabel = currentLanguage === 'en' ? 'Required Energy' : '必要エナジー';
  const apLabel = currentLanguage === 'en' ? 'AP Cost' : '消費AP';
  const cardTypeShort = currentLanguage === 'en'
    ? (card.card_type === 'Character' ? 'Character' : card.card_type === 'Event' ? 'Event' : 'Field')
    : (card.card_type === 'Character' ? 'キャラクター' : card.card_type === 'Event' ? 'イベント' : 'フィールド');
  const powerLabel = currentLanguage === 'en' ? 'BP' : 'BP';
  const windowLabel = currentLanguage === 'en' ? 'Power Window' : '威力時段';
  const roleLabel = currentLanguage === 'en' ? 'Tactical Role' : '戰術角色';
  const triggerLabel = currentLanguage === 'en' ? 'Trigger' : 'トリガー';

  const modalContent = document.getElementById('cardDetail');
  modalContent.innerHTML = `
    <div class="card-detail-layout">
      <div class="card-visual">
        <div class="card-frame">
          <div class="card-cost-badge">${card.cost}</div>
          ${card.image_url ? `<img src="${card.image_url}" alt="${currentLanguage === 'en' ? card.name_en : card.name_zh}" class="card-image" style="width: 100%; border-radius: 0.5rem; margin-bottom: 1rem;">` : `<div class="card-image-placeholder">
            <div class="card-image-name">${currentLanguage === 'en' ? card.name_en : card.name_zh}</div>
            <div class="card-image-sub">${cardTypeShort} · ${card.work_tag}</div>
          </div>`}
          <div class="card-power-badge">${powerLabel} ${card.power}</div>
          <div class="card-trigger-badge">${triggerLabel}</div>
        </div>
      </div>
      <div class="card-meta-panel">
        <div class="card-header-bar">
          <div class="card-title">${currentLanguage === 'en' ? card.name_en : card.name_zh}</div>
          <div class="card-type-chip">${cardTypeLabel}</div>
        </div>
        <div class="card-meta-grid">
          <div class="meta-box">
            <div class="meta-label">${requiredEnergyLabel}</div>
            <div class="meta-value">${card.cost}</div>
          </div>
          <div class="meta-box">
            <div class="meta-label">${apLabel}</div>
            <div class="meta-value">-</div>
          </div>
          <div class="meta-box">
            <div class="meta-label">${currentLanguage === 'en' ? 'Card Type' : 'カード種類'}</div>
            <div class="meta-value">${cardTypeShort}</div>
          </div>
          <div class="meta-box">
            <div class="meta-label">${powerLabel}</div>
            <div class="meta-value">${card.power}</div>
          </div>
          <div class="meta-box">
            <div class="meta-label">${windowLabel}</div>
            <div class="meta-value">${card.power_window}</div>
          </div>
          <div class="meta-box">
            <div class="meta-label">${roleLabel}</div>
            <div class="meta-value">${card.role}</div>
          </div>
        </div>

        <div class="effect-block">
          <div class="effect-label">${currentLanguage === 'en' ? 'Effect' : '効果'}</div>
          <p class="effect-text">${effectText}</p>
        </div>
        <div class="note-block">
          <div class="note-row">
            <span class="note-label">${currentLanguage === 'en' ? 'Dependency' : '依賴條件'}</span>
            <span class="note-text">${dependencyText}</span>
          </div>
          <div class="note-row">
            <span class="note-label">${currentLanguage === 'en' ? 'Failure Mode' : '失效情況'}</span>
            <span class="note-text">${failureText}</span>
          </div>
          <div class="note-row">
            <span class="note-label">${currentLanguage === 'en' ? 'Tactical Notes' : '戰術說明'}</span>
            <span class="note-text">${notesText}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('cardModal').style.display = 'block';
}

function closeCardModal() {
  document.getElementById('cardModal').style.display = 'none';
}

// ========== DECK ARCHETYPES PAGE ==========
function loadDecksPage() {
  const decksList = document.getElementById('decksList');
  decksList.innerHTML = '';

  if (decksData.length === 0) {
    const msg = currentLanguage === 'en' ? 'No decks available' : '無可用套牌';
    decksList.innerHTML = `<p>${msg}</p>`;
    return;
  }

  decksData.forEach(deck => {
    const deckCard = document.createElement('div');
    deckCard.className = 'deck-card';
    deckCard.innerHTML = `
      <h2>${currentLanguage === 'en' ? deck.name_en : deck.name_zh}</h2>
      <p class="win-condition"><strong>${currentLanguage === 'en' ? 'Win Condition:' : '勝利條件：'}</strong></p>
      <p>${deck.win_condition}</p>
      <p class="risk-note"><strong>${currentLanguage === 'en' ? 'Risk Profile:' : '風險評估：'}</strong></p>
      <p>${deck.risk_profile}</p>
      <button class="btn btn-primary" onclick="showDeckDetail('${deck.id}')">
        ${currentLanguage === 'en' ? 'View Full Deck' : '查看完整套牌'}
      </button>
    `;
    decksList.appendChild(deckCard);
  });
}

function showDeckDetail(deckId) {
  const deck = decksData.find(d => d.id === deckId);
  if (!deck) return;

  const modalContent = document.getElementById('deckDetail');
  
  // Build core cards HTML with card grid
  let coreCardsHTML = '';
  if (Array.isArray(deck.core_cards)) {
    // Count occurrences of each card
    const cardCounts = {};
    deck.core_cards.forEach(id => {
      cardCounts[id] = (cardCounts[id] || 0) + 1;
    });

    // Group cards by type
    const cardsByType = {
      'CHARACTER': [],
      'EVENT': [],
      'FIELD': []
    };

    Object.entries(cardCounts).forEach(([cardId, count]) => {
      const card = cardsData.find(c => c.id === cardId);
      if (card) {
        const type = card.card_type || 'CHARACTER';
        cardsByType[type].push({ card, count, cardId });
      }
    });

    // Build HTML for each type
    Object.entries(cardsByType).forEach(([type, cards]) => {
      if (cards.length === 0) return;

      coreCardsHTML += `<div class="deck-section">
        <h3>${type}</h3>
        <div class="card-grid">
          ${cards.map(({ card, count, cardId }) => `
            <div class="deck-card-item" onclick="showCardDetail('${cardId}')">
              ${card.image_url ? `<img src="${card.image_url}" alt="${currentLanguage === 'en' ? card.name_en : card.name_zh}" class="deck-card-image">` : `<div class="card-image-placeholder">No Image</div>`}
              <div class="card-count-badge">${count}x</div>
              <div class="deck-card-name">${currentLanguage === 'en' ? card.name_en : card.name_zh}</div>
              <div class="deck-card-cost">Cost: ${card.cost} | Power: ${card.power}</div>
            </div>
          `).join('')}
        </div>
      </div>`;
    });
  } else {
    Object.entries(deck.core_cards).forEach(([role, cardIds]) => {
      coreCardsHTML += `<div class="role-group">
        <h4>${role}</h4>
        <ul>
          ${cardIds.map(id => {
            const card = cardsData.find(c => c.id === id);
            return card ? `<li>${currentLanguage === 'en' ? card.name_en : card.name_zh}</li>` : '';
          }).join('')}
        </ul>
      </div>`;
    });
  }

  modalContent.innerHTML = `
    <h2>${currentLanguage === 'en' ? deck.name_en : deck.name_zh}</h2>
    
    <section class="deck-section">
      <h3>${currentLanguage === 'en' ? 'Win Condition' : '勝利條件'}</h3>
      <p>${deck.win_condition}</p>
    </section>

    <section class="deck-section">
      <h3>${currentLanguage === 'en' ? 'Core Cards by Role' : '按角色分類的核心卡牌'}</h3>
      <div class="core-cards-grid">
        ${coreCardsHTML}
      </div>
    </section>

    <section class="deck-section">
      <h3>${currentLanguage === 'en' ? 'Worst Matchups' : '最差配對'}</h3>
      <p>${deck.worst_matchups.join(', ')}</p>
    </section>

    <section class="deck-section">
      <h3>${currentLanguage === 'en' ? 'Risk Profile' : '風險評估'}</h3>
      <p>${deck.risk_profile}</p>
    </section>

    <section class="deck-section">
      <h3>${currentLanguage === 'en' ? 'Sample Deck Ratio' : '樣本套牌比例'}</h3>
      <ul>
        ${Object.entries(deck.sample_ratio).map(([role, count]) => 
          `<li>${role}: ${count}</li>`
        ).join('')}
      </ul>
    </section>
  `;

  document.getElementById('deckModal').style.display = 'block';
}

function closeDeckModal() {
  document.getElementById('deckModal').style.display = 'none';
}

// ========== BEGINNER PAGE ==========
function loadBeginnerPage() {
  // Load stage 1 recommended cards
  const stage1 = cardsData.filter(c => c.role === 'Engine' || c.role === 'Enabler');
  
  const stage1Container = document.getElementById('stage1Cards');
  stage1Container.innerHTML = '';
  stage1.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = 'mini-card';
    cardEl.innerHTML = `
      <div>${currentLanguage === 'en' ? card.name_en : card.name_zh}</div>
      <small>${card.role}</small>
    `;
    stage1Container.appendChild(cardEl);
  });
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
  // Close modals when clicking outside
  window.addEventListener('click', (e) => {
    const cardModal = document.getElementById('cardModal');
    const deckModal = document.getElementById('deckModal');
    
    if (e.target === cardModal) cardModal.style.display = 'none';
    if (e.target === deckModal) deckModal.style.display = 'none';
  });

  // Keyboard close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('cardModal').style.display = 'none';
      document.getElementById('deckModal').style.display = 'none';
    }
  });
}
