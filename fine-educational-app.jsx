import { useState, useEffect, useRef } from "react";

// ─── Google Fonts ───────────────────────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,600;0,700;1,300&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; background: #F5F7FA; }

    :root {
      --navy: #0D2340;
      --navy-mid: #1A3A5C;
      --blue: #1D6FE8;
      --blue-light: #EBF2FD;
      --blue-mid: #3B82F6;
      --accent: #00B4D8;
      --white: #FFFFFF;
      --gray-50: #F8FAFC;
      --gray-100: #F1F5F9;
      --gray-200: #E2E8F0;
      --gray-400: #94A3B8;
      --gray-600: #475569;
      --gray-800: #1E293B;
      --green: #10B981;
      --amber: #F59E0B;
      --red: #EF4444;
      --purple: #8B5CF6;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
      --shadow: 0 4px 16px rgba(13,35,64,0.08), 0 1px 4px rgba(13,35,64,0.04);
      --shadow-lg: 0 12px 40px rgba(13,35,64,0.12), 0 4px 12px rgba(13,35,64,0.06);
      --radius: 12px;
      --radius-lg: 18px;
    }

    .app { display: flex; height: 100vh; overflow: hidden; background: var(--gray-50); }

    /* ── Sidebar ── */
    .sidebar {
      width: 256px; min-width: 256px; background: var(--navy);
      display: flex; flex-direction: column; height: 100vh; overflow-y: auto;
      position: relative; z-index: 10;
    }
    .sidebar-logo {
      padding: 28px 24px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .sidebar-logo-title {
      font-family: 'Fraunces', serif; font-size: 18px; font-weight: 600;
      color: #fff; line-height: 1.2;
    }
    .sidebar-logo-sub { font-size: 11px; color: rgba(255,255,255,0.45); letter-spacing: 0.08em; margin-top: 4px; text-transform: uppercase; }
    .sidebar-role-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(29,111,232,0.25); color: #60A5FA;
      font-size: 11px; font-weight: 600; padding: 4px 10px;
      border-radius: 20px; margin-top: 10px; letter-spacing: 0.04em;
    }
    .sidebar-nav { flex: 1; padding: 16px 12px; }
    .sidebar-section-label {
      font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.3);
      letter-spacing: 0.12em; text-transform: uppercase;
      padding: 12px 12px 6px;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 12px; border-radius: 10px; cursor: pointer;
      color: rgba(255,255,255,0.6); font-size: 14px; font-weight: 400;
      transition: all 0.15s; margin-bottom: 2px;
    }
    .sidebar-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.9); }
    .sidebar-item.active {
      background: rgba(29,111,232,0.2); color: #fff; font-weight: 500;
    }
    .sidebar-item.active .nav-icon { color: #60A5FA; }
    .nav-icon { font-size: 16px; width: 20px; text-align: center; flex-shrink: 0; }
    .sidebar-bottom {
      padding: 16px 12px; border-top: 1px solid rgba(255,255,255,0.08);
    }
    .sidebar-user {
      display: flex; align-items: center; gap: 10px;
      padding: 10px 12px; border-radius: 10px;
    }
    .avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(135deg, var(--blue), var(--accent));
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 600; color: #fff; flex-shrink: 0;
    }
    .sidebar-user-name { font-size: 13px; font-weight: 500; color: #fff; }
    .sidebar-user-role { font-size: 11px; color: rgba(255,255,255,0.4); }
    .switch-role-btn {
      width: 100%; margin-top: 8px; padding: 9px;
      background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1);
      border-radius: 9px; color: rgba(255,255,255,0.6); font-size: 12px;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
      transition: all 0.15s; font-weight: 500;
    }
    .switch-role-btn:hover { background: rgba(255,255,255,0.12); color: #fff; }

    /* ── Main Content ── */
    .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    .topbar {
      height: 60px; background: var(--white); border-bottom: 1px solid var(--gray-200);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 28px; flex-shrink: 0;
    }
    .topbar-title { font-size: 17px; font-weight: 600; color: var(--gray-800); }
    .topbar-right { display: flex; align-items: center; gap: 12px; }
    .notif-btn {
      width: 36px; height: 36px; border-radius: 9px; border: 1px solid var(--gray-200);
      background: var(--white); cursor: pointer; display: flex; align-items: center;
      justify-content: center; font-size: 16px; position: relative;
    }
    .notif-dot {
      position: absolute; top: 6px; right: 6px;
      width: 7px; height: 7px; border-radius: 50%; background: var(--red);
      border: 2px solid white;
    }
    .content { flex: 1; overflow-y: auto; padding: 28px; }

    /* ── Cards ── */
    .card {
      background: var(--white); border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm); border: 1px solid var(--gray-200);
    }
    .card-header {
      padding: 20px 24px 16px; border-bottom: 1px solid var(--gray-100);
      display: flex; align-items: center; justify-content: space-between;
    }
    .card-title { font-size: 15px; font-weight: 600; color: var(--gray-800); }
    .card-body { padding: 20px 24px; }

    /* ── Stats Row ── */
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
    .stat-card {
      background: var(--white); border-radius: var(--radius-lg);
      border: 1px solid var(--gray-200); box-shadow: var(--shadow-sm);
      padding: 20px 22px; position: relative; overflow: hidden;
    }
    .stat-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    }
    .stat-card.blue::before { background: var(--blue); }
    .stat-card.green::before { background: var(--green); }
    .stat-card.amber::before { background: var(--amber); }
    .stat-card.purple::before { background: var(--purple); }
    .stat-icon {
      width: 38px; height: 38px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; margin-bottom: 14px;
    }
    .stat-icon.blue { background: #EBF2FD; }
    .stat-icon.green { background: #D1FAE5; }
    .stat-icon.amber { background: #FEF3C7; }
    .stat-icon.purple { background: #EDE9FE; }
    .stat-value { font-size: 28px; font-weight: 700; color: var(--gray-800); font-family: 'Fraunces', serif; line-height: 1; }
    .stat-label { font-size: 12px; color: var(--gray-400); margin-top: 4px; font-weight: 500; }
    .stat-change { font-size: 11px; margin-top: 8px; font-weight: 600; }
    .stat-change.up { color: var(--green); }

    /* ── Grids ── */
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
    .three-col { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 24px; }

    /* ── Badges ── */
    .badge {
      display: inline-flex; align-items: center; padding: 3px 10px;
      border-radius: 20px; font-size: 11px; font-weight: 600;
    }
    .badge-blue { background: var(--blue-light); color: var(--blue); }
    .badge-green { background: #D1FAE5; color: #065F46; }
    .badge-amber { background: #FEF3C7; color: #92400E; }
    .badge-red { background: #FEE2E2; color: #991B1B; }
    .badge-gray { background: var(--gray-100); color: var(--gray-600); }
    .badge-purple { background: #EDE9FE; color: #5B21B6; }

    /* ── Buttons ── */
    .btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 16px; border-radius: 9px; font-size: 13px;
      font-weight: 500; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif;
      transition: all 0.15s;
    }
    .btn-primary { background: var(--blue); color: white; }
    .btn-primary:hover { background: #1558C0; }
    .btn-outline {
      background: white; color: var(--gray-600);
      border: 1px solid var(--gray-200);
    }
    .btn-outline:hover { background: var(--gray-50); border-color: var(--gray-400); }
    .btn-sm { padding: 6px 12px; font-size: 12px; }
    .btn-ghost { background: transparent; color: var(--blue); }
    .btn-ghost:hover { background: var(--blue-light); }

    /* ── Table ── */
    .table { width: 100%; border-collapse: collapse; }
    .table th {
      text-align: left; padding: 10px 16px; font-size: 11px; font-weight: 600;
      color: var(--gray-400); text-transform: uppercase; letter-spacing: 0.06em;
      background: var(--gray-50); border-bottom: 1px solid var(--gray-200);
    }
    .table td {
      padding: 13px 16px; font-size: 13px; color: var(--gray-800);
      border-bottom: 1px solid var(--gray-100);
    }
    .table tr:last-child td { border-bottom: none; }
    .table tr:hover td { background: var(--gray-50); }

    /* ── Progress ── */
    .progress-bar {
      height: 6px; background: var(--gray-200); border-radius: 3px; overflow: hidden;
    }
    .progress-fill { height: 100%; border-radius: 3px; background: var(--blue); transition: width 0.6s; }
    .progress-fill.green { background: var(--green); }
    .progress-fill.amber { background: var(--amber); }

    /* ── Tags ── */
    .school-tag {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 14px; border-radius: 10px; background: var(--gray-50);
      border: 1px solid var(--gray-200); margin-bottom: 8px;
    }
    .school-name { font-size: 13px; font-weight: 500; color: var(--gray-800); }
    .school-meta { font-size: 11px; color: var(--gray-400); margin-top: 1px; }

    /* ── Input ── */
    .input {
      width: 100%; padding: 9px 13px; border: 1px solid var(--gray-200);
      border-radius: 9px; font-size: 13px; font-family: 'DM Sans', sans-serif;
      color: var(--gray-800); background: white; outline: none;
      transition: border-color 0.15s;
    }
    .input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(29,111,232,0.1); }
    textarea.input { resize: vertical; min-height: 80px; }

    /* ── Task ── */
    .task-item {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 0; border-bottom: 1px solid var(--gray-100);
    }
    .task-item:last-child { border-bottom: none; }
    .task-check {
      width: 18px; height: 18px; border-radius: 5px; border: 2px solid var(--gray-300);
      flex-shrink: 0; margin-top: 1px; cursor: pointer; display: flex;
      align-items: center; justify-content: center; transition: all 0.15s;
    }
    .task-check.checked { background: var(--green); border-color: var(--green); color: white; font-size: 10px; }
    .task-text { font-size: 13px; color: var(--gray-800); line-height: 1.4; }
    .task-text.done { color: var(--gray-400); text-decoration: line-through; }
    .task-due { font-size: 11px; color: var(--gray-400); margin-top: 2px; }

    /* ── Message ── */
    .msg-thread { display: flex; flex-direction: column; gap: 14px; }
    .msg-bubble { display: flex; gap: 10px; align-items: flex-start; }
    .msg-bubble.mine { flex-direction: row-reverse; }
    .msg-avatar { width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: white; }
    .msg-content { max-width: 70%; }
    .msg-text {
      padding: 10px 14px; border-radius: 14px; font-size: 13px; line-height: 1.5;
      background: var(--gray-100); color: var(--gray-800);
    }
    .msg-bubble.mine .msg-text { background: var(--blue); color: white; }
    .msg-meta { font-size: 10px; color: var(--gray-400); margin-top: 3px; padding: 0 4px; }
    .msg-bubble.mine .msg-meta { text-align: right; }
    .msg-input-row { display: flex; gap: 10px; margin-top: 16px; align-items: center; }

    /* ── Session ── */
    .session-item {
      display: flex; align-items: center; gap: 14px;
      padding: 14px 0; border-bottom: 1px solid var(--gray-100);
    }
    .session-item:last-child { border-bottom: none; }
    .session-date-box {
      width: 46px; height: 50px; border-radius: 10px; background: var(--blue-light);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .session-month { font-size: 9px; font-weight: 700; color: var(--blue); text-transform: uppercase; letter-spacing: 0.06em; }
    .session-day { font-size: 22px; font-weight: 700; color: var(--navy); font-family: 'Fraunces', serif; line-height: 1; }
    .session-info { flex: 1; }
    .session-title { font-size: 13px; font-weight: 500; color: var(--gray-800); }
    .session-subtitle { font-size: 12px; color: var(--gray-400); margin-top: 2px; }

    /* ── Login ── */
    .login-wrap {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, var(--navy) 0%, #1A3A5C 60%, #1D6FE8 100%);
    }
    .login-card {
      background: white; border-radius: 24px; padding: 48px 44px;
      width: 420px; box-shadow: 0 24px 80px rgba(0,0,0,0.25);
    }
    .login-logo { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 600; color: var(--navy); margin-bottom: 4px; }
    .login-tagline { font-size: 13px; color: var(--gray-400); margin-bottom: 36px; }
    .login-label { font-size: 12px; font-weight: 600; color: var(--gray-600); margin-bottom: 6px; display: block; }
    .login-input {
      width: 100%; padding: 11px 14px; border: 1.5px solid var(--gray-200);
      border-radius: 10px; font-size: 14px; font-family: 'DM Sans', sans-serif;
      color: var(--gray-800); outline: none; margin-bottom: 16px;
      transition: border-color 0.15s;
    }
    .login-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(29,111,232,0.1); }
    .login-role-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 24px; }
    .role-btn {
      padding: 12px; border-radius: 10px; border: 2px solid var(--gray-200);
      background: white; cursor: pointer; text-align: center;
      font-family: 'DM Sans', sans-serif; transition: all 0.15s;
    }
    .role-btn.selected { border-color: var(--blue); background: var(--blue-light); }
    .role-btn-icon { font-size: 22px; margin-bottom: 4px; }
    .role-btn-label { font-size: 13px; font-weight: 600; color: var(--gray-800); }
    .role-btn.selected .role-btn-label { color: var(--blue); }
    .login-btn {
      width: 100%; padding: 13px; background: var(--blue); color: white;
      border: none; border-radius: 10px; font-size: 15px; font-weight: 600;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
      transition: background 0.15s;
    }
    .login-btn:hover { background: #1558C0; }
    .login-demo { text-align: center; margin-top: 16px; font-size: 12px; color: var(--gray-400); }

    /* ── Scroll ── */
    .content::-webkit-scrollbar { width: 5px; }
    .content::-webkit-scrollbar-track { background: transparent; }
    .content::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 3px; }

    /* ── Page header ── */
    .page-header { margin-bottom: 24px; }
    .page-title { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 600; color: var(--navy); }
    .page-sub { font-size: 13px; color: var(--gray-400); margin-top: 3px; }

    /* ── Misc ── */
    .divider { height: 1px; background: var(--gray-200); margin: 16px 0; }
    .dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; margin-right: 6px; }
    .dot-green { background: var(--green); }
    .dot-amber { background: var(--amber); }
    .dot-red { background: var(--red); }
    .flex-row { display: flex; align-items: center; gap: 10px; }
    .flex-between { display: flex; align-items: center; justify-content: space-between; }
    .mt-4 { margin-top: 4px; }
    .mt-8 { margin-top: 8px; }
    .mt-16 { margin-top: 16px; }
    .mb-16 { margin-bottom: 16px; }
    .mb-8 { margin-bottom: 8px; }
    .text-sm { font-size: 12px; }
    .text-xs { font-size: 11px; }
    .text-muted { color: var(--gray-400); }
    .text-bold { font-weight: 600; }
    .pill-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }

    .client-row {
      display: flex; align-items: center; gap: 14px;
      padding: 12px 0; border-bottom: 1px solid var(--gray-100);
    }
    .client-row:last-child { border-bottom: none; }
    .client-info { flex: 1; }
    .client-name { font-size: 14px; font-weight: 500; color: var(--gray-800); }
    .client-meta { font-size: 12px; color: var(--gray-400); margin-top: 1px; }

    .college-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 0; border-bottom: 1px solid var(--gray-100);
    }
    .college-row:last-child { border-bottom: none; }
    .college-name { font-size: 13px; font-weight: 500; color: var(--gray-800); }
    .college-sub { font-size: 11px; color: var(--gray-400); margin-top: 2px; }
    .doc-item {
      display: flex; align-items: center; gap: 12px;
      padding: 11px 0; border-bottom: 1px solid var(--gray-100);
    }
    .doc-item:last-child { border-bottom: none; }
    .doc-icon {
      width: 36px; height: 36px; border-radius: 9px; display: flex;
      align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0;
    }
    .doc-name { font-size: 13px; font-weight: 500; color: var(--gray-800); }
    .doc-meta { font-size: 11px; color: var(--gray-400); }
    .goal-ring {
      width: 100px; height: 100px;
      border-radius: 50%; background: conic-gradient(var(--blue) 0% 68%, var(--gray-200) 68%);
      display: flex; align-items: center; justify-content: center;
      position: relative; flex-shrink: 0;
    }
    .goal-ring-inner {
      width: 72px; height: 72px; border-radius: 50%; background: white;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
    }
    .goal-pct { font-size: 20px; font-weight: 700; color: var(--navy); font-family: 'Fraunces', serif; line-height: 1; }
    .goal-pct-label { font-size: 9px; color: var(--gray-400); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  `}</style>
);

// ─── Data ───────────────────────────────────────────────────────────────────
const CLIENTS = [
  { id: 1, name: "Alex Martinez", grade: "12th Grade", service: "College Admissions", status: "Active", progress: 72, avatar: "AM", initials: "AM" },
  { id: 2, name: "Sophie Chen", grade: "11th Grade", service: "EF Coaching", status: "Active", progress: 45, avatar: "SC", initials: "SC" },
  { id: 3, name: "Jordan Patel", grade: "12th Grade", service: "College Admissions", status: "Active", progress: 88, avatar: "JP", initials: "JP" },
  { id: 4, name: "Emma Wilson", grade: "10th Grade", service: "Career Counseling", status: "On Hold", progress: 30, avatar: "EW", initials: "EW" },
  { id: 5, name: "Marcus Lee", grade: "12th Grade", service: "College Admissions", status: "Active", progress: 60, avatar: "ML", initials: "ML" },
];

const SESSIONS = [
  { id: 1, client: "Alex Martinez", date: "Mar 3", month: "Mar", day: "3", type: "Essay Review", time: "3:00 PM", duration: "60 min" },
  { id: 2, client: "Sophie Chen", date: "Mar 5", month: "Mar", day: "5", type: "EF Coaching Check-in", time: "4:30 PM", duration: "45 min" },
  { id: 3, client: "Jordan Patel", date: "Mar 7", month: "Mar", day: "7", type: "College List Strategy", time: "2:00 PM", duration: "60 min" },
  { id: 4, client: "Marcus Lee", date: "Mar 10", month: "Mar", day: "10", type: "Application Review", time: "5:00 PM", duration: "60 min" },
];

const COLLEGES = [
  { name: "Duke University", deadline: "Jan 1", type: "ED1", status: "Accepted", fit: "Reach" },
  { name: "UNC Chapel Hill", deadline: "Jan 15", type: "RD", status: "In Progress", fit: "Match" },
  { name: "Wake Forest", deadline: "Nov 15", type: "ED2", status: "In Progress", fit: "Match" },
  { name: "Elon University", deadline: "Feb 1", type: "RD", status: "Submitted", fit: "Safety" },
  { name: "App State", deadline: "Mar 1", type: "RD", status: "Not Started", fit: "Safety" },
];

const TASKS = [
  { id: 1, text: "Complete UNC Common App supplement essay", done: false, due: "Due Mar 5", category: "Essay" },
  { id: 2, text: "Request rec letter from Mr. Thompson", done: true, due: "Done", category: "Recs" },
  { id: 3, text: "Submit SAT scores to Wake Forest", done: false, due: "Due Mar 3", category: "Scores" },
  { id: 4, text: "Review activity list with Dr. Fine", done: true, due: "Done", category: "Review" },
  { id: 5, text: "Draft 'Why Duke' supplemental essay", done: false, due: "Due Mar 8", category: "Essay" },
  { id: 6, text: "Complete FAFSA form", done: false, due: "Due Mar 10", category: "Financial" },
];

const EF_GOALS = [
  { id: 1, text: "Study for 45 min before checking phone", done: true, due: "Daily" },
  { id: 2, text: "Write in planner each morning", done: true, due: "Daily" },
  { id: 3, text: "Complete all homework before 9 PM", done: false, due: "Daily" },
  { id: 4, text: "Attend study hall Tuesday/Thursday", done: false, due: "Weekly" },
  { id: 5, text: "Review weekly goals with Dr. Fine", done: true, due: "Weekly" },
];

const MESSAGES = [
  { id: 1, from: "Dr. Fine", mine: false, text: "Hi Alex! I reviewed your Common App essay draft — great opening paragraph. Let's work on strengthening your conclusion in our next session.", time: "Yesterday 2:14 PM", avatar: "KF", color: "#1D6FE8" },
  { id: 2, from: "Alex", mine: true, text: "Thank you so much! I had a feeling the ending felt rushed. Should I revise it before Thursday?", time: "Yesterday 2:45 PM", avatar: "AM", color: "#10B981" },
  { id: 3, from: "Dr. Fine", mine: false, text: "Yes, give it a try! Focus on tying back to your core theme. No pressure — just a draft so we have something to work from together.", time: "Yesterday 3:02 PM", avatar: "KF", color: "#1D6FE8" },
  { id: 4, from: "Alex", mine: true, text: "Will do! Also — do you know if UNC has a word limit on the 'why us' essay?", time: "Today 9:18 AM", avatar: "AM", color: "#10B981" },
];

const DOCS = [
  { name: "Common App Essay v3.pdf", updated: "Feb 28", type: "Essay", icon: "📄", color: "#EBF2FD" },
  { name: "College List Master.xlsx", updated: "Feb 25", type: "Planning", icon: "📊", color: "#D1FAE5" },
  { name: "Activity List Draft.docx", updated: "Feb 20", type: "Document", icon: "📝", color: "#FEF3C7" },
  { name: "EF Weekly Goals.pdf", updated: "Feb 18", type: "Coaching", icon: "🎯", color: "#EDE9FE" },
  { name: "FAFSA Checklist.pdf", updated: "Feb 10", type: "Financial", icon: "📋", color: "#FEE2E2" },
];

const FIT_COLORS = { Reach: "badge-red", Match: "badge-blue", Safety: "badge-green" };
const STATUS_COLORS = {
  "Accepted": "badge-green", "In Progress": "badge-amber",
  "Submitted": "badge-blue", "Not Started": "badge-gray"
};
const AVATAR_COLORS = ["#1D6FE8", "#10B981", "#8B5CF6", "#F59E0B", "#EF4444"];

// ─── Components ─────────────────────────────────────────────────────────────
function StatCard({ icon, value, label, change, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
      {change && <div className="stat-change up">↑ {change}</div>}
    </div>
  );
}

function TaskItem({ task, onToggle }) {
  return (
    <div className="task-item">
      <div className={`task-check ${task.done ? "checked" : ""}`} onClick={() => onToggle(task.id)}>
        {task.done && "✓"}
      </div>
      <div style={{ flex: 1 }}>
        <div className={`task-text ${task.done ? "done" : ""}`}>{task.text}</div>
        <div className="task-due">{task.due}</div>
      </div>
      <span className={`badge ${task.done ? "badge-green" : "badge-amber"} text-xs`}>{task.category}</span>
    </div>
  );
}

// ─── Admin Pages ─────────────────────────────────────────────────────────────
function AdminOverview() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Good morning, Dr. Fine 👋</div>
        <div className="page-sub">Thursday, February 26 • Here's what's happening today</div>
      </div>

      <div className="stats-grid">
        <StatCard icon="👥" value="18" label="Active Clients" change="2 this month" color="blue" />
        <StatCard icon="📅" value="4" label="Sessions This Week" color="green" />
        <StatCard icon="🎓" value="12" label="Applications In Progress" change="3 submitted" color="amber" />
        <StatCard icon="✅" value="87%" label="Avg. Goal Completion" change="5% vs last month" color="purple" />
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Active Clients</div>
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {CLIENTS.map((c, i) => (
              <div className="client-row" key={c.id}>
                <div className="avatar" style={{ background: AVATAR_COLORS[i % 5] }}>{c.initials}</div>
                <div className="client-info">
                  <div className="client-name">{c.name}</div>
                  <div className="client-meta">{c.grade} · {c.service}</div>
                </div>
                <div style={{ width: 80, textAlign: 'right' }}>
                  <div className="text-sm text-bold" style={{ color: 'var(--gray-800)' }}>{c.progress}%</div>
                  <div className="progress-bar mt-4" style={{ width: 80 }}>
                    <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                  </div>
                </div>
                <span className={`badge ${c.status === "Active" ? "badge-green" : "badge-gray"}`}>{c.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Upcoming Sessions</div>
            <button className="btn btn-primary btn-sm">+ New</button>
          </div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {SESSIONS.map(s => (
              <div className="session-item" key={s.id}>
                <div className="session-date-box">
                  <div className="session-month">{s.month}</div>
                  <div className="session-day">{s.day}</div>
                </div>
                <div className="session-info">
                  <div className="session-title">{s.type}</div>
                  <div className="session-subtitle">{s.client} · {s.time} · {s.duration}</div>
                </div>
                <button className="btn btn-ghost btn-sm">Notes</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminClients() {
  const [search, setSearch] = useState("");
  const filtered = CLIENTS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div className="flex-between mb-16">
        <div className="page-header" style={{ margin: 0 }}>
          <div className="page-title">Client Management</div>
          <div className="page-sub">All active and past clients</div>
        </div>
        <button className="btn btn-primary">+ Add Client</button>
      </div>
      <div className="mb-16">
        <input className="input" placeholder="🔍  Search clients..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }} />
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Service</th>
              <th>Grade</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id}>
                <td>
                  <div className="flex-row">
                    <div className="avatar" style={{ background: AVATAR_COLORS[i % 5], width: 32, height: 32, fontSize: 12 }}>{c.initials}</div>
                    <div>
                      <div style={{ fontWeight: 500 }}>{c.name}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-blue">{c.service}</span></td>
                <td style={{ color: 'var(--gray-600)' }}>{c.grade}</td>
                <td>
                  <div className="flex-row">
                    <div className="progress-bar" style={{ width: 80 }}>
                      <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                    </div>
                    <span className="text-sm text-muted">{c.progress}%</span>
                  </div>
                </td>
                <td><span className={`badge ${c.status === "Active" ? "badge-green" : "badge-gray"}`}>{c.status}</span></td>
                <td>
                  <div className="flex-row">
                    <button className="btn btn-outline btn-sm">Profile</button>
                    <button className="btn btn-ghost btn-sm">Notes</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminSessions() {
  const [note, setNote] = useState("");
  return (
    <div>
      <div className="flex-between mb-16">
        <div className="page-header" style={{ margin: 0 }}>
          <div className="page-title">Sessions & Notes</div>
          <div className="page-sub">Schedule, track, and document client sessions</div>
        </div>
        <button className="btn btn-primary">+ Schedule Session</button>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header"><div className="card-title">Upcoming Sessions</div></div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {SESSIONS.map(s => (
              <div className="session-item" key={s.id}>
                <div className="session-date-box">
                  <div className="session-month">{s.month}</div>
                  <div className="session-day">{s.day}</div>
                </div>
                <div className="session-info">
                  <div className="session-title">{s.type}</div>
                  <div className="session-subtitle">{s.client} · {s.time}</div>
                </div>
                <span className="badge badge-blue">{s.duration}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Session Notes</div></div>
          <div className="card-body">
            <div className="mb-8"><label className="login-label">Client</label>
              <select className="input"><option>Alex Martinez</option><option>Sophie Chen</option><option>Jordan Patel</option></select>
            </div>
            <div className="mb-8"><label className="login-label">Session Date</label>
              <input type="date" className="input" defaultValue="2026-03-03" />
            </div>
            <div className="mb-16"><label className="login-label">Session Notes</label>
              <textarea className="input" placeholder="Document what was discussed, next steps, action items..." value={note} onChange={e => setNote(e.target.value)} style={{ height: 140 }} />
            </div>
            <button className="btn btn-primary" style={{ width: "100%" }}>Save Notes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminMessages() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(MESSAGES);
  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { id: msgs.length + 1, from: "Dr. Fine", mine: true, text: input, time: "Just now", avatar: "KF", color: "#1D6FE8" }]);
    setInput("");
  };
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Messaging</div>
        <div className="page-sub">Secure messaging with your clients</div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header"><div className="card-title">Conversations</div></div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {CLIENTS.map((c, i) => (
              <div className="client-row" key={c.id} style={{ cursor: "pointer", padding: "12px 8px", borderRadius: 10 }}>
                <div className="avatar" style={{ background: AVATAR_COLORS[i % 5] }}>{c.initials}</div>
                <div className="client-info">
                  <div className="client-name">{c.name}</div>
                  <div className="client-meta">Tap to open conversation</div>
                </div>
                {i === 0 && <div className="notif-dot" style={{ position: "static", width: 8, height: 8 }} />}
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="card-header">
            <div className="flex-row">
              <div className="avatar" style={{ background: "#10B981" }}>AM</div>
              <div>
                <div className="card-title">Alex Martinez</div>
                <div className="text-xs text-muted"><span className="dot dot-green" />Active now</div>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ flex: 1, overflowY: "auto" }}>
            <div className="msg-thread">
              {msgs.map(m => (
                <div key={m.id} className={`msg-bubble ${m.mine ? "mine" : ""}`}>
                  <div className="msg-avatar" style={{ background: m.color }}>{m.avatar}</div>
                  <div className="msg-content">
                    <div className="msg-text">{m.text}</div>
                    <div className="msg-meta">{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="msg-input-row">
              <input className="input" placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} style={{ flex: 1 }} />
              <button className="btn btn-primary" onClick={send}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student Pages ───────────────────────────────────────────────────────────
function StudentOverview() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome back, Alex 🎓</div>
        <div className="page-sub">Let's keep your momentum going — you're doing great!</div>
      </div>
      <div className="stats-grid">
        <StatCard icon="🏫" value="5" label="Colleges on List" color="blue" />
        <StatCard icon="✅" value="1" label="Accepted!" change="Duke ED" color="green" />
        <StatCard icon="📝" value="3" label="Essays Remaining" color="amber" />
        <StatCard icon="📅" value="Mar 3" label="Next Session" color="purple" />
      </div>
      <div className="three-col">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Application Tracker</div>
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {COLLEGES.map(c => (
              <div className="college-row" key={c.name}>
                <div>
                  <div className="college-name">{c.name}</div>
                  <div className="college-sub">{c.type} · Due {c.deadline}</div>
                </div>
                <div className="flex-row">
                  <span className={`badge ${FIT_COLORS[c.fit]}`}>{c.fit}</span>
                  <span className={`badge ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="card mb-16">
            <div className="card-header"><div className="card-title">Weekly Progress</div></div>
            <div className="card-body" style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div className="goal-ring">
                <div className="goal-ring-inner">
                  <div className="goal-pct">68%</div>
                  <div className="goal-pct-label">Done</div>
                </div>
              </div>
              <div>
                <div className="text-sm text-bold" style={{ color: "var(--navy)" }}>Great week!</div>
                <div className="text-xs text-muted mt-4">4 of 6 goals complete</div>
                <div className="text-xs text-muted mt-4">Keep up the work</div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Next Session</div></div>
            <div className="card-body">
              <div className="session-date-box" style={{ width: "100%", height: 60, flexDirection: "row", gap: 12 }}>
                <div className="session-day" style={{ fontSize: 30 }}>3</div>
                <div>
                  <div className="session-month">March</div>
                  <div className="session-title" style={{ fontSize: 12 }}>Essay Review · 3:00 PM</div>
                </div>
              </div>
              <button className="btn btn-outline btn-sm mt-8" style={{ width: "100%" }}>📹 Join Zoom</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentTracker() {
  const [colleges, setColleges] = useState(COLLEGES);
  return (
    <div>
      <div className="flex-between mb-16">
        <div className="page-header" style={{ margin: 0 }}>
          <div className="page-title">College Application Tracker</div>
          <div className="page-sub">Track every school, deadline, and status</div>
        </div>
        <button className="btn btn-primary">+ Add School</button>
      </div>
      <div className="card mb-16">
        <div className="card-body">
          <div className="flex-row">
            <div style={{ flex: 1 }}>
              <div className="text-sm text-muted mb-8">Overall Progress</div>
              <div className="progress-bar" style={{ height: 10 }}>
                <div className="progress-fill" style={{ width: "62%" }} />
              </div>
            </div>
            <div className="text-bold" style={{ color: "var(--navy)", fontSize: 22, fontFamily: "Fraunces, serif" }}>62%</div>
          </div>
          <div className="flex-row mt-8" style={{ gap: 20 }}>
            {[["Reach", "badge-red", 1], ["Match", "badge-blue", 2], ["Safety", "badge-green", 2]].map(([l, b, n]) => (
              <div key={l} className="flex-row">
                <span className={`badge ${b}`}>{l}</span>
                <span className="text-sm text-muted">{n} schools</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>School</th>
              <th>Type</th>
              <th>Deadline</th>
              <th>Fit</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {colleges.map(c => (
              <tr key={c.name}>
                <td style={{ fontWeight: 500 }}>{c.name}</td>
                <td><span className="badge badge-gray">{c.type}</span></td>
                <td style={{ color: "var(--gray-600)" }}>{c.deadline}</td>
                <td><span className={`badge ${FIT_COLORS[c.fit]}`}>{c.fit}</span></td>
                <td><span className={`badge ${STATUS_COLORS[c.status]}`}>{c.status}</span></td>
                <td>
                  <button className="btn btn-outline btn-sm">Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StudentGoals() {
  const [tasks, setTasks] = useState(TASKS);
  const [efGoals, setEfGoals] = useState(EF_GOALS);
  const toggle = (list, setList, id) => setList(list.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const done = tasks.filter(t => t.done).length;

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Goal & Task Board</div>
        <div className="page-sub">Your action items, organized by Dr. Fine</div>
      </div>
      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Application To-Dos</div>
              <div className="text-xs text-muted mt-4">{done} of {tasks.length} complete</div>
            </div>
            <div className="progress-bar" style={{ width: 80 }}>
              <div className="progress-fill" style={{ width: `${Math.round(done / tasks.length * 100)}%` }} />
            </div>
          </div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {tasks.map(t => <TaskItem key={t.id} task={t} onToggle={(id) => toggle(tasks, setTasks, id)} />)}
          </div>
        </div>
        <div>
          <div className="card mb-16">
            <div className="card-header">
              <div>
                <div className="card-title">EF Coaching Goals</div>
                <div className="text-xs text-muted mt-4">This week's habits</div>
              </div>
              <div className="goal-ring" style={{ width: 70, height: 70, background: `conic-gradient(var(--green) 0% ${Math.round(efGoals.filter(g=>g.done).length/efGoals.length*100)}%, var(--gray-200) ${Math.round(efGoals.filter(g=>g.done).length/efGoals.length*100)}%)` }}>
                <div className="goal-ring-inner" style={{ width: 50, height: 50 }}>
                  <div className="goal-pct" style={{ fontSize: 14 }}>{Math.round(efGoals.filter(g=>g.done).length/efGoals.length*100)}%</div>
                </div>
              </div>
            </div>
            <div className="card-body" style={{ padding: "8px 24px" }}>
              {efGoals.map(g => (
                <div className="task-item" key={g.id}>
                  <div className={`task-check ${g.done ? "checked" : ""}`} onClick={() => toggle(efGoals, setEfGoals, g.id)}>
                    {g.done && "✓"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className={`task-text ${g.done ? "done" : ""}`}>{g.text}</div>
                    <div className="task-due">{g.due}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Upcoming Deadlines</div></div>
            <div className="card-body" style={{ padding: "8px 24px" }}>
              {[
                { school: "UNC Chapel Hill", date: "Mar 5", urgency: "Soon" },
                { school: "Wake Forest", date: "Mar 8", urgency: "This Month" },
                { school: "FAFSA", date: "Mar 10", urgency: "This Month" },
              ].map(d => (
                <div key={d.school} className="session-item">
                  <div className="session-date-box">
                    <div className="session-month">Mar</div>
                    <div className="session-day">{d.date.split(" ")[1]}</div>
                  </div>
                  <div className="session-info">
                    <div className="session-title">{d.school}</div>
                    <div className="session-subtitle">{d.urgency}</div>
                  </div>
                  <span className={`badge ${d.urgency === "Soon" ? "badge-red" : "badge-amber"}`}>{d.urgency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentMessages() {
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState(MESSAGES);
  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { id: msgs.length + 1, from: "Alex", mine: true, text: input, time: "Just now", avatar: "AM", color: "#10B981" }]);
    setInput("");
  };
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Messages & Documents</div>
        <div className="page-sub">Stay connected with Dr. Fine and access your files</div>
      </div>
      <div className="two-col">
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="card-header">
            <div className="flex-row">
              <div className="avatar" style={{ background: "#1D6FE8" }}>KF</div>
              <div>
                <div className="card-title">Dr. Fine</div>
                <div className="text-xs text-muted"><span className="dot dot-green" />Online</div>
              </div>
            </div>
          </div>
          <div className="card-body" style={{ flex: 1 }}>
            <div className="msg-thread">
              {msgs.map(m => (
                <div key={m.id} className={`msg-bubble ${m.mine ? "mine" : ""}`}>
                  <div className="msg-avatar" style={{ background: m.color }}>{m.avatar}</div>
                  <div className="msg-content">
                    <div className="msg-text">{m.text}</div>
                    <div className="msg-meta">{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="msg-input-row">
              <input className="input" placeholder="Message Dr. Fine..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} style={{ flex: 1 }} />
              <button className="btn btn-primary" onClick={send}>Send</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">My Documents</div>
            <button className="btn btn-outline btn-sm">Upload</button>
          </div>
          <div className="card-body" style={{ padding: "8px 24px" }}>
            {DOCS.map(d => (
              <div className="doc-item" key={d.name}>
                <div className="doc-icon" style={{ background: d.color }}>{d.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="doc-name">{d.name}</div>
                  <div className="doc-meta">Updated {d.updated}</div>
                </div>
                <span className="badge badge-gray">{d.type}</span>
              </div>
            ))}
          </div>
          <div className="divider" style={{ margin: "0 24px" }} />
          <div className="card-body" style={{ paddingTop: 12 }}>
            <div className="text-sm text-bold mb-8" style={{ color: "var(--gray-800)" }}>Free Resources</div>
            {["Essay Writing Guide.pdf", "College Visit Checklist.pdf", "Financial Aid Overview.pdf"].map(r => (
              <div key={r} className="flex-row mt-8">
                <span style={{ fontSize: 14 }}>📎</span>
                <span className="text-sm" style={{ color: "var(--blue)", cursor: "pointer" }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Login Screen ────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [role, setRole] = useState("student");
  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-logo">Fine Educational Solutions</div>
        <div className="login-tagline">Strategic, Ethical, and Sane College Counseling</div>

        <div className="login-role-toggle">
          {[["student", "🎓", "Student"], ["admin", "👩‍🏫", "Counselor"]].map(([r, icon, label]) => (
            <button key={r} className={`role-btn ${role === r ? "selected" : ""}`} onClick={() => setRole(r)}>
              <div className="role-btn-icon">{icon}</div>
              <div className="role-btn-label">{label}</div>
            </button>
          ))}
        </div>

        <label className="login-label">Email Address</label>
        <input className="login-input" type="email" placeholder={role === "admin" ? "kathy@fineeducational.com" : "student@email.com"} />

        <label className="login-label">Password</label>
        <input className="login-input" type="password" placeholder="••••••••" />

        <button className="login-btn" onClick={() => onLogin(role)}>
          Sign In as {role === "admin" ? "Counselor" : "Student"}
        </button>
        <div className="login-demo">Demo mode — click Sign In to explore</div>
      </div>
    </div>
  );
}

// ─── Layout ──────────────────────────────────────────────────────────────────
const ADMIN_NAV = [
  { key: "overview", label: "Overview", icon: "🏠" },
  { key: "clients", label: "Clients", icon: "👥" },
  { key: "sessions", label: "Sessions & Notes", icon: "📅" },
  { key: "messages", label: "Messaging", icon: "💬" },
];
const STUDENT_NAV = [
  { key: "overview", label: "My Dashboard", icon: "🏠" },
  { key: "tracker", label: "College Tracker", icon: "🏫" },
  { key: "goals", label: "Goals & Tasks", icon: "🎯" },
  { key: "messages", label: "Messages & Docs", icon: "💬" },
];

function Sidebar({ role, active, onNav, onSwitchRole }) {
  const nav = role === "admin" ? ADMIN_NAV : STUDENT_NAV;
  const name = role === "admin" ? "Dr. Fine" : "Alex Martinez";
  const initials = role === "admin" ? "KF" : "AM";
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-title">Fine Educational<br />Solutions</div>
        <div className="sidebar-logo-sub">Student Portal</div>
        <div className="sidebar-role-badge">
          {role === "admin" ? "👩‍🏫 Counselor" : "🎓 Student"}
        </div>
      </div>
      <div className="sidebar-nav">
        <div className="sidebar-section-label">Navigation</div>
        {nav.map(item => (
          <div
            key={item.key}
            className={`sidebar-item ${active === item.key ? "active" : ""}`}
            onClick={() => onNav(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>
      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="avatar">{initials}</div>
          <div>
            <div className="sidebar-user-name">{name}</div>
            <div className="sidebar-user-role">{role === "admin" ? "Educational Consultant" : "Class of 2026"}</div>
          </div>
        </div>
        <button className="switch-role-btn" onClick={onSwitchRole}>
          ⇄ Switch to {role === "admin" ? "Student" : "Counselor"} view
        </button>
      </div>
    </div>
  );
}

const PAGE_TITLES = {
  overview: "Overview", clients: "Clients", sessions: "Sessions & Notes",
  messages: "Messages", tracker: "College Tracker", goals: "Goals & Tasks",
};

// ─── App Root ────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState("student");
  const [page, setPage] = useState("overview");

  const switchRole = () => {
    setRole(r => r === "admin" ? "student" : "admin");
    setPage("overview");
  };

  const AdminPages = { overview: AdminOverview, clients: AdminClients, sessions: AdminSessions, messages: AdminMessages };
  const StudentPages = { overview: StudentOverview, tracker: StudentTracker, goals: StudentGoals, messages: StudentMessages };
  const Pages = role === "admin" ? AdminPages : StudentPages;
  const CurrentPage = Pages[page] || (role === "admin" ? AdminOverview : StudentOverview);

  if (!authed) return (
    <>
      <FontLink />
      <LoginScreen onLogin={(r) => { setRole(r); setAuthed(true); setPage("overview"); }} />
    </>
  );

  return (
    <>
      <FontLink />
      <div className="app">
        <Sidebar role={role} active={page} onNav={setPage} onSwitchRole={switchRole} />
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{PAGE_TITLES[page] || "Dashboard"}</div>
            <div className="topbar-right">
              <div className="notif-btn">🔔<div className="notif-dot" /></div>
              <button className="btn btn-outline btn-sm" onClick={() => setAuthed(false)}>Sign Out</button>
            </div>
          </div>
          <div className="content">
            <CurrentPage />
          </div>
        </div>
      </div>
    </>
  );
}
