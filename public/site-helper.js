// public/site-helper.js
(function() {
  'use strict';

  const CONFIG = {
    siteUrl: 'https://ayx-downloads.com',
    keyword: 'ayx',
    themeColor: '#3b82f6',
    badgeClass: 'helper-badge',
    cardClass: 'helper-card',
    tipClass: 'helper-tip'
  };

  const TIPS = [
    { text: '本工具仅提供页面美化，不收集任何用户信息。', icon: 'ℹ️' },
    { text: '所有交互均在前端完成，无需额外权限。', icon: '🔒' },
    { text: '如有问题，请访问官网获取帮助。', icon: '🌐' }
  ];

  const BADGES = [
    { label: '免费', color: '#10b981' },
    { label: '安全', color: '#6366f1' },
    { label: '官方', color: '#f59e0b' },
    { label: '推荐', color: '#ef4444' }
  ];

  function createStyle() {
    const style = document.createElement('style');
    style.textContent = `
      .${CONFIG.badgeClass} {
        display: inline-block;
        padding: 4px 10px;
        margin: 4px;
        border-radius: 12px;
        color: #fff;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.5px;
      }
      .${CONFIG.cardClass} {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        padding: 20px;
        margin: 16px 0;
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        transition: box-shadow 0.2s;
      }
      .${CONFIG.cardClass}:hover {
        box-shadow: 0 4px 16px rgba(0,0,0,0.08);
      }
      .${CONFIG.tipClass} {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 8px 0;
        border-bottom: 1px solid #e2e8f0;
        color: #334155;
        font-size: 14px;
        line-height: 1.5;
      }
      .${CONFIG.tipClass}:last-child {
        border-bottom: none;
      }
      .helper-link {
        color: ${CONFIG.themeColor};
        text-decoration: none;
        font-weight: 600;
        word-break: break-all;
      }
      .helper-link:hover {
        text-decoration: underline;
      }
      .helper-badge-container {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
      }
    `;
    document.head.appendChild(style);
  }

  function createTipsContainer() {
    const container = document.createElement('div');
    container.className = CONFIG.cardClass;
    container.setAttribute('aria-label', '页面提示卡片');

    const title = document.createElement('h3');
    title.textContent = '📋 使用说明';
    title.style.margin = '0 0 12px 0';
    title.style.fontSize = '18px';
    title.style.color = '#1e293b';
    container.appendChild(title);

    TIPS.forEach(tip => {
      const tipEl = document.createElement('div');
      tipEl.className = CONFIG.tipClass;
      tipEl.innerHTML = `<span>${tip.icon}</span><span>${tip.text}</span>`;
      container.appendChild(tipEl);
    });

    const linkEl = document.createElement('div');
    linkEl.style.marginTop = '12px';
    linkEl.style.fontSize = '13px';
    linkEl.style.color = '#64748b';
    linkEl.innerHTML = `了解更多：<a class="helper-link" href="${CONFIG.siteUrl}" target="_blank" rel="noopener noreferrer">${CONFIG.siteUrl}</a>`;
    container.appendChild(linkEl);

    return container;
  }

  function createBadgesContainer() {
    const container = document.createElement('div');
    container.className = CONFIG.cardClass;
    container.setAttribute('aria-label', '关键词徽章');

    const title = document.createElement('h3');
    title.textContent = '🏷️ 关键词：' + CONFIG.keyword;
    title.style.margin = '0 0 8px 0';
    title.style.fontSize = '18px';
    title.style.color = '#1e293b';
    container.appendChild(title);

    const badgeWrapper = document.createElement('div');
    badgeWrapper.className = 'helper-badge-container';

    BADGES.forEach(badge => {
      const span = document.createElement('span');
      span.className = CONFIG.badgeClass;
      span.style.backgroundColor = badge.color;
      span.textContent = badge.label + ' ' + CONFIG.keyword;
      badgeWrapper.appendChild(span);
    });

    container.appendChild(badgeWrapper);
    return container;
  }

  function createAccessNotice() {
    const notice = document.createElement('div');
    notice.className = CONFIG.cardClass;
    notice.setAttribute('role', 'alert');
    notice.style.backgroundColor = '#fffbeb';
    notice.style.borderColor = '#fde68a';

    const title = document.createElement('h4');
    title.textContent = '🔗 访问说明';
    title.style.margin = '0 0 8px 0';
    title.style.fontSize = '16px';
    title.style.color = '#92400e';
    notice.appendChild(title);

    const para = document.createElement('p');
    para.style.margin = '0';
    para.style.fontSize = '14px';
    para.style.color = '#78350f';
    para.innerHTML = `当前页面为辅助演示。官方下载地址：<a class="helper-link" href="${CONFIG.siteUrl}" target="_blank" rel="noopener noreferrer">${CONFIG.siteUrl}</a>。请认准来源，确保安全。`;
    notice.appendChild(para);

    return notice;
  }

  function init() {
    createStyle();

    const tipsCard = createTipsContainer();
    const badgesCard = createBadgesContainer();
    const accessCard = createAccessNotice();

    const target = document.body;
    if (!target) return;

    const wrapper = document.createElement('div');
    wrapper.style.maxWidth = '700px';
    wrapper.style.margin = '24px auto';
    wrapper.style.padding = '0 16px';

    wrapper.appendChild(tipsCard);
    wrapper.appendChild(badgesCard);
    wrapper.appendChild(accessCard);

    target.insertBefore(wrapper, target.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();