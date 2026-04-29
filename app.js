/**
 * ============================================================
 *  app.js — Panduan Teknis Monitoring Fasilitas IT
 *  Handles: navigation, mobile sidebar, active states
 * ============================================================
 */

(function () {
  'use strict';

  /* ── DOM references ───────────────────────────────────── */
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const hamburger = document.getElementById('hamburger');
  const topbarTitle = document.getElementById('topbar-title');
  const allTopics = document.querySelectorAll('.topic');
  const allNavItems = document.querySelectorAll('.nav-item[data-topic]');

  /* ── Topic metadata (title shown in mobile topbar) ────── */
  const topicMeta = {
    home: '📋 Panduan IT',
    'suhu-ac': '🌡️ Suhu & AC',
    'listrik-ups': '⚡ Listrik & UPS',
    'led-server': '🖥️ LED & Status Server',
    'storage-nas': '💾 Storage & NAS',
    'komputer-umum': '💻 Komputer Umum',
    jaringan: '🌐 Jaringan',
    keamanan: '🔐 Keamanan',
    'apar-k3': '🧯 APAR & K3',
    'smart-disk': '🔍 SMART Disk',
    'utilisasi-server': '📊 Utilisasi Server',
    backup: '🗄️ Backup',
    'patch-os': '🔄 Patch & Update',
    'firewall-log': '🛡️ Firewall & Log',
    vulnerability: '🕵️ Vulnerability',
    drp: '🚨 DRP',
    sla: '📋 SLA',
    'deep-freeze': '❄️ Deep Freeze',
  };

  /* ── Wrap every <table> in a scroll container ──────────── */
  document.querySelectorAll('table').forEach(function (tbl) {
    if (tbl.parentElement.classList.contains('table-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    tbl.parentNode.insertBefore(wrap, tbl);
    wrap.appendChild(tbl);
  });

  /* ── Show a topic ─────────────────────────────────────── */
  function showTopic(id) {
    /* hide all */
    allTopics.forEach(function (t) {
      t.classList.remove('active');
    });
    allNavItems.forEach(function (n) {
      n.classList.remove('active');
    });

    /* show target */
    var target = document.getElementById(id);
    if (!target) return;
    target.classList.add('active');

    /* highlight nav */
    allNavItems.forEach(function (n) {
      if (n.dataset.topic === id) n.classList.add('active');
    });

    /* update mobile topbar title */
    if (topbarTitle) {
      topbarTitle.textContent = topicMeta[id] || '📋 Panduan IT';
    }

    /* scroll to top */
    window.scrollTo({ top: 0, behavior: 'instant' });

    /* close sidebar on mobile after navigation */
    closeSidebar();
  }

  /* ── Sidebar open / close ─────────────────────────────── */
  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('visible');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; /* prevent background scroll */
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
  }

  /* ── Event: hamburger button ──────────────────────────── */
  if (hamburger) {
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleSidebar();
    });
  }

  /* ── Event: overlay click → close ────────────────────── */
  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  /* ── Event: Escape key → close ───────────────────────── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  /* ── Event: nav item clicks ───────────────────────────── */
  allNavItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var id = this.dataset.topic;
      if (id) showTopic(id);
    });
  });

  /* ── Event: home-card clicks ──────────────────────────── */
  document.querySelectorAll('.home-card[data-topic]').forEach(function (card) {
    card.addEventListener('click', function () {
      var id = this.dataset.topic;
      if (id) showTopic(id);
    });
  });

  /* ── Resize: close sidebar if resizing to desktop ─────── */
  var mq = window.matchMedia('(min-width: 769px)');
  mq.addEventListener('change', function (e) {
    if (e.matches) closeSidebar();
  });

  /* ── Init: show home on load ──────────────────────────── */
  showTopic('home');
})();
