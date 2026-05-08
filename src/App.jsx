import { useState, useRef, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,300;1,400&family=Instrument+Serif:ital@0;1&display=swap');`;

const getCSS = (dark) => `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: ${dark ? '#0e0f13' : '#f7f8fc'};
    --bg2: ${dark ? '#16181f' : '#ffffff'};
    --bg3: ${dark ? '#1e2028' : '#f0f1f6'};
    --surface: ${dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)'};
    --surface2: ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.055)'};
    --border: ${dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.09)'};
    --border2: ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.14)'};
    --text: ${dark ? '#f2f3f7' : '#111318'};
    --text2: ${dark ? 'rgba(242,243,247,0.55)' : 'rgba(17,19,24,0.5)'};
    --text3: ${dark ? 'rgba(242,243,247,0.35)' : 'rgba(17,19,24,0.35)'};
    --blue: #2563eb;
    --blue-l: #3b82f6;
    --blue-dim: ${dark ? 'rgba(37,99,235,0.18)' : 'rgba(37,99,235,0.1)'};
    --teal: #0d9488;
    --teal-dim: ${dark ? 'rgba(13,148,136,0.15)' : 'rgba(13,148,136,0.1)'};
    --amber: #d97706;
    --amber-dim: ${dark ? 'rgba(217,119,6,0.15)' : 'rgba(217,119,6,0.1)'};
    --rose: #e11d48;
    --green: #059669;
    --green-dim: ${dark ? 'rgba(5,150,105,0.15)' : 'rgba(5,150,105,0.1)'};
    --font-display: 'Plus Jakarta Sans', sans-serif;
    --font-serif: 'Instrument Serif', Georgia, serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --radius: 10px;
    --radius-lg: 14px;
    --radius-xl: 20px;
    --shadow: ${dark ? '0 4px 24px rgba(0,0,0,0.5)' : '0 4px 24px rgba(0,0,0,0.1)'};
  }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); line-height: 1.6; min-height: 100vh; overflow-x: hidden; font-size: 14px; }
  ::selection { background: var(--blue); color: #fff; }
  ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: var(--bg); } ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }
  .app { display: flex; min-height: 100vh; flex-direction: column; }

  /* NAV */
  .nav { position: sticky; top: 0; z-index: 100; background: ${dark ? 'rgba(14,15,19,0.88)' : 'rgba(247,248,252,0.88)'}; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid var(--border); height: 60px; display: flex; align-items: center; padding: 0 24px; gap: 0; justify-content: center; }
  .nav-logo { font-family: var(--font-display); font-weight: 800; font-size: 18px; color: var(--text); cursor: pointer; display: flex; align-items: center; gap: 6px; letter-spacing: -0.03em; white-space: nowrap; margin-right: auto; flex-shrink: 0; }
  .logo-mark { width: 24px; height: 24px; background: var(--blue); border-radius: 7px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .logo-mark svg { display: block; }
  .nav-links { display: flex; gap: 6px; flex: 1; justify-content: center; }
  .nav-link { background: none; border: none; color: var(--text2); font-family: var(--font-body); font-size: 13.5px; padding: 6px 13px; border-radius: 8px; cursor: pointer; transition: all 0.18s; font-weight: 500; white-space: nowrap; }
  .nav-link:hover { color: var(--text); background: var(--surface2); }
  .nav-link.active { color: var(--blue); background: var(--blue-dim); }
  .nav-actions { display: flex; gap: 8px; margin-left: auto; align-items: center; flex-shrink: 0; }
  .theme-btn { background: var(--surface); border: 1px solid var(--border2); color: var(--text2); width: 34px; height: 34px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 15px; transition: all 0.2s; flex-shrink: 0; }
  .theme-btn:hover { background: var(--surface2); color: var(--text); }
  .badge-pill { background: var(--blue); color: #fff; border-radius: 99px; padding: 1px 6px; font-size: 10px; font-weight: 700; margin-left: 4px; vertical-align: middle; }

  /* BUTTONS */
  .btn { border: none; border-radius: var(--radius); cursor: pointer; font-family: var(--font-body); font-weight: 600; transition: all 0.18s; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; }
  .btn-ghost { background: var(--surface); border: 1px solid var(--border2); color: var(--text); padding: 8px 16px; }
  .btn-ghost:hover { background: var(--surface2); }
  .btn-primary { background: var(--blue); color: #fff; padding: 8px 18px; letter-spacing: -0.01em; }
  .btn-primary:hover { background: var(--blue-l); transform: translateY(-1px); }
  .btn-primary:active { transform: scale(0.98); }
  .btn-lg { padding: 13px 28px; font-size: 15px; border-radius: var(--radius-lg); }
  .btn-outline { background: transparent; border: 1px solid var(--border2); color: var(--text); padding: 8px 16px; }
  .btn-outline:hover { border-color: var(--blue); color: var(--blue); }
  .btn-danger { background: transparent; border: 1px solid rgba(225,29,72,0.3); color: var(--rose); padding: 6px 14px; font-size: 12px; }
  .btn-danger:hover { background: rgba(225,29,72,0.08); }

  /* PAGE */
  .page { flex: 1; }

  /* HERO */
  .hero { padding: 64px 24px 48px; text-align: center; position: relative; overflow: hidden; }
  .hero::before { content:''; position:absolute; inset:0; background: ${dark ? 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)' : 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.08) 0%, transparent 70%)'}; pointer-events:none; }
  .hero-inner { position: relative; z-index: 1; max-width: 760px; margin: 0 auto; }
  .hero-eyebrow { display: inline-flex; align-items: center; gap: 6px; background: var(--blue-dim); border: 1px solid rgba(37,99,235,0.25); border-radius: 99px; padding: 4px 14px 4px 10px; font-size: 12px; color: var(--blue-l); margin-bottom: 24px; font-weight: 600; animation: fadeUp 0.5s ease both; }
  .live-dot { width: 6px; height: 6px; background: var(--green); border-radius: 50%; animation: blink 2s infinite; flex-shrink: 0; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }
  .hero h1 { font-family: var(--font-display); font-size: clamp(38px, 5.5vw, 64px); font-weight: 800; line-height: 1.06; letter-spacing: -0.04em; margin-bottom: 18px; animation: fadeUp 0.55s ease 0.08s both; }
  .hero h1 em { font-style: italic; font-family: var(--font-serif); color: var(--blue-l); font-weight: 400; }
  .hero-sub { font-size: 16px; color: var(--text2); max-width: 460px; margin: 0 auto 36px; font-weight: 400; line-height: 1.65; animation: fadeUp 0.55s ease 0.15s both; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }

  .search-bar { background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--radius-xl); padding: 6px; display: flex; align-items: center; gap: 4px; animation: fadeUp 0.55s ease 0.22s both; box-shadow: var(--shadow); max-width: 620px; margin: 0 auto 16px; }
  .search-field { display: flex; align-items: center; gap: 8px; padding: 8px 14px; flex: 1; }
  .search-field svg { opacity: 0.35; flex-shrink: 0; }
  .search-input { background: none; border: none; color: var(--text); font-family: var(--font-body); font-size: 14px; outline: none; width: 100%; }
  .search-input::placeholder { color: var(--text3); }
  .search-sep { width: 1px; height: 28px; background: var(--border2); flex-shrink: 0; }
  .search-go { background: var(--blue); color: #fff; border: none; border-radius: 13px; padding: 10px 22px; font-family: var(--font-body); font-weight: 600; font-size: 14px; cursor: pointer; white-space: nowrap; transition: all 0.18s; flex-shrink: 0; }
  .search-go:hover { background: var(--blue-l); }
  .search-chips { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; animation: fadeUp 0.55s ease 0.28s both; }
  .chip { background: var(--bg2); border: 1px solid var(--border2); border-radius: 99px; padding: 5px 14px; font-size: 12px; color: var(--text2); cursor: pointer; transition: all 0.18s; font-weight: 500; }
  .chip:hover { border-color: var(--blue); color: var(--blue); background: var(--blue-dim); }

  /* STATS */
  .stats-bar { display: flex; justify-content: center; gap: 0; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
  .stat-item { text-align: center; padding: 24px 48px; border-right: 1px solid var(--border); }
  .stat-item:last-child { border-right: none; }
  .stat-num { font-family: var(--font-display); font-size: 26px; font-weight: 800; letter-spacing: -0.04em; color: var(--text); }
  .stat-lbl { font-size: 11.5px; color: var(--text2); margin-top: 2px; letter-spacing: 0.04em; font-weight: 500; }

  /* SECTION */
  .section { padding: 32px 24px; max-width: 1180px; margin: 0 auto; width: 100%; }
  .section-hd { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 24px; }
  .section-title { font-family: var(--font-display); font-size: 20px; font-weight: 800; letter-spacing: -0.03em; }
  .section-link { font-size: 12.5px; color: var(--blue-l); cursor: pointer; background: none; border: none; font-family: var(--font-body); font-weight: 600; }
  .section-link:hover { text-decoration: underline; }

  /* CAT GRID */
  .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
  .cat-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px 14px 16px; text-align: center; cursor: pointer; transition: all 0.2s; }
  .cat-card:hover { border-color: var(--blue); background: var(--blue-dim); transform: translateY(-2px); }
  .cat-icon { font-size: 26px; margin-bottom: 8px; line-height: 1; }
  .cat-name { font-size: 13px; font-weight: 700; margin-bottom: 2px; letter-spacing: -0.01em; }
  .cat-count { font-size: 11px; color: var(--text2); }

  /* JOB CARD */
  .featured-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; }
  .job-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 18px; cursor: pointer; transition: all 0.2s; }
  .job-card:hover { border-color: var(--blue-l); transform: translateY(-2px); box-shadow: var(--shadow); }
  .job-card.saved-card { border-color: rgba(13,148,136,0.4); }
  .card-hd { display: flex; gap: 12px; align-items: flex-start; margin-bottom: 12px; }
  .co-logo { width: 42px; height: 42px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; border: 1px solid var(--border2); background: var(--surface); }
  .card-info { flex: 1; min-width: 0; }
  .card-title { font-family: var(--font-display); font-size: 14px; font-weight: 700; margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.02em; }
  .card-co { font-size: 12px; color: var(--text2); }
  .card-badges { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 12px; }
  .badge { font-size: 11px; padding: 3px 9px; border-radius: 99px; font-weight: 600; white-space: nowrap; }
  .b-blue { background: var(--blue-dim); color: var(--blue-l); border: 1px solid rgba(59,130,246,0.25); }
  .b-teal { background: var(--teal-dim); color: var(--teal); border: 1px solid rgba(13,148,136,0.25); }
  .b-amber { background: var(--amber-dim); color: var(--amber); border: 1px solid rgba(217,119,6,0.25); }
  .b-gray { background: var(--surface); color: var(--text2); border: 1px solid var(--border); }
  .b-green { background: var(--green-dim); color: var(--green); border: 1px solid rgba(5,150,105,0.25); }
  .card-ft { display: flex; align-items: center; justify-content: space-between; }
  .card-salary { font-size: 14px; font-weight: 700; letter-spacing: -0.02em; }
  .card-meta { font-size: 11px; color: var(--text3); margin-top: 1px; }
  .save-btn { background: none; border: 1px solid var(--border2); border-radius: 7px; padding: 5px 10px; color: var(--text2); font-size: 11px; font-family: var(--font-body); cursor: pointer; transition: all 0.18s; font-weight: 600; }
  .save-btn:hover { border-color: var(--teal); color: var(--teal); }
  .save-btn.saved { border-color: var(--teal); color: var(--teal); background: var(--teal-dim); }

  /* LISTINGS */
  .listings-wrap { display: grid; grid-template-columns: 240px 1fr; gap: 20px; padding: 24px 40px; max-width: 1180px; margin: 0 auto; align-items: start; width: 100%; }
  .sidebar { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px; position: sticky; top: 76px; }
  .sidebar h3 { font-family: var(--font-display); font-size: 14px; font-weight: 800; margin-bottom: 18px; display: flex; align-items: center; justify-content: space-between; letter-spacing: -0.02em; }
  .filter-reset { font-size: 11px; color: var(--blue-l); cursor: pointer; font-weight: 600; background: none; border: none; font-family: var(--font-body); }
  .filter-group { margin-bottom: 20px; }
  .fg-title { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text3); margin-bottom: 10px; }
  .filter-opt { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; cursor: pointer; }
  .f-cb { width: 15px; height: 15px; border-radius: 4px; border: 1.5px solid var(--border2); background: var(--surface); display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.15s; }
  .f-cb.checked { background: var(--blue); border-color: var(--blue); }
  .f-cb.checked::after { content:'✓'; font-size: 9px; color: #fff; font-weight: 700; }
  .fo-label { font-size: 13px; color: var(--text2); font-weight: 500; }
  .fo-count { font-size: 11px; color: var(--text3); margin-left: auto; }
  .range-labels { display: flex; justify-content: space-between; font-size: 11px; color: var(--text3); margin-bottom: 6px; }
  .range-input { width: 100%; accent-color: var(--blue); cursor: pointer; }

  .listings-main { }
  .listings-tb { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .listings-count { font-size: 13px; color: var(--text2); }
  .listings-count strong { color: var(--text); font-weight: 700; }
  .sort-sel { background: var(--bg2); border: 1px solid var(--border2); color: var(--text); border-radius: 8px; padding: 7px 12px; font-family: var(--font-body); font-size: 13px; cursor: pointer; font-weight: 500; }
  .listings-list { display: flex; flex-direction: column; gap: 10px; }

  /* DETAIL */
  .detail-wrap { display: grid; grid-template-columns: 1fr 300px; gap: 20px; padding: 24px 40px; max-width: 1100px; margin: 0 auto; align-items: start; width: 100%; }
  .detail-back { background: none; border: none; color: var(--text2); font-family: var(--font-body); font-size: 13px; cursor: pointer; display: flex; align-items: center; gap: 5px; margin-bottom: 20px; padding: 0; transition: color 0.18s; font-weight: 500; }
  .detail-back:hover { color: var(--text); }
  .detail-hero { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 14px; }
  .detail-logo-row { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
  .detail-logo { width: 56px; height: 56px; border-radius: 14px; font-size: 28px; background: var(--surface); border: 1px solid var(--border2); display: flex; align-items: center; justify-content: center; }
  .detail-hero-info h1 { font-family: var(--font-display); font-size: 22px; font-weight: 800; margin-bottom: 4px; letter-spacing: -0.03em; }
  .detail-co { font-size: 13px; color: var(--text2); }
  .detail-meta-row { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 14px; }
  .detail-meta-item { display: flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--text2); }
  .detail-sec { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px; margin-bottom: 14px; }
  .detail-sec h2 { font-family: var(--font-display); font-size: 15px; font-weight: 800; margin-bottom: 12px; letter-spacing: -0.02em; }
  .detail-sec p, .detail-sec li { font-size: 13.5px; color: var(--text2); line-height: 1.8; }
  .detail-sec ul { padding-left: 16px; }
  .detail-sec li { margin-bottom: 5px; }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
  .skill-tag { background: var(--surface); border: 1px solid var(--border2); border-radius: 7px; padding: 5px 12px; font-size: 12px; color: var(--text2); font-weight: 500; }

  .apply-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px; position: sticky; top: 76px; }
  .apply-salary { font-family: var(--font-display); font-size: 24px; font-weight: 800; margin-bottom: 2px; letter-spacing: -0.04em; }
  .apply-label { font-size: 12px; color: var(--text2); margin-bottom: 18px; }
  .apply-div { border: none; border-top: 1px solid var(--border); margin: 14px 0; }
  .apply-row { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px; }
  .apply-row span:first-child { color: var(--text2); }
  .apply-row span:last-child { font-weight: 600; }
  .applied-badge { background: var(--green-dim); border: 1px solid rgba(5,150,105,0.3); border-radius: var(--radius); padding: 12px; text-align: center; color: var(--green); font-size: 14px; font-weight: 700; }

  /* COMPANIES */
  .companies-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 14px; }
  .company-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px; cursor: pointer; transition: all 0.2s; }
  .company-card:hover { border-color: rgba(37,99,235,0.4); transform: translateY(-2px); box-shadow: var(--shadow); }
  .co-card-hd { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
  .co-card-logo { width: 48px; height: 48px; border-radius: 12px; font-size: 24px; background: var(--surface); border: 1px solid var(--border2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .co-card-name { font-family: var(--font-display); font-size: 15px; font-weight: 800; letter-spacing: -0.02em; }
  .co-card-ind { font-size: 12px; color: var(--text2); margin-top: 1px; }
  .co-desc { font-size: 13px; color: var(--text2); line-height: 1.6; margin-bottom: 12px; }
  .co-footer { display: flex; gap: 8px; flex-wrap: wrap; }
  .co-pill { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--text2); background: var(--surface); border-radius: 99px; padding: 3px 10px; border: 1px solid var(--border); font-weight: 500; }

  /* RESUME */
  .resume-page { max-width: 640px; margin: 40px auto; padding: 0 40px; }
  .resume-page h1 { font-family: var(--font-display); font-size: 26px; font-weight: 800; margin-bottom: 6px; letter-spacing: -0.03em; }
  .resume-page > p { color: var(--text2); font-size: 13.5px; margin-bottom: 28px; }
  .dropzone { border: 2px dashed var(--border2); border-radius: var(--radius-lg); padding: 48px 24px; text-align: center; cursor: pointer; transition: all 0.2s; }
  .dropzone:hover, .dropzone.drag { border-color: var(--blue); background: var(--blue-dim); }
  .dropzone-icon { font-size: 36px; margin-bottom: 12px; }
  .dropzone h3 { font-family: var(--font-display); font-size: 15px; font-weight: 700; margin-bottom: 5px; }
  .dropzone p { font-size: 12.5px; color: var(--text2); margin-bottom: 16px; }
  .file-input { display: none; }
  .upload-list { margin-top: 16px; }
  .upload-item { background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--radius); padding: 12px 14px; display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .upload-icon { font-size: 18px; }
  .upload-name { font-size: 13px; flex: 1; font-weight: 500; }
  .upload-size { font-size: 11px; color: var(--text3); }
  .upload-rm { background: none; border: none; color: var(--text3); cursor: pointer; font-size: 14px; padding: 2px 6px; border-radius: 4px; transition: all 0.15s; }
  .upload-rm:hover { color: var(--rose); }
  .resume-form { margin-top: 24px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
  .form-group { margin-bottom: 12px; }
  .form-label { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--text3); margin-bottom: 6px; display: block; }
  .form-input { width: 100%; background: var(--surface); border: 1px solid var(--border2); border-radius: var(--radius); color: var(--text); font-family: var(--font-body); font-size: 13.5px; padding: 10px 13px; outline: none; transition: border-color 0.18s; font-weight: 500; }
  .form-input:focus { border-color: var(--blue); background: var(--bg2); }
  .form-input::placeholder { color: var(--text3); font-weight: 400; }
  .form-textarea { resize: vertical; min-height: 90px; }
  .save-success { background: var(--green-dim); border: 1px solid rgba(5,150,105,0.3); border-radius: var(--radius-lg); padding: 24px; text-align: center; }
  .save-success h3 { font-family: var(--font-display); font-size: 18px; font-weight: 800; color: var(--green); margin-bottom: 6px; }
  .save-success p { font-size: 13px; color: var(--text2); }

  /* SAVED */
  .saved-empty { text-align: center; padding: 64px 24px; color: var(--text2); }
  .saved-empty-icon { font-size: 44px; margin-bottom: 14px; }
  .saved-empty h3 { font-family: var(--font-display); font-size: 18px; font-weight: 800; color: var(--text); margin-bottom: 8px; }

  /* CONTACT */
  .contact-page { max-width: 820px; margin: 40px auto; padding: 0 40px; }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .contact-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; }
  .contact-card h2 { font-family: var(--font-display); font-size: 16px; font-weight: 800; margin-bottom: 6px; letter-spacing: -0.02em; }
  .contact-card > p { font-size: 13px; color: var(--text2); margin-bottom: 18px; }
  .contact-info-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text2); margin-bottom: 10px; }

  /* AUTH */
  .auth-page { max-width: 420px; margin: 60px auto; padding: 0 40px; }
  .auth-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 32px; }
  .auth-logo { display: flex; align-items: center; gap: 8px; font-family: var(--font-display); font-size: 16px; font-weight: 800; margin-bottom: 24px; }
  .auth-card h1 { font-family: var(--font-display); font-size: 22px; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 4px; }
  .auth-card > p { font-size: 13px; color: var(--text2); margin-bottom: 24px; }
  .auth-sep { display: flex; align-items: center; gap: 12px; margin: 18px 0; }
  .auth-sep-line { flex: 1; height: 1px; background: var(--border); }
  .auth-sep span { font-size: 12px; color: var(--text3); font-weight: 500; }
  .auth-social-btn { width: 100%; background: var(--surface); border: 1px solid var(--border2); border-radius: var(--radius); padding: 11px; font-family: var(--font-body); font-size: 13.5px; font-weight: 600; color: var(--text); cursor: pointer; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; gap: 8px; transition: all 0.18s; }
  .auth-social-btn:hover { background: var(--surface2); }
  .auth-switch { text-align: center; font-size: 12.5px; color: var(--text2); margin-top: 20px; }
  .auth-switch a { color: var(--blue-l); cursor: pointer; font-weight: 600; }
  .auth-switch a:hover { text-decoration: underline; }
  .forgot-link { font-size: 12px; color: var(--blue-l); text-align: right; margin-top: -6px; margin-bottom: 16px; cursor: pointer; font-weight: 600; }
  .user-avatar { width: 30px; height: 30px; border-radius: 50%; background: var(--blue); color: #fff; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

  /* POST JOB */
  .post-page { max-width: 680px; margin: 40px auto; padding: 0 40px; }
  .post-page h1 { font-family: var(--font-display); font-size: 26px; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 6px; }
  .post-page > p { color: var(--text2); font-size: 13.5px; margin-bottom: 28px; }
  .post-card { background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 28px; }
  .post-section-title { font-family: var(--font-display); font-size: 14px; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 16px; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border); }
  .post-section-title:first-child { margin-top: 0; padding-top: 0; border-top: none; }
  .post-success { background: var(--green-dim); border: 1px solid rgba(5,150,105,0.3); border-radius: var(--radius-lg); padding: 32px; text-align: center; margin-top: 20px; }
  .post-success h3 { font-family: var(--font-display); font-size: 20px; font-weight: 800; color: var(--green); margin-bottom: 8px; }
  .post-success p { font-size: 13.5px; color: var(--text2); margin-bottom: 20px; }

  /* FOOTER */
  .footer { border-top: 1px solid var(--border); padding: 28px 24px; color: var(--text3); font-size: 13px; }
  .footer-grid { display: flex; gap: 24px; justify-content: space-between; flex-wrap: wrap; margin-bottom: 18px; }
  .footer-link { color: var(--text2); font-size: 13px; cursor: pointer; margin-bottom: 8px; display: block; transition: color 0.18s; }
  .footer-link:hover { color: var(--text); }
  .footer-copy { color: var(--text3); font-size: 12px; text-align: center; }

  /* TOAST */
  .toast { position: fixed; bottom: 24px; right: 24px; background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--radius-lg); padding: 12px 18px; font-size: 13px; z-index: 9999; display: flex; align-items: center; gap: 8px; box-shadow: var(--shadow); animation: toastIn 0.3s ease; font-weight: 500; }
  @keyframes toastIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  .toast-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--teal); flex-shrink: 0; }
  @media (max-width: 980px) {
    .nav { padding: 14px 18px; height: auto; flex-wrap: wrap; }
    .nav-links { width: 100%; order: 2; justify-content: center; margin: 12px 0 0; }
    .nav-actions { width: 100%; justify-content: center; order: 3; margin-top: 12px; }
    .detail-wrap, .listings-wrap { grid-template-columns: 1fr; padding: 24px 18px; }
    .sidebar, .apply-card { position: static; top: auto; }
    .contact-grid, .featured-grid, .companies-grid { grid-template-columns: 1fr; }
    .hero { padding: 56px 18px 42px; }
    .section { padding: 24px 18px; }
    .resume-page, .auth-page, .post-page, .contact-page { padding: 0 18px; }
    .footer { padding: 24px 18px; }
  }
  @media (max-width: 640px) {
    .search-bar { flex-direction: column; align-items: stretch; }
    .search-go { width: 100%; }
    .section-hd { flex-direction: column; align-items: flex-start; gap: 12px; }
    .form-row { grid-template-columns: 1fr; }
    .post-card, .contact-card, .apply-card, .company-card, .job-card { padding: 16px; }
    .footer-grid { gap: 16px; }
  }
`;

const JOBS = [
  { id:1, title:"Senior Product Designer", company:"Razorpay", logo:"💳", location:"Bangalore", type:"Full-time", mode:"Remote", exp:"Senior", salary:"28–38 LPA", posted:"2 days ago", tags:["Figma","Design Systems","Research"], desc:"Lead design for Razorpay's core payments infrastructure product, collaborating cross-functionally.", reqs:["5+ years product design","Expert Figma","B2B SaaS experience","Strong portfolio"], skills:["Figma","Motion Design","User Research","Accessibility","Prototyping"], cat:"Design" },
  { id:2, title:"UX Designer — AI Products", company:"Sarvam AI", logo:"🤖", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"22–32 LPA", posted:"1 day ago", tags:["AI/ML","User Research","Figma"], desc:"Shape human-AI interaction by designing intuitive interfaces for conversational AI.", reqs:["3+ years UX design","AI product experience","User research skills"], skills:["Figma","User Research","AI/ML","Wireframing","Prototyping"], cat:"Design" },
  { id:3, title:"Frontend Engineer (React)", company:"Zepto", logo:"⚡", location:"Mumbai", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"18–26 LPA", posted:"Today", tags:["React","TypeScript","Next.js"], desc:"Build Zepto's consumer-facing storefront and internal tooling with a focus on performance.", reqs:["3+ years frontend","Strong React/TypeScript","Performance optimization"], skills:["React","TypeScript","CSS","Next.js","Webpack"], cat:"Engineering" },
  { id:4, title:"Lead UX Designer", company:"Swiggy", logo:"🍜", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Lead", salary:"40–55 LPA", posted:"3 days ago", tags:["Leadership","Motion","Research"], desc:"Lead a team of designers on Swiggy's discovery and recommendation experiences.", reqs:["7+ years design","2+ years leadership","Consumer product exp"], skills:["Figma","After Effects","Design Leadership","Systems Thinking"], cat:"Design" },
  { id:5, title:"Product Manager — Payments", company:"PhonePe", logo:"📱", location:"Bangalore", type:"Full-time", mode:"On-site", exp:"Mid", salary:"24–34 LPA", posted:"5 days ago", tags:["Payments","Growth","Analytics"], desc:"Own the roadmap for PhonePe's merchant analytics and UPI payment insights products.", reqs:["3+ years PM","Fintech experience","Data-driven mindset"], skills:["SQL","Figma","JIRA","A/B Testing","OKRs"], cat:"Product" },
  { id:6, title:"Data Scientist", company:"Meesho", logo:"🛍️", location:"Bangalore", type:"Full-time", mode:"On-site", exp:"Mid", salary:"20–28 LPA", posted:"1 week ago", tags:["Python","ML","Recommendation"], desc:"Build recommendation and ranking systems to power Meesho's social commerce platform.", reqs:["4+ years DS","Python & ML","Recommendation systems"], skills:["Python","TensorFlow","SQL","Spark","Statistics"], cat:"Data" },
  { id:7, title:"Backend Engineer — Platform", company:"CRED", logo:"💜", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"30–45 LPA", posted:"2 days ago", tags:["Java","Kafka","Microservices"], desc:"Build the platform engineering systems that power CRED's financial products at scale.", reqs:["5+ years backend","Distributed systems","High-scale experience"], skills:["Java","Kafka","Kubernetes","PostgreSQL","Redis"], cat:"Engineering" },
  { id:8, title:"iOS Engineer", company:"Dream11", logo:"🏆", location:"Mumbai", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"22–30 LPA", posted:"Today", tags:["Swift","UIKit","SwiftUI"], desc:"Build best-in-class iOS experiences for India's largest fantasy sports platform.", reqs:["3+ years iOS","Swift/SwiftUI","Live sports experience a plus"], skills:["Swift","SwiftUI","Combine","Core Data","Instruments"], cat:"Engineering" },
  { id:9, title:"DevOps Engineer", company:"Ola", logo:"🚗", location:"Bangalore", type:"Full-time", mode:"Remote", exp:"Mid", salary:"18–25 LPA", posted:"4 days ago", tags:["Kubernetes","Terraform","AWS"], desc:"Manage and scale Ola's cloud infrastructure across ride-hailing and EV verticals.", reqs:["3+ years DevOps","Kubernetes expertise","AWS certified preferred"], skills:["Kubernetes","Terraform","AWS","CI/CD","Prometheus"], cat:"Engineering" },
  { id:10, title:"Growth Product Manager", company:"Nykaa", logo:"💄", location:"Mumbai", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"20–30 LPA", posted:"3 days ago", tags:["Growth","A/B Testing","Funnels"], desc:"Drive user acquisition and retention for Nykaa's fashion and beauty super-app.", reqs:["3+ years PM","Growth hacking experience","E-commerce background"], skills:["SQL","Amplitude","Figma","A/B Testing","Python basics"], cat:"Product" },
  { id:11, title:"Android Engineer", company:"Juspay", logo:"📲", location:"Bangalore", type:"Full-time", mode:"Remote", exp:"Senior", salary:"24–34 LPA", posted:"2 days ago", tags:["Kotlin","Jetpack Compose","Payments"], desc:"Build Juspay's native payment SDK used by 200M+ users across India.", reqs:["4+ years Android","Kotlin","Payment integrations"], skills:["Kotlin","Jetpack Compose","Android SDK","Coroutines","Gradle"], cat:"Engineering" },
  { id:12, title:"ML Engineer — NLP", company:"Krutrim", logo:"🧠", location:"Hyderabad", type:"Full-time", mode:"On-site", exp:"Senior", salary:"35–55 LPA", posted:"1 week ago", tags:["LLMs","Transformers","PyTorch"], desc:"Build and fine-tune large language models and NLP pipelines for Indian languages.", reqs:["PhD or 5+ years ML","NLP & LLM expertise","Indian language experience a plus"], skills:["PyTorch","Transformers","RLHF","MLflow","Python"], cat:"Data" },
  { id:13, title:"Design Systems Lead", company:"Freshworks", logo:"🌿", location:"Chennai", type:"Full-time", mode:"Hybrid", exp:"Lead", salary:"32–45 LPA", posted:"5 days ago", tags:["Design Tokens","React","Storybook"], desc:"Own and evolve Freshworks' design system used across 12+ product lines.", reqs:["6+ years design","Design systems experience","Component library expertise"], skills:["Figma","Tokens Studio","React","Storybook","CSS-in-JS"], cat:"Design" },
  { id:14, title:"Security Engineer", company:"Zscaler India", logo:"🔒", location:"Hyderabad", type:"Full-time", mode:"On-site", exp:"Mid", salary:"22–32 LPA", posted:"1 week ago", tags:["Penetration Testing","SOC","SIEM"], desc:"Conduct security assessments and build detection capabilities for cloud security products.", reqs:["3+ years security","OSCP/CEH preferred","Cloud security knowledge"], skills:["Penetration Testing","Python","SIEM","Threat Modeling","Kubernetes"], cat:"Security" },
  { id:15, title:"Senior Data Analyst", company:"Porter", logo:"🚚", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"16–22 LPA", posted:"3 days ago", tags:["SQL","Looker","Python"], desc:"Build analytics pipelines and dashboards to help Porter scale its logistics network.", reqs:["4+ years analytics","Advanced SQL","Visualization tools"], skills:["SQL","Python","Looker","dbt","Tableau"], cat:"Data" },
  { id:16, title:"Staff Engineer — Infrastructure", company:"BrowserStack", logo:"🌐", location:"Pune", type:"Full-time", mode:"Remote", exp:"Staff", salary:"55–80 LPA", posted:"1 week ago", tags:["Distributed Systems","Go","k8s"], desc:"Design the next generation of BrowserStack's global device infrastructure.", reqs:["8+ years engineering","Distributed systems","Systems programming"], skills:["Go","Rust","Kubernetes","eBPF","Networking"], cat:"Engineering" },
  { id:17, title:"UX Researcher", company:"Flipkart", logo:"🛒", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"18–26 LPA", posted:"4 days ago", tags:["Qualitative","Usability","Surveys"], desc:"Conduct foundational and evaluative research for Flipkart's commerce experiences.", reqs:["3+ years UX research","Mixed methods","Commerce background"], skills:["Usability Testing","Survey Design","Data Analysis","Figma","Ethnography"], cat:"Design" },
  { id:18, title:"Head of Product", company:"Slice", logo:"💳", location:"Bangalore", type:"Full-time", mode:"On-site", exp:"Director", salary:"60–90 LPA", posted:"1 week ago", tags:["Strategy","Fintech","Team Leadership"], desc:"Lead product strategy for Slice's neo-banking platform across credit and savings.", reqs:["8+ years PM","Fintech domain expertise","Team management"], skills:["Roadmapping","P&L","Stakeholder Management","SQL","OKRs"], cat:"Product" },
  { id:19, title:"Full Stack Engineer", company:"Urban Company", logo:"🏠", location:"Gurgaon", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"18–26 LPA", posted:"2 days ago", tags:["Node.js","React","PostgreSQL"], desc:"Build the tech powering Urban Company's marketplace connecting service providers with consumers.", reqs:["3+ years full stack","Node.js & React","Database design"], skills:["Node.js","React","PostgreSQL","Redis","TypeScript"], cat:"Engineering" },
  { id:20, title:"Brand Designer", company:"Groww", logo:"📈", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"14–20 LPA", posted:"3 days ago", tags:["Brand Identity","Motion","Illustration"], desc:"Build Groww's brand identity and visual language across digital and offline touchpoints.", reqs:["3+ years brand design","Fintech or consumer brand","Motion skills"], skills:["Illustrator","After Effects","Figma","Brand Strategy","Typography"], cat:"Design" },
  { id:21, title:"Site Reliability Engineer", company:"Hotstar", logo:"🎬", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"28–40 LPA", posted:"5 days ago", tags:["SLOs","On-call","Observability"], desc:"Ensure Hotstar's streaming infrastructure stays reliable during peak IPL and sporting events.", reqs:["4+ years SRE","High-scale systems","On-call experience"], skills:["Prometheus","Grafana","Kubernetes","Python","Go"], cat:"Engineering" },
  { id:22, title:"Product Analyst", company:"InMobi", logo:"📊", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Entry", salary:"10–15 LPA", posted:"Today", tags:["Analytics","SQL","Ad-Tech"], desc:"Analyse advertiser and publisher behaviour on InMobi's global ad exchange.", reqs:["1–2 years analytics","SQL proficiency","Ad-tech interest"], skills:["SQL","Python","Tableau","Excel","Product Sense"], cat:"Data" },
  { id:23, title:"Engineering Manager", company:"Zetwerk", logo:"⚙️", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Manager", salary:"45–65 LPA", posted:"1 week ago", tags:["Team Leadership","B2B","Supply Chain"], desc:"Lead a team of 12 engineers building Zetwerk's manufacturing supply chain platform.", reqs:["6+ years engineering","2+ years management","B2B SaaS preferred"], skills:["System Design","People Management","Agile","Java","AWS"], cat:"Engineering" },
  { id:24, title:"Motion Designer", company:"Zomato", logo:"🍕", location:"Gurgaon", type:"Full-time", mode:"On-site", exp:"Mid", salary:"16–22 LPA", posted:"2 days ago", tags:["After Effects","Lottie","Brand"], desc:"Create expressive motion design for Zomato's app, marketing campaigns, and brand identity.", reqs:["3+ years motion design","Lottie expertise","Consumer brand experience"], skills:["After Effects","Lottie","Illustrator","Figma","Cinema4D"], cat:"Design" },
  { id:25, title:"Compiler Engineer", company:"MathWorks India", logo:"🔢", location:"Hyderabad", type:"Full-time", mode:"On-site", exp:"Senior", salary:"28–40 LPA", posted:"4 days ago", tags:["LLVM","C++","Language Design"], desc:"Work on MATLAB and Simulink's compilation and code generation pipelines.", reqs:["5+ years compiler/PL","C++ expertise","LLVM experience"], skills:["C++","LLVM","Compilers","Python","Testing"], cat:"Engineering" },
  { id:26, title:"Sales Development Rep", company:"CleverTap", logo:"🎯", location:"Mumbai", type:"Full-time", mode:"Hybrid", exp:"Entry", salary:"8–12 LPA", posted:"Today", tags:["Outbound","SaaS","CRM"], desc:"Generate and qualify enterprise pipeline for CleverTap's customer engagement platform.", reqs:["1+ years SDR","SaaS selling","Excellent communication"], skills:["Salesforce","Outreach","LinkedIn Sales Navigator","Cold Calling","CRM"], cat:"Sales" },
  { id:27, title:"Operations Manager", company:"Delhivery", logo:"📦", location:"Pune", type:"Full-time", mode:"On-site", exp:"Mid", salary:"12–18 LPA", posted:"3 days ago", tags:["Logistics","Process","Team Leadership"], desc:"Manage last-mile delivery operations across Delhivery's Pune hubs.", reqs:["3+ years operations","Logistics background","Team management"], skills:["Excel","WMS","Process Design","Root Cause Analysis","Leadership"], cat:"Operations" },
  { id:28, title:"Platform Engineer — Data", company:"Fractal Analytics", logo:"📉", location:"Hyderabad", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"24–35 LPA", posted:"1 week ago", tags:["Spark","Databricks","Delta Lake"], desc:"Build the data platform powering Fractal's enterprise AI products.", reqs:["4+ years data engineering","Spark & Databricks","Cloud data lakes"], skills:["PySpark","Databricks","Delta Lake","Airflow","dbt"], cat:"Data" },
  { id:29, title:"Product Designer — Mobile", company:"Curefit", logo:"💪", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"16–24 LPA", posted:"2 days ago", tags:["Mobile","Fitness","iOS/Android"], desc:"Design native iOS and Android experiences for Curefit's health and fitness app.", reqs:["3+ years product design","Strong mobile portfolio","Health-tech interest"], skills:["Figma","Prototyping","User Research","iOS HIG","Material Design"], cat:"Design" },
  { id:30, title:"Technical Program Manager", company:"SAP Labs India", logo:"🏢", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"28–38 LPA", posted:"5 days ago", tags:["Program Management","Agile","SAP"], desc:"Drive cross-functional program delivery for SAP's S/4HANA cloud migration products.", reqs:["5+ years TPM","SAP ecosystem experience","Agile certification preferred"], skills:["JIRA","Confluence","Agile","Risk Management","Stakeholder Communication"], cat:"Operations" },
  { id:31, title:"AI/ML Researcher", company:"Google India", logo:"🔍", location:"Hyderabad", type:"Full-time", mode:"On-site", exp:"Senior", salary:"50–80 LPA", posted:"1 week ago", tags:["Research","LLMs","Multimodal"], desc:"Publish cutting-edge research in ML and build product-ready AI systems.", reqs:["PhD in ML/CS","Publication record","Python & ML frameworks"], skills:["PyTorch","JAX","Research","Writing","Python"], cat:"Data" },
  { id:32, title:"Community Manager", company:"HasGeek", logo:"🌟", location:"Bangalore", type:"Full-time", mode:"Remote", exp:"Entry", salary:"7–11 LPA", posted:"Today", tags:["Events","Community","Developer Relations"], desc:"Grow and manage HasGeek's developer community through events, content, and online engagement.", reqs:["1–2 years community or events","Tech-savvy","Strong writing skills"], skills:["Event Management","Content Writing","Social Media","Discord","Communication"], cat:"Operations" },
  { id:33, title:"Cloud Solutions Architect", company:"Infosys BPM", logo:"☁️", location:"Pune", type:"Full-time", mode:"Hybrid", exp:"Senior", salary:"26–36 LPA", posted:"4 days ago", tags:["AWS","Azure","Multi-cloud"], desc:"Design enterprise multi-cloud architectures for large-scale BPO and digital transformation projects.", reqs:["5+ years cloud","AWS & Azure certified","Enterprise architecture"], skills:["AWS","Azure","Terraform","TOGAF","Microservices"], cat:"Engineering" },
  { id:34, title:"Content Strategist", company:"Unacademy", logo:"📚", location:"Bangalore", type:"Full-time", mode:"Hybrid", exp:"Mid", salary:"12–18 LPA", posted:"3 days ago", tags:["EdTech","SEO","Content Planning"], desc:"Build and execute Unacademy's content strategy across subjects, formats, and geographies.", reqs:["3+ years content strategy","EdTech or media background","SEO proficiency"], skills:["SEO","Content Management","CMS","Data Analytics","Writing"], cat:"Marketing" },
  { id:35, title:"Finance Analyst", company:"Paytm", logo:"💰", location:"Noida", type:"Full-time", mode:"On-site", exp:"Mid", salary:"14–20 LPA", posted:"2 days ago", tags:["FP&A","Modelling","Reporting"], desc:"Support financial planning & analysis for Paytm's consumer and merchant business units.", reqs:["3+ years finance","CA/MBA Finance","Excel & modelling expertise"], skills:["Excel","SQL","Power BI","Financial Modelling","GAAP"], cat:"Finance" },
  { id:36, title:"Principal Product Manager", company:"Zoho Corporation", logo:"🔧", location:"Chennai", type:"Full-time", mode:"Hybrid", exp:"Principal", salary:"45–65 LPA", posted:"1 week ago", tags:["SaaS","Enterprise","Platform"], desc:"Define and drive the vision for Zoho's CRM platform used by 700,000+ businesses.", reqs:["8+ years PM","Enterprise SaaS","Platform thinking"], skills:["Product Strategy","SQL","Data Analysis","Roadmapping","Customer Development"], cat:"Product" },
];

const COMPANY_OVERVIEW = {
  Razorpay: { logo:"💳", industry:"Fintech", size:"3,000+", founded:"2014", about:"Razorpay is India's leading payments infrastructure company powering online businesses.", culture:["Remote-first","ESOP","Health benefits","L&D"] },
  Swiggy: { logo:"🍜", industry:"Food-tech", size:"5,000+", founded:"2014", about:"Swiggy connects millions of consumers to local restaurants and grocery stores.", culture:["Hybrid flex","Sabbaticals","Food allowance","D&I"] },
  CRED: { logo:"💜", industry:"Fintech", size:"1,200+", founded:"2018", about:"CRED is a member-only platform for India's creditworthy individuals.", culture:["Mission-driven","Top-tier comp","Learning budget","Equity"] },
  BrowserStack: { logo:"🌐", industry:"Dev Tools", size:"1,000+", founded:"2011", about:"BrowserStack powers software testing for 50,000+ global companies.", culture:["Fully remote","Async first","Equipment budget","Stock options"] },
  Zepto: { logo:"⚡", industry:"Quick Commerce", size:"4,000+", founded:"2021", about:"Zepto delivers groceries in 10 minutes across India's major metros.", culture:["High-growth","Ownership","Competitive pay","Young team"] },
  Freshworks: { logo:"🌿", industry:"SaaS", size:"6,000+", founded:"2010", about:"Freshworks builds modern business software that people love to use.", culture:["Hybrid","Generous PTO","ESOP","Global exposure"] },
};

const COMPANIES = Object.values(
  JOBS.reduce((acc, job) => {
    if (!acc[job.company]) {
      const info = COMPANY_OVERVIEW[job.company] || {
        logo: job.logo || job.company.charAt(0),
        industry: job.cat || "Industry",
        size: "200+",
        founded: "Est. 2000",
        about: `Explore current roles and culture at ${job.company}.`,
        culture: ["Growth","Innovation","Teamwork","Impact"],
      };
      acc[job.company] = {
        name: job.company,
        logo: info.logo,
        industry: info.industry,
        size: info.size,
        founded: info.founded,
        about: info.about,
        culture: info.culture,
        roles: 0,
      };
    }
    acc[job.company].roles += 1;
    return acc;
  }, {})
);

const CATEGORIES = [
  { icon:"🎨", name:"Design", count:"3,240" },
  { icon:"💻", name:"Engineering", count:"5,800" },
  { icon:"📊", name:"Product", count:"1,900" },
  { icon:"📈", name:"Marketing", count:"2,100" },
  { icon:"🧠", name:"Data & AI", count:"2,480" },
  { icon:"🎯", name:"Sales", count:"1,400" },
  { icon:"⚙️", name:"Operations", count:"960" },
  { icon:"🔒", name:"Security", count:"640" },
];

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("home");
  const [savedJobs, setSavedJobs] = useState([1, 4]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({ type:[], mode:[], exp:[] });
  const [toast, setToast] = useState(null);
  const [files, setFiles] = useState([]);
  const [drag, setDrag] = useState(false);
  const [applied, setApplied] = useState(false);
  const [resumeSaved, setResumeSaved] = useState(false);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("signin");
  const [signInForm, setSignInForm] = useState({ email:"", password:"" });
  const [signUpForm, setSignUpForm] = useState({ name:"", email:"", password:"" });
  const [contactForm, setContactForm] = useState({ name:"", email:"", phone:"", subject:"", message:"" });
  const [applicationForm, setApplicationForm] = useState({ fullName:"", email:"", phone:"", resume:null, experience:"", skills:"", coverLetter:"" });
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [postJobPosted, setPostJobPosted] = useState(false);
  const [postJobForm, setPostJobForm] = useState({ title:"", company:"", location:"", salary:"", type:"Full-time", mode:"Remote", exp:"Mid", desc:"", skills:"" });
  const fileRef = useRef();

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const toggleSave = (id, e) => {
    if (e) e.stopPropagation();
    const wasSaved = savedJobs.includes(id);
    setSavedJobs(p => wasSaved ? p.filter(x=>x!==id) : [...p, id]);
    showToast(wasSaved ? "Removed from saved" : "Job saved ✓");
  };

  const filteredJobs = JOBS.filter(j => {
    if (filters.type.length && !filters.type.includes(j.type)) return false;
    if (filters.mode.length && !filters.mode.includes(j.mode)) return false;
    if (filters.exp.length && !filters.exp.includes(j.exp)) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.cat.toLowerCase().includes(q) || j.tags.some(t => t.toLowerCase().includes(q));
    }
    return true;
  });

  const toggleFilter = (key, val) => setFilters(f => ({
    ...f, [key]: f[key].includes(val) ? f[key].filter(v=>v!==val) : [...f[key], val]
  }));

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const dropped = Array.from(e.dataTransfer.files);
    setFiles(p => [...p, ...dropped]);
    showToast(`${dropped.length} file(s) added`);
  };

  const handleGoogleSignIn = () => {
    if (!GOOGLE_CLIENT_ID) {
      showToast("Google Login requires a configured client ID");
      return;
    }
    const authParams = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: window.location.origin,
      response_type: "token",
      scope: "openid email profile",
      include_granted_scopes: "true",
      state: "google-auth"
    });
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${authParams}`;
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const params = new URLSearchParams(hash.replace(/^#/, ""));
    const accessToken = params.get("access_token");
    if (!accessToken) return;
    window.history.replaceState(null, "", window.location.pathname);
    fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${accessToken}`)
      .then(res => res.json())
      .then(data => {
        if (data.email) {
          setUser({ name: data.name || data.email.split("@")[0], email: data.email });
          showToast("Signed in with Google ✓");
          nav("home");
        }
      })
      .catch(() => showToast("Google sign in failed. Please try again."));
  }, []);

  const handleContactSubmit = () => {
    const { name, email, phone, subject, message } = contactForm;
    if (!name || !email || !phone || !subject || !message) {
      showToast("Please fill all enquiry fields");
      return;
    }
    const text = `Hello JobKaro team,%0A%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0ASubject: ${encodeURIComponent(subject)}%0AMessage: ${encodeURIComponent(message)}%0A%0AThank you!`;
    window.open(`https://wa.me/918310840869?text=${text}`, "_blank");
  };

  const handleApplicationSubmit = () => {
    const { fullName, email, phone, resume, experience, skills, coverLetter } = applicationForm;
    if (!fullName || !email || !phone || !resume || !experience || !skills || !coverLetter) {
      showToast("Please complete all fields before submitting");
      return;
    }
    setApplicationSubmitted(true);
    showToast("Application submitted successfully ✓");
  };

  const nav = (pg, job = null) => {
    setPage(pg);
    if (job !== undefined) setSelectedJob(job);
    window.scrollTo(0, 0);
  };

  const handleSignIn = () => {
    if (!signInForm.email || !signInForm.password) { showToast("Please fill all fields"); return; }
    const name = signInForm.email.split("@")[0];
    setUser({ name: name.charAt(0).toUpperCase() + name.slice(1), email: signInForm.email });
    showToast("Signed in successfully ✓");
    nav("home");
  };

  const handleSignUp = () => {
    if (!signUpForm.name || !signUpForm.email || !signUpForm.password) { showToast("Please fill all fields"); return; }
    setUser({ name: signUpForm.name, email: signUpForm.email });
    showToast("Account created! Welcome to JobKaro ✓");
    nav("home");
  };

  const handleSaveProfile = () => {
    setResumeSaved(true);
    setFiles([]);
    showToast("Profile saved! ✓");
    setTimeout(() => setResumeSaved(false), 4000);
  };

  const handlePostJob = () => {
    if (!postJobForm.title || !postJobForm.company) { showToast("Please fill required fields"); return; }
    setPostJobPosted(true);
    showToast("Job posted successfully! ✓");
  };

  const PAGES = ["home","listings","companies","saved","resume","contact"];
  const PAGE_LABELS = { home:"Home", listings:"Browse Jobs", companies:"Companies", saved:"Saved", resume:"Upload CV", contact:"Contact" };

  return (
    <>
      <style>{FONTS}{getCSS(dark)}</style>
      <div className="app">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo" onClick={() => nav("home")}>
            <div className="logo-mark">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <rect x="1" y="1" width="4" height="4" rx="1" fill="white"/>
                <rect x="8" y="1" width="4" height="4" rx="1" fill="white" opacity="0.6"/>
                <rect x="1" y="8" width="4" height="4" rx="1" fill="white" opacity="0.6"/>
                <rect x="8" y="8" width="4" height="4" rx="1" fill="white"/>
              </svg>
            </div>
            JobKaro
          </div>
          <div className="nav-links">
            {PAGES.map(p => (
              <button key={p} className={`nav-link${page===p?" active":""}`} onClick={() => { if(p==="listings")setSelectedJob(null); nav(p); }}>
                {PAGE_LABELS[p]}
                {p==="saved" && savedJobs.length > 0 && <span className="badge-pill">{savedJobs.length}</span>}
              </button>
            ))}
          </div>
          <div className="nav-actions">
            <button className="theme-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
              {dark ? "☀️" : "🌙"}
            </button>
            {user ? (
              <>
                <div className="user-avatar" title={user.name}>{user.name.charAt(0).toUpperCase()}</div>
                <button className="btn btn-ghost" onClick={() => { setUser(null); showToast("Signed out"); }}>Sign Out</button>
              </>
            ) : (
              <>
                <button className="btn btn-ghost" onClick={() => { setAuthMode("signin"); nav("auth"); }}>Sign In</button>
                <button className="btn btn-primary" onClick={() => { if (!user) { showToast("Please sign in to post a job"); setAuthMode("signin"); nav("auth"); } else nav("postjob"); }}>Post a Job</button>
              </>
            )}
            {user && <button className="btn btn-primary" onClick={() => nav("postjob")}>Post a Job</button>}
          </div>
        </nav>

        <div className="page">

          {/* ========== HOME ========== */}
          {page === "home" && (
            <>
              <div className="hero">
                <div className="hero-inner">
                  <div className="hero-eyebrow">
                    <div className="live-dot"/>
                    36,000+ live jobs updated daily
                  </div>
                  <h1>Find work that <em>actually</em><br/>excites you</h1>
                  <p className="hero-sub">Curated roles from India's top startups and enterprises — no noise, just opportunities that matter.</p>
                  <div className="search-bar">
                    <div className="search-field">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                      <input className="search-input" placeholder="Role, skill, company or keyword…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyDown={e => { if(e.key==="Enter") nav("listings"); }} />
                    </div>
                    <button className="search-go" onClick={() => nav("listings")}>Search Jobs</button>
                  </div>
                  <div className="search-chips">
                    {["Remote","Full-time","Design","Engineering","Data & AI","₹30L+"].map(t=>(
                      <span key={t} className="chip" onClick={() => { setSearchQuery(t === "₹30L+" ? "" : t); nav("listings"); }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="stats-bar">
                {[["36,000+","Live Jobs"],["12,400+","Companies"],["98%","Satisfaction"],["24h","Avg response"]].map(([n,l])=>(
                  <div key={l} className="stat-item"><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>
                ))}
              </div>

              <div className="section">
                <div className="section-hd"><div className="section-title">Explore by category</div></div>
                <div className="cat-grid">
                  {CATEGORIES.map(c=>(
                    <div key={c.name} className="cat-card" onClick={() => { setSearchQuery(c.name.replace(" & AI","")); nav("listings"); }}>
                      <div className="cat-icon">{c.icon}</div>
                      <div className="cat-name">{c.name}</div>
                      <div className="cat-count">{c.count} roles</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section" style={{paddingTop:0}}>
                <div className="section-hd">
                  <div className="section-title">Featured opportunities</div>
                  <button className="section-link" onClick={() => nav("listings")}>View all →</button>
                </div>
                <div className="featured-grid">
                  {JOBS.slice(0, 6).map(job=>(
                    <JobCard key={job.id} job={job} saved={savedJobs.includes(job.id)} onSave={toggleSave} onClick={() => { setSelectedJob(job); nav("listings"); }} />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ========== LISTINGS ========== */}
          {page === "listings" && !selectedJob && (
            <div className="listings-wrap">
              <div className="sidebar">
                <h3>Filters <button className="filter-reset" onClick={() => setFilters({type:[],mode:[],exp:[]})}>Reset</button></h3>
                <FG title="Job Type" options={["Full-time","Part-time","Contract","Freelance"]} sel={filters.type} onToggle={v=>toggleFilter("type",v)} counts={{"Full-time":28,"Part-time":4,"Contract":6,"Freelance":3}} />
                <FG title="Work Mode" options={["Remote","Hybrid","On-site"]} sel={filters.mode} onToggle={v=>toggleFilter("mode",v)} counts={{Remote:14,Hybrid:15,"On-site":7}} />
                <FG title="Experience" options={["Entry","Mid","Senior","Lead","Staff","Manager","Director","Principal"]} sel={filters.exp} onToggle={v=>toggleFilter("exp",v)} counts={{Entry:4,Mid:12,Senior:11,Lead:3,Staff:1,Manager:1,Director:1,Principal:1}} />
                <div className="filter-group">
                  <div className="fg-title">Salary range</div>
                  <div className="range-labels"><span>₹8 LPA</span><span>₹90 LPA+</span></div>
                  <input type="range" className="range-input" min="8" max="90" defaultValue="30" />
                </div>
              </div>
              <div className="listings-main">
                <div className="listings-tb">
                  <div className="listings-count"><strong>{filteredJobs.length}</strong> jobs found</div>
                  <select className="sort-sel"><option>Most relevant</option><option>Newest first</option><option>Salary: High to Low</option></select>
                </div>
                <div className="listings-list">
                  {filteredJobs.map((job,i)=>(
                    <div key={job.id} style={{animation:`fadeUp 0.35s ease ${i*0.04}s both`}}>
                      <JobCard job={job} saved={savedJobs.includes(job.id)} onSave={toggleSave} onClick={() => setSelectedJob(job)} horizontal />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========== JOB DETAIL ========== */}
          {page === "listings" && selectedJob && (
            <div className="detail-wrap">
              <div>
                <button className="detail-back" onClick={() => setSelectedJob(null)}>← Back to listings</button>
                <div className="detail-hero">
                  <div className="detail-logo-row">
                    <div className="detail-logo">{selectedJob.logo}</div>
                    <div className="detail-hero-info">
                      <h1>{selectedJob.title}</h1>
                      <div className="detail-co">{selectedJob.company} · {selectedJob.location}</div>
                    </div>
                  </div>
                  <div className="card-badges">
                    <span className="badge b-blue">{selectedJob.mode}</span>
                    <span className="badge b-teal">{selectedJob.type}</span>
                    <span className="badge b-amber">{selectedJob.exp}</span>
                  </div>
                  <div className="detail-meta-row">
                    <div className="detail-meta-item">📅 Posted {selectedJob.posted}</div>
                    <div className="detail-meta-item">🏢 {selectedJob.company}</div>
                    <div className="detail-meta-item">📍 {selectedJob.location}</div>
                  </div>
                </div>
                <div className="detail-sec">
                  <h2>About the role</h2>
                  <p>{selectedJob.desc} This is a high-impact position where you'll shape direction and work alongside world-class teammates. We believe in autonomy, trust, and building things that genuinely help people.</p>
                </div>
                <div className="detail-sec">
                  <h2>Requirements</h2>
                  <ul>{selectedJob.reqs.map(r=><li key={r}>{r}</li>)}</ul>
                </div>
                <div className="detail-sec">
                  <h2>Skills & tools</h2>
                  <div className="skill-tags">{selectedJob.skills.map(s=><span key={s} className="skill-tag">{s}</span>)}</div>
                </div>
                <div className="detail-sec">
                  <h2>Benefits</h2>
                  <ul>{["Competitive salary + ESOP","Comprehensive health coverage","Flexible PTO","₹1L L&D annual budget","Remote-first culture","Wellness stipend"].map(b=><li key={b}>{b}</li>)}</ul>
                </div>
              </div>
              <div>
                <div className="apply-card">
                  <div className="apply-salary">{selectedJob.salary}</div>
                  <div className="apply-label">per year · Full benefits</div>
                  {!applicationSubmitted ? (
                    <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={() => {
                      if (!user) {
                        showToast("Please sign in to apply");
                        setAuthMode("signin");
                        nav("auth");
                        return;
                      }
                      setApplicationSubmitted(false);
                      nav("apply");
                    }}>
                      Apply Now
                    </button>
                  ) : (
                    <div className="applied-badge">✓ Application Submitted</div>
                  )}
                  <hr className="apply-div" />
                  <div className="apply-row"><span>Type</span><span>{selectedJob.type}</span></div>
                  <div className="apply-row"><span>Mode</span><span>{selectedJob.mode}</span></div>
                  <div className="apply-row"><span>Level</span><span>{selectedJob.exp}</span></div>
                  <div className="apply-row"><span>Location</span><span>{selectedJob.location}</span></div>
                  <hr className="apply-div" />
                  <button className="btn btn-outline" style={{width:"100%",justifyContent:"center",marginBottom:"8px"}} onClick={(e)=>toggleSave(selectedJob.id,e)}>
                    {savedJobs.includes(selectedJob.id) ? "✓ Saved" : "🔖 Save job"}
                  </button>
                  <button className="btn btn-ghost" style={{width:"100%",justifyContent:"center",fontSize:"13px"}} onClick={() => showToast("Link copied! ✓")}>Share</button>
                </div>
              </div>
            </div>
          )}

          {page === "apply" && selectedJob && (
            <div className="post-page">
              <h1>Apply for {selectedJob.title}</h1>
              <p>Submit your application for the role at {selectedJob.company}. We’ll collect all your details and resume before sending your request.</p>
              {applicationSubmitted ? (
                <div className="post-success">
                  <div style={{fontSize:"44px",marginBottom:"12px"}}>🎉</div>
                  <h3>Application Submitted Successfully</h3>
                  <p>Your details have been captured. We’ll notify you and the company will review your application shortly.</p>
                  <button className="btn btn-primary" onClick={() => { setApplicationSubmitted(false); nav("listings"); setSelectedJob(null); }}>Browse other jobs</button>
                </div>
              ) : (
                <div className="post-card">
                  <div className="post-section-title">Applicant details</div>
                  <div className="form-row">
                    <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={applicationForm.fullName} onChange={e => setApplicationForm(f=>({...f,fullName:e.target.value}))} placeholder="Aarav Sharma" /></div>
                    <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={applicationForm.email} onChange={e => setApplicationForm(f=>({...f,email:e.target.value}))} placeholder="aarav@email.com" /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" value={applicationForm.phone} onChange={e => setApplicationForm(f=>({...f,phone:e.target.value}))} placeholder="+91 98xxxxxxx" /></div>
                    <div className="form-group"><label className="form-label">Experience</label><input className="form-input" value={applicationForm.experience} onChange={e => setApplicationForm(f=>({...f,experience:e.target.value}))} placeholder="e.g. 3 years" /></div>
                  </div>
                  <div className="form-group"><label className="form-label">Resume Upload</label><input className="form-input" type="file" onChange={e => setApplicationForm(f=>({...f,resume:e.target.files?.[0]||null}))} /></div>
                  <div className="form-group"><label className="form-label">Skills</label><input className="form-input" value={applicationForm.skills} onChange={e => setApplicationForm(f=>({...f,skills:e.target.value}))} placeholder="e.g. React, Figma, SQL" /></div>
                  <div className="form-group"><label className="form-label">Cover Letter</label><textarea className="form-input form-textarea" value={applicationForm.coverLetter} onChange={e => setApplicationForm(f=>({...f,coverLetter:e.target.value}))} placeholder="Tell us why you are a great fit" style={{minHeight:120}} /></div>
                  <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center",marginTop:"8px"}} onClick={handleApplicationSubmit}>Submit Application</button>
                </div>
              )}
            </div>
          )}

          {/* ========== COMPANIES ========== */}
          {page === "companies" && (
            <div className="section" style={{maxWidth:1180}}>
              <div className="section-hd" style={{marginBottom:"24px"}}>
                <div>
                  <div className="section-title">Top companies hiring</div>
                  <div style={{fontSize:"13px",color:"var(--text2)",marginTop:"4px"}}>Explore culture, benefits, and open roles</div>
                </div>
              </div>
              <div className="companies-grid">
                {COMPANIES.map(c=>(
                  <div key={c.name} className="company-card" onClick={() => { setSearchQuery(c.name); nav("listings"); }}>
                    <div className="co-card-hd">
                      <div className="co-card-logo">{c.logo}</div>
                      <div>
                        <div className="co-card-name">{c.name}</div>
                        <div className="co-card-ind">{c.industry}</div>
                      </div>
                    </div>
                    <div className="co-desc">{c.about}</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:"5px",marginBottom:"12px"}}>
                      {c.culture.map(tag=><span key={tag} className="badge b-gray">{tag}</span>)}
                    </div>
                    <div className="co-footer">
                      <div className="co-pill">👥 {c.size}</div>
                      <div className="co-pill">🏢 Est. {c.founded}</div>
                      <div className="co-pill" style={{color:"var(--blue-l)",borderColor:"rgba(59,130,246,0.3)"}}>💼 {c.roles} open</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== SAVED ========== */}
          {page === "saved" && (
            <div className="section" style={{maxWidth:900}}>
              <div className="section-hd">
                <div className="section-title">Saved jobs <span style={{fontSize:"13px",fontWeight:"500",color:"var(--text2)",marginLeft:"8px"}}>{savedJobs.length} saved</span></div>
              </div>
              {savedJobs.length === 0 ? (
                <div className="saved-empty">
                  <div className="saved-empty-icon">🔖</div>
                  <h3>No saved jobs yet</h3>
                  <p style={{marginBottom:"20px",fontSize:"13px"}}>Browse jobs and click Save to bookmark them here</p>
                  <button className="btn btn-primary" onClick={() => nav("listings")}>Browse Jobs</button>
                </div>
              ) : (
                <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
                  {JOBS.filter(j=>savedJobs.includes(j.id)).map(job=>(
                    <JobCard key={job.id} job={job} saved={true} onSave={toggleSave} onClick={() => { setSelectedJob(job); nav("listings"); }} horizontal />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========== RESUME ========== */}
          {page === "resume" && (
            <div className="resume-page">
              <h1>Upload your CV</h1>
              <p>Stand out to employers — upload your resume and let opportunities come to you.</p>
              {resumeSaved ? (
                <div className="save-success">
                  <div style={{fontSize:"40px",marginBottom:"12px"}}>✅</div>
                  <h3>Profile saved!</h3>
                  <p>Your resume and profile have been saved. Employers can now discover you.</p>
                  <button className="btn btn-outline" style={{marginTop:"16px"}} onClick={() => nav("listings")}>Browse Jobs</button>
                </div>
              ) : (
                <>
                  <div
                    className={`dropzone${drag?" drag":""}`}
                    onDragOver={e=>{e.preventDefault();setDrag(true)}}
                    onDragLeave={()=>setDrag(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current.click()}
                  >
                    <div className="dropzone-icon">📎</div>
                    <h3>Drag & drop your resume here</h3>
                    <p>PDF, DOCX, or TXT — max 10MB</p>
                    <button className="btn btn-outline" onClick={e=>{e.stopPropagation();fileRef.current.click()}}>Choose file</button>
                    <input ref={fileRef} type="file" className="file-input" accept=".pdf,.doc,.docx,.txt" multiple onChange={e=>{setFiles(p=>[...p,...Array.from(e.target.files)]);showToast("File added ✓");}} />
                  </div>
                  {files.length > 0 && (
                    <div className="upload-list">
                      {files.map((f,i)=>(
                        <div key={i} className="upload-item">
                          <div className="upload-icon">📄</div>
                          <div className="upload-name">{f.name}</div>
                          <div className="upload-size">{(f.size/1024).toFixed(0)} KB</div>
                          <button className="upload-rm" onClick={()=>setFiles(p=>p.filter((_,j)=>j!==i))}>✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="resume-form">
                    <div className="form-row">
                      <div className="form-group"><label className="form-label">First name</label><input className="form-input" placeholder="Aarav" /></div>
                      <div className="form-group"><label className="form-label">Last name</label><input className="form-input" placeholder="Sharma" /></div>
                    </div>
                    <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="aarav@email.com" /></div>
                    <div className="form-group"><label className="form-label">LinkedIn URL</label><input className="form-input" placeholder="https://linkedin.com/in/…" /></div>
                    <div className="form-group"><label className="form-label">Desired role</label><input className="form-input" placeholder="Product Designer, Backend Engineer…" /></div>
                    <div className="form-group"><label className="form-label">Expected salary (LPA)</label><input className="form-input" placeholder="e.g. 24–30 LPA" /></div>
                    <div className="form-group"><label className="form-label">Bio</label><textarea className="form-input form-textarea" placeholder="Brief intro about yourself…" /></div>
                    <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center",marginTop:"8px"}} onClick={handleSaveProfile}>Save Profile</button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ========== CONTACT ========== */}
          {page === "contact" && (
            <div className="contact-page">
              <div style={{marginBottom:"28px"}}>
                <div className="section-title" style={{fontSize:"24px",marginBottom:"5px"}}>Contact us</div>
                <div style={{color:"var(--text2)",fontSize:"13.5px"}}>Send your enquiry directly to WhatsApp, and we'll route it to our team immediately.</div>
              </div>
              <div className="contact-grid">
                <div className="contact-card">
                  <h2>Reach us</h2>
                  <p>We are available to support hiring teams, candidates, and partnerships.</p>
                  <div style={{marginBottom:"18px"}}>
                    <div className="contact-info-item">📧 hello@jobkaro.in</div>
                    <div className="contact-info-item">📞 +91 83 1084 0869</div>
                    <div className="contact-info-item">🕐 Mon–Fri, 9am–7pm IST</div>
                  </div>
                  <div className="contact-info-item">🌐 WhatsApp enquiry gets sent instantly</div>
                  <div className="contact-info-item">💼 Hiring support and candidate help</div>
                </div>
                <div className="contact-card">
                  <h2>Send enquiry</h2>
                  <div className="form-group"><label className="form-label">Full name</label><input className="form-input" value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))} placeholder="Aarav Sharma" /></div>
                  <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))} placeholder="aarav@email.com" /></div>
                  <div className="form-group"><label className="form-label">Phone number</label><input className="form-input" value={contactForm.phone} onChange={e => setContactForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98xxxxxxx" /></div>
                  <div className="form-group"><label className="form-label">Subject</label><input className="form-input" value={contactForm.subject} onChange={e => setContactForm(f => ({ ...f, subject: e.target.value }))} placeholder="Your enquiry subject" /></div>
                  <div className="form-group"><label className="form-label">Message</label><textarea className="form-input form-textarea" value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))} placeholder="Describe your enquiry" style={{minHeight:120}} /></div>
                  <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={handleContactSubmit}>Send Enquiry</button>
                </div>
              </div>
            </div>
          )}

          {/* ========== AUTH ========== */}
          {page === "auth" && (
            <div className="auth-page">
              <div className="auth-card">
                <div className="auth-logo">
                  <div className="logo-mark">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <rect x="1" y="1" width="4" height="4" rx="1" fill="white"/>
                      <rect x="8" y="1" width="4" height="4" rx="1" fill="white" opacity="0.6"/>
                      <rect x="1" y="8" width="4" height="4" rx="1" fill="white" opacity="0.6"/>
                      <rect x="8" y="8" width="4" height="4" rx="1" fill="white"/>
                    </svg>
                  </div>
                  JobKaro
                </div>
                {authMode === "signin" ? (
                  <>
                    <h1>Welcome back</h1>
                    <p>Sign in to your JobKaro account</p>
                    <button className="auth-social-btn" onClick={handleGoogleSignIn}>
                      <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                      Continue with Google
                    </button>
                    <div className="auth-sep"><div className="auth-sep-line"/><span>or</span><div className="auth-sep-line"/></div>
                    <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="you@email.com" value={signInForm.email} onChange={e => setSignInForm(f=>({...f,email:e.target.value}))} /></div>
                    <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••" value={signInForm.password} onChange={e => setSignInForm(f=>({...f,password:e.target.value}))} /></div>
                    <div className="forgot-link">Forgot password?</div>
                    <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={handleSignIn}>Sign In</button>
                    <div className="auth-switch">Don't have an account? <a onClick={() => setAuthMode("signup")}>Create one</a></div>
                  </>
                ) : (
                  <>
                    <h1>Create account</h1>
                    <p>Join JobKaro and find your next opportunity</p>
                    <button className="auth-social-btn" onClick={handleGoogleSignIn}>
                      <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                      Continue with Google
                    </button>
                    <div className="auth-sep"><div className="auth-sep-line"/><span>or</span><div className="auth-sep-line"/></div>
                    <div className="form-group"><label className="form-label">Full name</label><input className="form-input" placeholder="Aarav Sharma" value={signUpForm.name} onChange={e => setSignUpForm(f=>({...f,name:e.target.value}))} /></div>
                    <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="you@email.com" value={signUpForm.email} onChange={e => setSignUpForm(f=>({...f,email:e.target.value}))} /></div>
                    <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••" value={signUpForm.password} onChange={e => setSignUpForm(f=>({...f,password:e.target.value}))} /></div>
                    <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center"}} onClick={handleSignUp}>Create Account</button>
                    <div className="auth-switch">Already have an account? <a onClick={() => setAuthMode("signin")}>Sign in</a></div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* ========== POST JOB ========== */}
          {page === "postjob" && (
            <div className="post-page">
              <h1>Post a Job</h1>
              <p>Reach thousands of qualified candidates across India's top tech hubs.</p>
              {postJobPosted ? (
                <div className="post-success">
                  <div style={{fontSize:"44px",marginBottom:"12px"}}>🎉</div>
                  <h3>Job posted successfully!</h3>
                  <p>Your listing is now live. Qualified candidates will start applying within 24 hours.</p>
                  <div style={{display:"flex",gap:"10px",justifyContent:"center",flexWrap:"wrap"}}>
                    <button className="btn btn-primary" onClick={() => { setPostJobPosted(false); nav("listings"); }}>View Listings</button>
                    <button className="btn btn-outline" onClick={() => { setPostJobPosted(false); setPostJobForm({title:"",company:"",location:"",salary:"",type:"Full-time",mode:"Remote",exp:"Mid",desc:"",skills:""}); }}>Post Another</button>
                  </div>
                </div>
              ) : (
                <div className="post-card">
                  <div className="post-section-title">Job details</div>
                  <div className="form-group"><label className="form-label">Job title *</label><input className="form-input" placeholder="e.g. Senior Product Designer" value={postJobForm.title} onChange={e => setPostJobForm(f=>({...f,title:e.target.value}))} /></div>
                  <div className="form-group"><label className="form-label">Company name *</label><input className="form-input" placeholder="e.g. Razorpay" value={postJobForm.company} onChange={e => setPostJobForm(f=>({...f,company:e.target.value}))} /></div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Location</label>
                      <select className="form-input sort-sel" value={postJobForm.location} onChange={e => setPostJobForm(f=>({...f,location:e.target.value}))}>
                        <option>Bangalore</option><option>Pune</option><option>Hyderabad</option><option>Mumbai</option><option>Mangalore</option><option>Chennai</option><option>Gurgaon</option><option>Remote</option>
                      </select>
                    </div>
                    <div className="form-group"><label className="form-label">Salary (LPA)</label><input className="form-input" placeholder="e.g. 24–34 LPA" value={postJobForm.salary} onChange={e => setPostJobForm(f=>({...f,salary:e.target.value}))} /></div>
                  </div>
                  <div className="post-section-title">Role type</div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Job type</label>
                      <select className="form-input sort-sel" value={postJobForm.type} onChange={e => setPostJobForm(f=>({...f,type:e.target.value}))}>
                        <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Freelance</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Work mode</label>
                      <select className="form-input sort-sel" value={postJobForm.mode} onChange={e => setPostJobForm(f=>({...f,mode:e.target.value}))}>
                        <option>Remote</option><option>Hybrid</option><option>On-site</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Experience level</label>
                    <select className="form-input sort-sel" value={postJobForm.exp} onChange={e => setPostJobForm(f=>({...f,exp:e.target.value}))}>
                      <option>Entry</option><option>Mid</option><option>Senior</option><option>Lead</option><option>Manager</option><option>Director</option><option>Principal</option>
                    </select>
                  </div>
                  <div className="post-section-title">Description</div>
                  <div className="form-group"><label className="form-label">Job description</label><textarea className="form-input form-textarea" style={{minHeight:120}} placeholder="Describe the role, responsibilities, and what makes it exciting…" value={postJobForm.desc} onChange={e => setPostJobForm(f=>({...f,desc:e.target.value}))} /></div>
                  <div className="form-group"><label className="form-label">Required skills (comma-separated)</label><input className="form-input" placeholder="e.g. Figma, React, User Research" value={postJobForm.skills} onChange={e => setPostJobForm(f=>({...f,skills:e.target.value}))} /></div>
                  <button className="btn btn-primary btn-lg" style={{width:"100%",justifyContent:"center",marginTop:"8px"}} onClick={handlePostJob}>Publish Job</button>
                </div>
              )}
            </div>
          )}

        </div>

        <footer className="footer">
          <div className="footer-grid">
            <div>
              <div className="section-title" style={{fontSize:"16px",marginBottom:"12px"}}>Quick links</div>
              <div className="footer-link" onClick={() => nav("home")}>Home</div>
              <div className="footer-link" onClick={() => nav("listings")}>Jobs</div>
              <div className="footer-link" onClick={() => nav("companies")}>Companies</div>
              <div className="footer-link" onClick={() => nav("contact")}>Contact</div>
            </div>
            <div>
              <div className="section-title" style={{fontSize:"16px",marginBottom:"12px"}}>Contact</div>
              <div className="footer-link">hello@jobkaro.in</div>
              <div className="footer-link">+91 83 1084 0869</div>
              <div className="footer-link">Mon–Fri, 9am–7pm IST</div>
            </div>
            <div>
              <div className="section-title" style={{fontSize:"16px",marginBottom:"12px"}}>Social</div>
              <div className="footer-link">Twitter</div>
              <div className="footer-link">LinkedIn</div>
              <div className="footer-link">Instagram</div>
            </div>
          </div>
          <div className="footer-copy">© 2026 JobKaro. All rights reserved.</div>
        </footer>

        {toast && (
          <div className="toast">
            <div className="toast-dot"/>
            {toast}
          </div>
        )}
      </div>
    </>
  );
}

function JobCard({ job, saved, onSave, onClick, horizontal }) {
  return (
    <div className={`job-card${saved?" saved-card":""}`} onClick={onClick}
      style={horizontal ? {display:"grid",gridTemplateColumns:"1fr auto",gap:"12px",alignItems:"center"} : {}}
    >
      <div>
        <div className="card-hd">
          <div className="co-logo">{job.logo}</div>
          <div className="card-info">
            <div className="card-title">{job.title}</div>
            <div className="card-co">{job.company} · {job.location}</div>
          </div>
        </div>
        <div className="card-badges">
          <span className="badge b-blue">{job.mode}</span>
          <span className="badge b-teal">{job.type}</span>
          <span className="badge b-amber">{job.exp}</span>
          {job.tags.slice(0,2).map(t=><span key={t} className="badge b-gray">{t}</span>)}
        </div>
      </div>
      <div className="card-ft" style={horizontal ? {flexDirection:"column",alignItems:"flex-end",gap:"8px",minWidth:"120px"} : {}}>
        <div style={horizontal ? {textAlign:"right"} : {}}>
          <div className="card-salary">{job.salary}</div>
          <div className="card-meta">{job.posted}</div>
        </div>
        <button className={`save-btn${saved?" saved":""}`} onClick={e => onSave(job.id, e)}>
          {saved ? "✓ Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}

function FG({ title, options, sel, onToggle, counts }) {
  return (
    <div className="filter-group">
      <div className="fg-title">{title}</div>
      {options.map(opt => (
        <div key={opt} className="filter-opt" onClick={() => onToggle(opt)}>
          <div className={`f-cb${sel.includes(opt) ? " checked" : ""}`}/>
          <span className="fo-label">{opt}</span>
          <span className="fo-count">{counts[opt] || 0}</span>
        </div>
      ))}
    </div>
  );
}