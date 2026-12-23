document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile Menu
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Architecture Blueprints
  const archData = {
    codeagent: {
      nodes: [
        { step: '01 / VISION & MEMORY', title: 'Input + Triple Memory', desc: 'Text or image (qwen2.5vl) recalls episodic & procedural memory.' },
        { step: '02 / RETRIEVAL', title: 'Hybrid RRF + FTS5', desc: 'Combines SQLite FTS5 BM25 + exact code grep across 34,704 chunks.' },
        { step: '03 / AGENTS', title: 'ReAct + Sub-Agents', desc: 'Parallel SpecialistSubAgents & isolated Python sandbox verification.' },
        { step: '04 / VERIFY', title: 'CRAG + Critic Score', desc: 'Query rewrite if insufficient; Critic assigns grounding score (0–1).' }
      ],
      caption: '<strong>CodeAgent:</strong> 47 PDFs (13,382 pages) &bull; SSE Browser UI &bull; HITL Approval &bull; OpenAI <code>/v1</code> API &bull; MCP Server &bull; Docker.'
    },
    videoraiq: {
      nodes: [
        { step: '01 / INGEST', title: 'RTSP Camera Streams', desc: 'Dedicated Windows Service captures live IP camera feeds.' },
        { step: '02 / TRANSCODE', title: 'FFmpeg Engine', desc: 'Real-time transcoding into web-compatible video formats.' },
        { step: '03 / STREAM', title: 'WebSockets', desc: 'Bidirectional low-latency streaming to React.js dashboard.' },
        { step: '04 / AI ALERTS', title: 'Computer Vision', desc: 'Real-time inference triggers instant threat alerts.' }
      ],
      caption: '<strong>VideoraIQ:</strong> C# Windows Service + FFmpeg + WebSockets + React.js + Computer Vision pipeline.'
    },
    socialx: {
      nodes: [
        { step: '01 / SYNC IN', title: 'Sheets & Airtable', desc: 'Bidirectional API sync pulls campaign data automatically.' },
        { step: '02 / QUEUE', title: 'SQLite & Threads', desc: 'Async multi-threaded scheduler handles high-volume tasks.' },
        { step: '03 / EXECUTE', title: 'WPF + Browser', desc: 'Multi-login automation across 9+ social networks.' },
        { step: '04 / REPORT', title: 'Live Status Sync', desc: 'Execution metrics written back to cloud sheets.' }
      ],
      caption: '<strong>SocialX:</strong> High-throughput WPF/Prism MVVM platform with 40% higher throughput &amp; 35% lower UI latency.'
    },
    altravera: {
      nodes: [
        { step: '01 / LAUNCH', title: 'Lightweight Stub', desc: 'Compact WPF installer (~50% smaller initial size).' },
        { step: '02 / FETCH', title: 'AWS S3 Payload', desc: 'Dynamic binary distribution fetched from AWS S3.' },
        { step: '03 / CONFIGURE', title: 'Win32 & Registry', desc: 'Automated Windows Registry keys & shortcuts setup.' },
        { step: '04 / CONNECT', title: 'Secure RDP Client', desc: 'Host-to-VM remote desktop connection ready.' }
      ],
      caption: '<strong>AltraVera:</strong> Custom C#/.NET Core WPF installer with dynamic AWS S3 distribution.'
    }
  };

  const archFlow = document.getElementById('arch-flow');
  const archCaption = document.getElementById('arch-caption');
  const archTabs = document.querySelectorAll('.tab-btn');

  function renderArch(key) {
    const d = archData[key];
    if (!d || !archFlow || !archCaption) return;
    archFlow.innerHTML = d.nodes
      .map(
        (n, i) => `
        <div class="arch-node">
          <span class="arch-step">${n.step}</span>
          <h4>${n.title}</h4>
          <p>${n.desc}</p>
        </div>
        ${i < d.nodes.length - 1 ? '<div class="arch-arrow">&rarr;</div>' : ''}
      `
      )
      .join('');
    archCaption.innerHTML = d.caption;
  }

  archTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      archTabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderArch(btn.dataset.arch);
    });
  });
  renderArch('codeagent');

  // Project Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projectCards.forEach((c) => {
        const cats = (c.dataset.category || '').split(' ');
        c.classList.toggle('hidden', f !== 'all' && !cats.includes(f));
      });
    });
  });

  // Project Details Modal
  const projectData = {
    codeagent: {
      date: '2026',
      badge: 'Agentic AI & CRAG',
      title: 'CodeAgent',
      subtitle: 'Autonomous Multi-Agent AI & Corrective RAG Coding Assistant',
      bullets: [
        'Engineered an end-to-end Multi-Agent AI assistant grounded in 47 GoalKicker programming PDFs (13,382 pages / 34,704 indexed chunks) using PyMuPDF and SQLite FTS5 with Reciprocal Rank Fusion (RRF).',
        'Built parallel SpecialistSubAgent delegation (ThreadPoolExecutor), a ReAct tool-use loop with an isolated Python subprocess sandbox, Corrective RAG (CRAG) evidence grading/query rewriting, and a Critic verifier scoring grounding (0.00–1.00).',
        'Implemented Multimodal Vision solving (qwen2.5vl:3b / Gemini), Triple Memory (working, episodic, procedural skill learning), HITL plan approval, real-time SSE Browser UI, OpenAI-compatible /v1 API, stdio MCP Server, and Docker deployment.'
      ],
      tags: ['Python', 'SQLite FTS5', 'Hybrid RRF', 'CRAG', 'ReAct', 'MCP Server', 'SSE', 'Ollama / Gemini / OpenAI', 'Docker']
    },
    altravera: {
      date: 'Sep 2025 – Oct 2025',
      badge: 'RDP & Installer',
      title: 'AltraVera',
      subtitle: 'Secure Remote Desktop (RDP) Client & Lightweight Installer',
      bullets: [
        'Led development of a custom lightweight WPF installer and launcher for an enterprise remote desktop client connecting host machines to virtual environments.',
        'Integrated dynamic AWS S3 binary distribution and automated Windows Registry configuration, reducing initial installer size.'
      ],
      tags: ['C#', '.NET Core', 'WPF', 'AWS S3', 'Secure RDP Protocol', 'Win32 & Registry APIs']
    },
    socialx: {
      date: 'Jun 2025 – Sep 2025',
      badge: 'Automation Platform',
      title: 'SocialX',
      subtitle: 'Social Media Automation & Campaign Management Platform',
      bullets: [
        'Architected a high-throughput WPF automation platform managing concurrent multi-account campaigns across 9+ social networks (Facebook, Instagram, Twitter/X, LinkedIn, YouTube, Quora, Pinterest, Reddit, Tumblr).',
        'Engineered asynchronous multi-threaded schedulers and local SQLite queues for high-volume concurrent execution without UI blocking.',
        'Integrated bidirectional Google Sheets and Airtable APIs for automated data sync alongside multi-login browser automation.'
      ],
      tags: ['C#', '.NET Core', 'WPF', 'Prism', 'MVVM', 'SQLite', 'Multi-threading', 'Google Sheets API', 'Airtable API']
    },
    videoraiq: {
      date: 'Apr 2025 – May 2025',
      badge: 'AI & Vision',
      title: 'VideoraIQ',
      subtitle: 'AI-Powered Real-Time Video Surveillance Platform',
      bullets: [
        'Engineered a dedicated Windows Service and custom installer to capture live RTSP camera streams and transcode them into web-compatible video formats using FFmpeg.',
        'Built bidirectional WebSocket channels streaming live feeds to a React.js dashboard and integrated real-time computer vision threat alert pipelines with AI teams.'
      ],
      tags: ['C#', 'WPF', 'Windows Services', 'React.js', 'WebSockets', 'RTSP', 'FFmpeg', 'Computer Vision']
    },
    socinator: {
      date: 'Dec 2024 – Mar 2025',
      badge: 'Enterprise Suite',
      title: 'Socinator',
      subtitle: 'Enterprise Multi-Account Social Automation Suite',
      bullets: [
        'Re-architected the desktop automation core using modular WPF and Prism MVVM and upgraded runtime from .NET Framework 4.6 to 4.8.1, increasing application stability by 25%.',
        'Implemented resilient HTTP request pipelines with cookie/session management, request throttling, proxy rotation, and indexed SQLite schemas.'
      ],
      tags: ['C#', '.NET Framework 4.8.1', 'WPF', 'Prism', 'MVVM', 'SQLite', 'Multi-threading', 'HTTP Client']
    },
    powerbrowser: {
      date: 'Jan 2024 – Feb 2024',
      badge: 'Deployment Suite',
      title: 'Power Browser Installer',
      subtitle: 'Custom Application Deployment Suite',
      bullets: [
        'Developed a lightweight WPF installer for Power Browser, reducing installer package size by ~50% compared to standard Chrome installers and lowering system I/O load.'
      ],
      tags: ['C#', '.NET Core', 'WPF', 'AWS S3 / Cloud CDN', 'Windows APIs']
    },
    kamh: {
      date: 'Sep 2023 – Nov 2023',
      badge: 'Analytics Engine',
      title: 'KAMH-Console',
      subtitle: 'Instagram Automation & Analytics Engine',
      bullets: [
        'Upgraded .NET runtime and refactored SQL Server queries for a 25% performance improvement while maintaining stability across upstream Instagram API updates.'
      ],
      tags: ['C#', '.NET', 'Microsoft SQL Server', 'REST API Integration']
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  function openModal(key) {
    const d = projectData[key];
    if (!d || !modal) return;
    document.getElementById('modal-date').textContent = d.date;
    document.getElementById('modal-badge').textContent = d.badge;
    document.getElementById('modal-title').textContent = d.title;
    document.getElementById('modal-subtitle').textContent = d.subtitle;
    document.getElementById('modal-bullets').innerHTML = d.bullets.map((b) => `<li>${b}</li>`).join('');
    document.getElementById('modal-tags').innerHTML = d.tags.map((t) => `<span>${t}</span>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  projectCards.forEach((c) => c.addEventListener('click', () => openModal(c.dataset.project)));
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // Copy & Toast
  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Contact Form
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const msg = document.getElementById('sender-message').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:rahmatullaha845@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening email client...');
      form.reset();
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Active nav highlight
  const sections = document.querySelectorAll('main section[id]');
  const anchors = document.querySelectorAll('.nav-links a');
  window.addEventListener(
    'scroll',
    () => {
      let current = '';
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 130) current = s.getAttribute('id') || '';
      });
      anchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
    },
    { passive: true }
  );
});
