/**
 * Apple Bento UI — Core Theme, Navigation, Popover, Toast & Chart Controller
 */

(function () {
  const THEME_KEY = 'app_theme';
  let donutChart = null;
  let trendChart = null;

  function getThemeTokens() {
    const isLight = document.documentElement.getAttribute('data-theme') !== 'dark';
    return {
      isLight,
      textPrimary: isLight ? '#1d1d1f' : '#f5f5f7',
      textMuted: isLight ? '#6e6e73' : '#86868b',
      gridLines: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)',
      donutBorder: isLight ? '#ffffff' : '#161617',
      tooltipBg: isLight ? 'rgba(255, 255, 255, 0.96)' : 'rgba(29, 29, 31, 0.96)',
      tooltipTitle: isLight ? '#1d1d1f' : '#f5f5f7',
      tooltipBody: isLight ? '#424245' : '#a1a1a6',
      tooltipBorder: isLight ? 'rgba(0, 0, 0, 0.10)' : 'rgba(255, 255, 255, 0.14)',
      fontFamily: "'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Inter', sans-serif"
    };
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    const dot = document.createElement('span');
    dot.className = 'status-dot';
    const text = document.createElement('span');
    text.textContent = String(message);
    toast.append(dot, text);
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  function renderSampleCharts() {
    if (typeof Chart === 'undefined') return;
    const t = getThemeTokens();

    const donutEl = document.getElementById('sampleDonutCanvas');
    if (donutEl) {
      if (donutChart) donutChart.destroy();
      donutChart = new Chart(donutEl, {
        type: 'doughnut',
        data: {
          labels: ['Category A', 'Category B', 'Category C', 'Category D'],
          datasets: [{
            data: [38, 26, 22, 14],
            backgroundColor: ['#34c759', '#0071e3', '#ff9f0a', '#af52de'],
            borderColor: t.donutBorder,
            borderWidth: 3,
            hoverOffset: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '72%',
          plugins: {
            legend: {
              position: 'right',
              labels: {
                color: t.textPrimary,
                usePointStyle: true,
                pointStyle: 'circle',
                font: { family: t.fontFamily, size: 12, weight: '500' },
                boxWidth: 10,
                padding: 14
              }
            },
            tooltip: {
              backgroundColor: t.tooltipBg,
              titleColor: t.tooltipTitle,
              bodyColor: t.tooltipBody,
              borderColor: t.tooltipBorder,
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10
            }
          }
        }
      });
    }

    const trendEl = document.getElementById('sampleTrendCanvas');
    if (trendEl) {
      if (trendChart) trendChart.destroy();
      const values = [3.9, 5.2, 4.0, 6.4, 3.6, 5.8, 4.1];
      const barColors = values.map(v =>
        v <= 4.1 ? 'rgba(16, 185, 129, 0.85)' :
        v <= 6.0 ? 'rgba(245, 158, 11, 0.85)' :
                   'rgba(239, 68, 68, 0.85)'
      );
      trendChart = new Chart(trendEl, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [
            {
              label: 'Daily Output',
              data: values,
              backgroundColor: barColors,
              borderRadius: 8,
              borderSkipped: false,
              barPercentage: 0.62,
              order: 2
            },
            {
              type: 'line',
              label: 'Target (4.1)',
              data: values.map(() => 4.1),
              borderColor: '#34c759',
              borderWidth: 2,
              borderDash: [5, 5],
              pointRadius: 0,
              fill: false,
              order: 1
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { color: t.gridLines, drawBorder: false },
              ticks: { color: t.textMuted, font: { family: t.fontFamily, size: 11 } }
            },
            y: {
              grid: { color: t.gridLines, drawBorder: false },
              ticks: { color: t.textMuted, font: { family: t.fontFamily, size: 11 } },
              suggestedMax: 8
            }
          },
          plugins: {
            legend: {
              position: 'top',
              labels: {
                color: t.textPrimary,
                usePointStyle: true,
                boxWidth: 10,
                font: { family: t.fontFamily, size: 11.5, weight: '500' }
              }
            },
            tooltip: {
              backgroundColor: t.tooltipBg,
              titleColor: t.tooltipTitle,
              bodyColor: t.tooltipBody,
              borderColor: t.tooltipBorder,
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10
            }
          }
        }
      });
    }
  }

  function init() {
    // 1. Theme toggle
    const themeBtn = document.getElementById('btnThemeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
        renderSampleCharts();
      });
    }

    // 2. Segmented navigation tabs
    const tabMap = {
      dashboard: 'tabDashboard',
      activity: 'tabActivity',
      analytics: 'tabAnalytics'
    };
    document.querySelectorAll('.nav-segment-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.tab;
        const targetId = tabMap[key];
        if (!targetId) return;
        document.querySelectorAll('.nav-segment-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));
        document.getElementById(targetId)?.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (donutChart) donutChart.resize();
        if (trendChart) trendChart.resize();
      });
    });

    // 3. Profile dropdown popover
    const profileBtn = document.getElementById('btnProfileMenu');
    const profileCard = document.getElementById('profileDropdownCard');
    if (profileBtn && profileCard) {
      profileBtn.addEventListener('click', e => {
        e.stopPropagation();
        profileCard.classList.toggle('active');
      });
      document.addEventListener('click', e => {
        if (!profileCard.contains(e.target) && !profileBtn.contains(e.target)) {
          profileCard.classList.remove('active');
        }
      });
    }

    // 4. Selectable MCQ cards
    document.querySelectorAll('.ql-mcq-btn').forEach(card => {
      card.addEventListener('click', () => {
        card.parentElement?.querySelectorAll('.ql-mcq-btn').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    // 5. Quick action toast demo
    document.getElementById('btnSampleAction')?.addEventListener('click', () => {
      showToast('Action recorded in Apple Bento UI');
    });

    renderSampleCharts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
