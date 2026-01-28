const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10kb' }));
app.use(bodyParser.urlencoded({ limit: '10kb', extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Input validation helper
const validateInput = (input, maxLength = 1000) => {
  if (typeof input !== 'string') return false;
  if (input.length > maxLength) return false;
  return true;
};

// Sanitize input
const sanitizeInput = (str) => {
  return str.trim().replace(/[<>]/g, '');
};

// ========== CARD DATA MODEL (SAO MVP - Blue Color) ==========
// Structure is generic; data is work-specific only
// Now includes multiple cost variants of same character for realistic TCG experience
// Based on competitive SAO UA TCG tournament structures
const cards = [
  // ========== KIRITO VARIANTS (Multiple Cost Versions) ==========
  {
    id: 'sao-kirito-v1',
    name_zh: '黑衣的劍士·桐人',
    name_en: 'Kirito, Swordsman in Black',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Finisher',
    power_window: 'Late',
    cost: 1,
    power: 2000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-kirito-v1-9388.jpg',
    effect_zh: '出場時：若你場上有另1張SAO角色，本回合+500。',
    effect_en: 'On play: If you control another SAO character, +500 this turn.',
    notes_zh: '基礎版本',
    notes_en: 'Base version'
  },
  {
    id: 'sao-kirito-v2',
    name_zh: '黑衣的劍士·桐人',
    name_en: 'Kirito, Swordsman in Black',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Finisher',
    power_window: 'Mid',
    cost: 3,
    power: 3000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-kirito-v2-9389.jpg',
    effect_zh: '出場時：若你場上有2張以上SAO角色，本回合+1000。',
    effect_en: 'On play: If you control 2+ SAO characters, +1000 this turn.',
    notes_zh: '中期版本',
    notes_en: 'Mid-game version'
  },
  {
    id: 'sao-kirito-v3',
    name_zh: '黑衣的劍士·桐人',
    name_en: 'Kirito, Swordsman in Black',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Finisher',
    power_window: 'Late',
    cost: 4,
    power: 4000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-kirito-v3-9390.jpg',
    effect_zh: '出場時：若你場上有3張以上SAO角色，本回合+1500並可追加攻擊1次。',
    effect_en: 'On play: If you control 3+ SAO characters, +1500 this turn and may attack one additional time.',
    notes_zh: '終結版本',
    notes_en: 'Finisher version'
  },
  {
    id: 'sao-kirito-v4',
    name_zh: '黑衣的劍士·桐人',
    name_en: 'Kirito, Swordsman in Black',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Finisher',
    power_window: 'Late',
    cost: 5,
    power: 4000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-kirito-v4-9391.jpg',
    effect_zh: '出場時：若你場上有4張以上SAO角色，本回合+2000並可追加攻擊2次。',
    effect_en: 'On play: If you control 4+ SAO characters, +2000 this turn and may attack twice more.',
    notes_zh: '強勢版本',
    notes_en: 'Powerhouse version'
  },

  // ========== ASUNA VARIANTS (Multiple Cost Versions) ==========
  {
    id: 'sao-asuna-v1',
    name_zh: '劍之舞·亞絲娜',
    name_en: 'Asuna, Dance of Swords',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Engine',
    power_window: 'Early',
    cost: 2,
    power: 2500,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-asuna-v1-9392.jpg',
    effect_zh: '出場時：抽1；若你控制另一張SAO角色，額外+500本回合。',
    effect_en: 'On play: Draw 1; if you control another SAO character, +500 this turn.',
    notes_zh: '快速版本',
    notes_en: 'Quick version'
  },
  {
    id: 'sao-asuna-v2',
    name_zh: '劍之舞·亞絲娜',
    name_en: 'Asuna, Dance of Swords',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Engine',
    power_window: 'Mid',
    cost: 3,
    power: 3000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-asuna-v2-9393.jpg',
    effect_zh: '出場時：抽1；場上有3張以上SAO角色時再抽1。',
    effect_en: 'On play: Draw 1; if you control 3+ SAO characters, draw 1 more.',
    notes_zh: '中期版本',
    notes_en: 'Mid-game version'
  },
  {
    id: 'sao-asuna-v3',
    name_zh: '劍之舞·亞絲娜',
    name_en: 'Asuna, Dance of Swords',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Finisher',
    power_window: 'Late',
    cost: 4,
    power: 4000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-asuna-v3-9394.jpg',
    effect_zh: '攻擊命中時：選擇1張事件卡置入手牌；若本回合已使用事件，再追加+1000。',
    effect_en: 'On hit: Add 1 event from discard to hand; if an event was used this turn, +1000 extra.',
    notes_zh: '終結版本',
    notes_en: 'Finisher version'
  },

  // ========== YUI VARIANTS ==========
  {
    id: 'sao-yui-v1',
    name_zh: '妖精的祝福·尤基',
    name_en: 'Yui, Fairy Blessing',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Enabler',
    power_window: 'Early',
    cost: 0,
    power: 1500,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-yui-v1-9395.jpg',
    effect_zh: '行動：檢視牌庫上2張，選1加入手牌，其餘置入底。',
    effect_en: 'Action: Look at top 2 cards, add 1 to hand, put the rest on bottom.',
    notes_zh: '找牌版本',
    notes_en: 'Selection version'
  },
  {
    id: 'sao-yui-v2',
    name_zh: '妖精的祝福·尤基',
    name_en: 'Yui, Fairy Blessing',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Engine',
    power_window: 'Early',
    cost: 0,
    power: 4000,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-yui-v2-9396.jpg',
    effect_zh: '出場時：抽1；回合開始時若場上有3張以上SAO角色，再抽1。',
    effect_en: 'On play: Draw 1; at turn start if you control 3+ SAO characters, draw 1 more.',
    notes_zh: '增強版本',
    notes_en: 'Enhanced version'
  },

  // ========== NEW EVENT CARDS ==========
  {
    id: 'sao-asuna-sandwich',
    name_zh: '亞絲娜的便當',
    name_en: "Asuna's Sandwich",
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Event',
    role: 'Engine',
    power_window: 'Early',
    cost: 2,
    power: 0,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-asuna-sandwich-9397.jpg',
    effect_zh: '本回合獲得1點額外資源；你控制SAO角色時再抽1。',
    effect_en: 'Gain 1 extra resource this turn; draw 1 if you control an SAO character.',
    notes_zh: '資源回復',
    notes_en: 'Resource recovery'
  },
  {
    id: 'sao-starburst-stream',
    name_zh: '星爆氣流斬',
    name_en: 'Starburst Stream',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Event',
    role: 'Tech',
    power_window: 'Mid',
    cost: 3,
    power: 0,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-starburst-stream-9398.jpg',
    effect_zh: '選擇對手1張角色退場；若該角色cost3+，改為無法被防止的退場。',
    effect_en: 'Choose 1 opposing character and remove it; if cost 3+, removal cannot be prevented.',
    notes_zh: '終極招式',
    notes_en: 'Ultimate move'
  },

  // ========== ORIGINAL SUPPORT CARDS (Kept for compatibility) ==========
  {
    id: 'sao-sinon-sniper',
    name_zh: '狙擊手·詩乃',
    name_en: 'Sinon, Sniper',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Tech',
    power_window: 'Mid',
    cost: 3,
    power: 2800,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-sinon-sniper-9399.jpg',
    effect_zh: '行動：選擇對手1張cost3以上角色，橫置並使其於下回合無法攻擊。',
    effect_en: 'Action: Choose an opponent character cost 3+; rest it.',
    notes_zh: '控制角色',
    notes_en: 'Control character'
  },
  {
    id: 'sao-leafa-support',
    name_zh: '精靈的助攻·莉法',
    name_en: 'Leafa, Fairy Support',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Engine',
    power_window: 'Mid',
    cost: 2,
    power: 2200,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-leafa-support-9400.jpg',
    effect_zh: '出場時：抽1；若你控制另一張SAO角色，額外+500本回合。',
    effect_en: 'On play: Draw 1; +500 if you control another SAO character.',
    notes_zh: '資源引擎',
    notes_en: 'Resource engine'
  },
  {
    id: 'sao-klein-rush',
    name_zh: '衝鋒·克萊因',
    name_en: 'Klein, Rush Attack',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Enabler',
    power_window: 'Early',
    cost: 2,
    power: 1900,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-klein-rush-9401.jpg',
    effect_zh: '出場時：本回合你的其他SAO角色+500；若本回合攻擊2次以上，再抽1。',
    effect_en: 'On play: Other SAO characters get +500 this turn; draw 1 if you attack 2+ times.',
    notes_zh: '團隊啟動器',
    notes_en: 'Team enabler'
  },
  {
    id: 'sao-silica-heal',
    name_zh: '治療補助·希莉卡',
    name_en: 'Silica, Healing Support',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Character',
    role: 'Enabler',
    power_window: 'Early',
    cost: 1,
    power: 1500,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-silica-heal-9402.jpg',
    effect_zh: '出場時：恢復1點生命；若你生命高於對手，抽1。',
    effect_en: 'On play: Recover 1 life; draw 1 if your life is higher.',
    notes_zh: '續航支援',
    notes_en: 'Sustain support'
  },

  // ========== EVENT CARDS ==========
  {
    id: 'sao-asuna-sandwich',
    name_zh: "亞絲娜的三明治",
    name_en: "Asuna's Sandwich",
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Event',
    role: 'Engine',
    power_window: 'Mid',
    cost: 4,
    power: 0,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-asuna-sandwich-9404.jpg',
    effect_zh: '使用時：若你場上BP3000以下的朋友前線在場，以選擇者所選擇的方式以其為選擇者所選擇的方式移除。將此卡置入棄卡堆。取代此卡，選擇你的1張支援角色，其於此回合得+3000。',
    effect_en: 'Use: If you control a character with BP 3000 or less, remove it. Choose 1 of your support characters; it gets +3000 this turn.',
    notes_zh: '事件支援',
    notes_en: 'Event support'
  },
  {
    id: 'sao-starburst-stream',
    name_zh: '星爆氣流斬',
    name_en: 'Starburst Stream',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Event',
    role: 'Tech',
    power_window: 'Late',
    cost: 4,
    power: 0,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-starburst-stream-9405.jpg',
    effect_zh: '使用時：選擇對方1張BP3000以下的角色，並且將其移除。若對方之前線在場角色的總BP是3000以上時，代替你的損傷-500。',
    effect_en: 'Use: Choose 1 opposing character with BP 3000 or less and remove it. Your damage -500 if opponent has 3000+ total BP.',
    notes_zh: '移除事件',
    notes_en: 'Removal event'
  },

  // ========== FIELD CARDS ==========
  {
    id: 'sao-aincrad-field',
    name_zh: '艾恩葛朗特-第1層',
    name_en: 'Aincrad - Floor 1',
    work_tag: 'SAO',
    color: 'Blue',
    card_type: 'Field',
    role: 'Tech',
    power_window: 'Early',
    cost: 0,
    power: 0,
    image_url: 'https://images.cardsrealm.com/images/cardsrealm/0/original/sword-art-online-aincrad-field-9403.jpg',
    effect_zh: '場地：你的首張SAO角色每回合cost-1；回合開始時占領方抽1後棄1。',
    effect_en: 'Field: Your first SAO character each turn costs -1; draw 1 then discard 1 at turn start.',
    notes_zh: '場地效果',
    notes_en: 'Field effect'
  }
];



// TODO: OPM, JJK 等作品將在此插入新卡牌
// const opmCards = [...]
// const jjkCards = [...]

// ========== DECK ARCHETYPE DATA ==========
// Decks are based on competitive SAO UA TCG tournament structures
const deckArchetypes = [
  {
    id: 'sao-kirito-asuna-tempo',
    name_zh: 'Kirito-Asuna 快攻',
    name_en: 'Kirito-Asuna Rush Tempo',
    work_tag: 'SAO',
    description_zh: '以 Kirito 和 Asuna 為核心，配合多個成本版本構建快速節奏牌組。',
    description_en: 'Kirito-Asuna focused deck with multiple cost variants for flexible tempo.',
    win_condition: '【勝利條件】使用 Kirito 的 4 個版本提供逐步升級的威脅，Asuna 的多個成本版本作為資源與終結支援，最後由 Yui 的變體提供持續加速和尋找。',
    core_cards: [
      // Kirito variants - 4 copies each
      'sao-kirito-v1', 'sao-kirito-v1', 'sao-kirito-v1', 'sao-kirito-v1',
      'sao-kirito-v2', 'sao-kirito-v2', 'sao-kirito-v2', 'sao-kirito-v2',
      'sao-kirito-v3', 'sao-kirito-v3', 'sao-kirito-v3', 'sao-kirito-v3',
      'sao-kirito-v4', 'sao-kirito-v4', 'sao-kirito-v4', 'sao-kirito-v4',
      // Asuna variants - mixed quantities
      'sao-asuna-v1', 'sao-asuna-v1', 'sao-asuna-v1', 'sao-asuna-v1',
      'sao-asuna-v2', 'sao-asuna-v2', 'sao-asuna-v2',
      'sao-asuna-v3', 'sao-asuna-v3',
      // Yui variants - 4 copies each
      'sao-yui-v1', 'sao-yui-v1', 'sao-yui-v1', 'sao-yui-v1',
      'sao-yui-v2', 'sao-yui-v2', 'sao-yui-v2', 'sao-yui-v2',
      // Event cards - 4 copies each
      'sao-asuna-sandwich', 'sao-asuna-sandwich', 'sao-asuna-sandwich', 'sao-asuna-sandwich',
      'sao-starburst-stream', 'sao-starburst-stream', 'sao-starburst-stream', 'sao-starburst-stream'
    ],
    deck_ratio: {
      'Kirito 版本': '16張',
      'Asuna 版本': '9張',
      'Yui 版本': '8張',
      '事件卡': '8張'
    },
    worst_matchups: ['高移除控制', '快速燒傷'],
    risk_profile: '【風險分析】初期依賴低成本啟動；高成本卡遺留手中易導致手牌堵塞；依賴正確的版本排序進行升級。',
    sample_ratio: { Kirito: 16, Asuna: 9, Yui: 8, Event: 8 }
  }
];

// Service status
let serviceStatus = {
  status: 'running',
  uptime: 0,
  timestamp: new Date().toISOString()
};

// Update uptime every second
setInterval(() => {
  serviceStatus.uptime += 1;
  serviceStatus.timestamp = new Date().toISOString();
}, 1000);

// API Routes

// GET /api/cards - Get all cards with optional filtering
app.get('/api/cards', (req, res) => {
  try {
    const { color, role, power_window, work_tag, card_type } = req.query;
    
    let filteredCards = cards;
    
    if (color) {
      filteredCards = filteredCards.filter(c => c.color === color);
    }
    if (role) {
      filteredCards = filteredCards.filter(c => c.role === role);
    }
    if (power_window) {
      filteredCards = filteredCards.filter(c => c.power_window === power_window);
    }
    if (work_tag) {
      filteredCards = filteredCards.filter(c => c.work_tag === work_tag);
    }
    if (card_type) {
      filteredCards = filteredCards.filter(c => c.card_type === card_type);
    }
    
    res.json({
      success: true,
      count: filteredCards.length,
      data: filteredCards
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching cards',
      message: error.message
    });
  }
});

// GET /api/cards/:id - Get specific card details
app.get('/api/cards/:id', (req, res) => {
  try {
    const card = cards.find(c => c.id === req.params.id);
    
    if (!card) {
      return res.status(404).json({
        success: false,
        error: 'Card not found'
      });
    }
    
    res.json({
      success: true,
      data: card
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching card'
    });
  }
});

// GET /api/decks - Get all deck archetypes
app.get('/api/decks', (req, res) => {
  try {
    const { work_tag } = req.query;
    
    let filteredDecks = deckArchetypes;
    if (work_tag) {
      filteredDecks = filteredDecks.filter(d => d.work_tag === work_tag);
    }
    
    res.json({
      success: true,
      count: filteredDecks.length,
      data: filteredDecks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching decks'
    });
  }
});

// GET /api/decks/:id - Get specific deck details with card details
app.get('/api/decks/:id', (req, res) => {
  try {
    const deck = deckArchetypes.find(d => d.id === req.params.id);
    
    if (!deck) {
      return res.status(404).json({
        success: false,
        error: 'Deck not found'
      });
    }
    
    // Enrich with card details
    const enrichedDeck = {
      ...deck,
      card_details: {
        Engine: deck.core_cards.Engine.map(id => cards.find(c => c.id === id)),
        Enabler: deck.core_cards.Enabler.map(id => cards.find(c => c.id === id)),
        Finisher: deck.core_cards.Finisher.map(id => cards.find(c => c.id === id)),
        Tech: deck.core_cards.Tech.map(id => cards.find(c => c.id === id))
      }
    };
    
    res.json({
      success: true,
      data: enrichedDeck
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Error fetching deck'
    });
  }
});

// GET /api/metadata - Get game metadata (colors, roles, power windows)
app.get('/api/metadata', (req, res) => {
  res.json({
    success: true,
    data: {
      colors: ['Blue', 'Yellow', 'Red', 'Green', 'Purple'],
      card_types: ['Character', 'Event', 'Field'],
      roles: ['Engine', 'Enabler', 'Finisher', 'Tech', 'Filler'],
      power_windows: ['Early', 'Mid', 'Late'],
      works: ['SAO']
      // TODO: 未來新增 OPM, JJK 時在此擴展
    }
  });
});

// GET /api/status - Check service status
app.get('/api/status', (req, res) => {
  res.json({
    success: true,
    data: serviceStatus
  });
});

// GET / - Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🌐 Server running on all interfaces at port ${PORT}`);
  console.log(`📱 Desktop: http://localhost:${PORT}`);
  console.log(`📱 Mobile/Network: http://192.168.1.123:${PORT}\n`);
});
