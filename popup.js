// OpenClaw Control UI - Popup Script

class OpenClawControl {
  constructor() {
    this.defaultServerUrl = 'http://localhost:8080';
    this.init();
  }

  async init() {
    await this.loadSettings();
    this.bindEvents();
    this.checkStatus();
  }

  async loadSettings() {
    const result = await chrome.storage.local.get(['serverUrl', 'apiKey']);
    document.getElementById('serverUrl').value = result.serverUrl || this.defaultServerUrl;
    document.getElementById('apiKey').value = result.apiKey || '';
  }

  async saveSettings() {
    const serverUrl = document.getElementById('serverUrl').value.trim() || this.defaultServerUrl;
    const apiKey = document.getElementById('apiKey').value.trim();

    await chrome.storage.local.set({ serverUrl, apiKey });
    this.showToast('设置已保存');
    this.checkStatus();
  }

  bindEvents() {
    document.getElementById('saveBtn').addEventListener('click', () => this.saveSettings());
    document.getElementById('refreshBtn').addEventListener('click', () => this.checkStatus());
    document.getElementById('openDashboard').addEventListener('click', () => this.openDashboard());
  }

  async checkStatus() {
    const indicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    const result = await chrome.storage.local.get(['serverUrl']);
    const serverUrl = result.serverUrl || this.defaultServerUrl;

    indicator.className = 'status-indicator';
    statusText.textContent = '检测中...';

    try {
      const response = await fetch(`${serverUrl}/v1/models`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(3000)
      });

      if (response.ok) {
        indicator.classList.add('online');
        statusText.textContent = '已连接';
      } else {
        indicator.classList.add('offline');
        statusText.textContent = '连接失败';
      }
    } catch (error) {
      indicator.classList.add('offline');
      statusText.textContent = '无法连接';
    }
  }

  openDashboard() {
    chrome.storage.local.get(['serverUrl'], (result) => {
      const serverUrl = result.serverUrl || this.defaultServerUrl;
      chrome.tabs.create({ url: serverUrl });
    });
  }

  showToast(message, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  new OpenClawControl();
});