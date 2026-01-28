// Language Management
const I18N = {
  en: {
    selectPlaceholder: '-- Select --',
    loading: 'Loading integrations...',
    connecting: 'Connecting...',
    connected: 'Connected!',
    error: 'Error connecting'
  },
  zh: {
    selectPlaceholder: '-- 選擇 --',
    loading: '載入整合中...',
    connecting: '連接中...',
    connected: '已連接！',
    error: '連接錯誤'
  }
};

let currentLanguage = localStorage.getItem('language') || 'en';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeLanguage();
  loadIntegrations();
  checkServiceStatus();
  setupEventListeners();
  setInterval(checkServiceStatus, 5000);
});

function initializeLanguage() {
  setLanguage(currentLanguage);
}

function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('language', lang);

  // Update button
  const langBtn = document.getElementById('langBtn');
  if (lang === 'en') {
    langBtn.textContent = '🌍 中文';
  } else {
    langBtn.textContent = '🌍 EN';
  }

  // Update all data attributes
  document.querySelectorAll('[data-en][data-zh]').forEach(element => {
    const text = lang === 'en' ? element.getAttribute('data-en') : element.getAttribute('data-zh');
    
    if (element.tagName === 'INPUT' || element.tagName === 'BUTTON' || element.tagName === 'LABEL') {
      element.setAttribute('placeholder', text);
      if (element.tagName === 'BUTTON' || element.tagName === 'LABEL') {
        element.textContent = text;
      }
    } else if (element.tagName === 'SELECT') {
      // Keep select as is, update options in loadIntegrations
    } else {
      element.textContent = text;
    }
  });
}

function toggleLanguage() {
  setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
}

// Event Listeners
function setupEventListeners() {
  document.getElementById('langBtn').addEventListener('click', toggleLanguage);
  document.getElementById('ctaBtn').addEventListener('click', () => {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('connectBtn').addEventListener('click', connectToService);
}

// API Integration
async function loadIntegrations() {
  try {
    const response = await fetch('/api/integrations');
    const result = await response.json();

    if (result.success) {
      displayIntegrations(result.data);
      populateServiceSelect(result.data);
    }
  } catch (error) {
    console.error('Error loading integrations:', error);
  }
}

function displayIntegrations(integrations) {
  const grid = document.getElementById('integrationsGrid');
  grid.innerHTML = '';

  integrations.forEach(integration => {
    const item = document.createElement('div');
    item.className = 'integration-item';
    item.innerHTML = `
      <div class="integration-category">${integration.category}</div>
      <div class="integration-name">${integration.name}</div>
      <div class="integration-description">${integration.description}</div>
    `;
    grid.appendChild(item);
  });
}

function populateServiceSelect(integrations) {
  const select = document.getElementById('serviceSelect');
  
  // Keep the first option
  while (select.options.length > 1) {
    select.remove(1);
  }

  integrations.forEach(integration => {
    const option = document.createElement('option');
    option.value = integration.name;
    option.textContent = integration.name;
    select.appendChild(option);
  });
}

async function connectToService() {
  const serviceSelect = document.getElementById('serviceSelect');
  const service = serviceSelect.value;

  if (!service) {
    alert(currentLanguage === 'en' ? 'Please select a service' : '請選擇服務');
    return;
  }

  const connectBtn = document.getElementById('connectBtn');
  const resultDiv = document.getElementById('connectResult');
  
  connectBtn.disabled = true;
  connectBtn.textContent = I18N[currentLanguage].connecting;

  try {
    const response = await fetch('/api/connect', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        service: service,
        config: { timestamp: new Date().toISOString() }
      })
    });

    const result = await response.json();

    resultDiv.classList.add('show');
    
    if (result.success) {
      resultDiv.classList.remove('error');
      resultDiv.classList.add('success');
      resultDiv.innerHTML = `
        <h3>✓ ${I18N[currentLanguage].connected}</h3>
        <p><strong>${currentLanguage === 'en' ? 'Service:' : '服務：'}</strong> ${result.data.service.name}</p>
        <p><strong>${currentLanguage === 'en' ? 'Status:' : '狀態：'}</strong> ${result.data.status}</p>
        <p><strong>${currentLanguage === 'en' ? 'Connected at:' : '連接時間：'}</strong> ${new Date(result.data.connectionTime).toLocaleString()}</p>
      `;
    } else {
      resultDiv.classList.remove('success');
      resultDiv.classList.add('error');
      resultDiv.innerHTML = `
        <h3>✗ ${I18N[currentLanguage].error}</h3>
        <p>${result.error}</p>
      `;
    }
  } catch (error) {
    resultDiv.classList.add('show', 'error');
    resultDiv.classList.remove('success');
    resultDiv.innerHTML = `
      <h3>✗ ${I18N[currentLanguage].error}</h3>
      <p>${error.message}</p>
    `;
  } finally {
    connectBtn.disabled = false;
    connectBtn.textContent = currentLanguage === 'en' ? 'Connect' : '連接';
  }
}

async function checkServiceStatus() {
  try {
    const response = await fetch('/api/status');
    const result = await response.json();

    if (result.success) {
      const statusElement = document.getElementById('serviceStatus');
      const uptimeElement = document.getElementById('uptime');
      
      statusElement.textContent = result.data.status === 'running' ? 
        (currentLanguage === 'en' ? '🟢 Running' : '🟢 運行中') : 
        (currentLanguage === 'en' ? '🔴 Offline' : '🔴 離線');
      
      uptimeElement.textContent = result.data.uptime;
    }
  } catch (error) {
    console.error('Error checking service status:', error);
  }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});
