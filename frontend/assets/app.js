// Agape Courier shared app script (ES module)
// Centralizes behaviors, Firebase bootstrapping, and form handlers across pages

// Firebase (loaded from CDN). Safe if config is absent — we simply don't initialize.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAnalytics } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

// Expose helpers
window.AGAPE = window.AGAPE || {};

function initFirebase() {
  try {
    const cfg = window.AGAPE_FIREBASE_CONFIG;
    if (!cfg) return;
    const app = initializeApp(cfg);
    try { getAnalytics(app); } catch (_) {}
    const db = getFirestore(app);
    const auth = getAuth(app);
    window.AGAPE.DB = db;
    window.AGAPE.AUTH = auth;
    window.AGAPE.FB = { collection, addDoc, serverTimestamp, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail };
  } catch (e) {
    // Non-fatal; site still works without Firebase
    console.warn('Firebase init skipped or failed:', e?.message || e);
  }
}

function activeNavHighlight() {
  const links = document.querySelectorAll('header nav a[href]');
  const name = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  links.forEach((a) => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    // Index uses #home; mark that as active when on index.html
    if ((name === '' || name === 'index.html') && href === '#home') {
      a.classList.add('text-brand-blue', 'font-semibold');
      a.setAttribute('aria-current', 'page');
    } else if (href === name) {
      a.classList.add('text-brand-blue', 'font-semibold');
      a.setAttribute('aria-current', 'page');
    }
  });
}

function smoothScrollWithHeaderOffset() {
  if (document.documentElement.dataset.agapeSmooth === '1') return;
  document.documentElement.dataset.agapeSmooth = '1';
  const header = document.getElementById('header');
  const headerHeight = () => header ? header.offsetHeight : 0;
  function smoothScrollTo(hash) {
    const el = document.querySelector(hash);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight() - 10;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.hasAttribute('data-auth')) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    // close mobile menu if open
    const mobile = document.getElementById('mobileMenu');
    if (mobile && !mobile.classList.contains('hidden')) {
      mobile.classList.add('hidden');
    }
    smoothScrollTo(hash);
  });
}

function mobileMenuToggle() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if (btn && menu && !btn.dataset.bound) {
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => { menu.classList.toggle('hidden'); });
  }
}

function stickyHeaderOnScroll() {
  const header = document.getElementById('header');
  if (!header || header.dataset.bound) return;
  header.dataset.bound = '1';
  function onScroll() {
    if (window.scrollY > 10) { header.classList.remove('bg-transparent'); header.classList.add('bg-white', 'shadow'); }
    else { header.classList.remove('bg-white', 'shadow'); header.classList.add('bg-transparent'); }
  }
  onScroll();
  window.addEventListener('scroll', onScroll);
}

function authWidgetControls() {
  const widget = document.getElementById('authWidget');
  if (!widget || widget.dataset.bound) return;
  widget.dataset.bound = '1';
  const loginView = document.getElementById('authLoginView');
  const signupView = document.getElementById('authSignupView');
  const title = document.getElementById('authWidgetTitle');
  function openAuth(view) {
    widget.classList.remove('hidden');
    if (view === 'signup') { title.textContent = 'Sign Up'; loginView?.classList.add('hidden'); signupView?.classList.remove('hidden'); }
    else { title.textContent = 'Login'; signupView?.classList.add('hidden'); loginView?.classList.remove('hidden'); }
  }
  function closeAuth() { widget.classList.add('hidden'); }
  document.querySelectorAll('[data-auth]').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openAuth(el.getAttribute('data-auth')); });
  });
  document.getElementById('authWidgetClose')?.addEventListener('click', (e) => { e.preventDefault(); closeAuth(); });
  document.querySelectorAll('[data-auth-switch]').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); openAuth(el.getAttribute('data-auth-switch')); });
  });
}

async function postJSON(url, data) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!res.ok) { const text = await res.text().catch(()=> ''); throw new Error(text || ('HTTP ' + res.status)); }
  return res.json().catch(() => ({}));
}

function apiAwareFormHandlers() {
  const API = window.AGAPE_API_BASE || null;
  const endpoints = {
    quoteForm: '/quote',
    contactForm: '/contact',
    loginForm: '/auth/login',
    signupForm: '/auth/signup',
    forgotUsernameForm: '/auth/forgot-username',
    forgotPasswordForm: '/auth/forgot-password'
  };
  function bind(formId, statusId, submitBtnId, handler) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    const submitBtn = document.getElementById(submitBtnId);
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.originalText = submitBtn.textContent; submitBtn.textContent = 'Submitting...'; }
      if (status) status.textContent = '';
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        await handler({ formId, data, status, submitBtn });
        status?.classList.remove('text-red-600');
        status?.classList.add('text-green-600');
        form.reset();
      } catch (err) {
        if (status) status.textContent = err && err.message ? err.message : 'Something went wrong. Please try again.';
        status?.classList.remove('text-green-600');
        status?.classList.add('text-red-600');
      } finally {
        if (submitBtn && submitBtn.dataset.originalText) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.originalText; }
      }
    });
  }

  const fb = window.AGAPE.FB;
  const db = window.AGAPE.DB;
  const auth = window.AGAPE.AUTH;

  bind('quoteForm', 'quoteStatus', 'quoteSubmitBtn', async ({ data, status }) => {
    if (db && fb) {
      await fb.addDoc(fb.collection(db, 'quotes'), { ...data, createdAt: fb.serverTimestamp(), source: 'website', page: location.pathname });
      if (status) status.textContent = 'Thank you! Quote requested.';
      return;
    }
    if (API) { const res = await postJSON(API + endpoints.quoteForm, data); if (status) status.textContent = res.message || 'Thank you! We will reach out shortly.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'Thank you! We will reach out shortly.';
  });

  bind('contactForm', 'contactStatus', 'contactSubmitBtn', async ({ data, status }) => {
    if (db && fb) {
      await fb.addDoc(fb.collection(db, 'contacts'), { ...data, createdAt: fb.serverTimestamp(), source: 'website', page: location.pathname });
      if (status) status.textContent = 'Thanks! Message sent.';
      return;
    }
    if (API) { const res = await postJSON(API + endpoints.contactForm, data); if (status) status.textContent = res.message || 'Thanks! Message sent.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'Thanks! Message sent.';
  });

  bind('loginForm', 'loginStatus', 'loginSubmitBtn', async ({ data, status }) => {
    if (auth && fb) {
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.username || '')) throw new Error('Please use your email address to sign in.');
      await fb.signInWithEmailAndPassword(auth, data.username, data.password);
      if (status) status.textContent = 'Signed in.'; return;
    }
    if (API) { const res = await postJSON(API + endpoints.loginForm, data); if (status) status.textContent = res.message || 'Signed in.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'Signed in (demo).';
  });

  bind('signupForm', 'signupStatus', 'signupSubmitBtn', async ({ data, status }) => {
    if (auth && fb) {
      const cred = await fb.createUserWithEmailAndPassword(auth, data.email, data.password);
      try { await fb.updateProfile(cred.user, { displayName: data.fullName || '' }); } catch(_){}
      try { if (db) { await fb.addDoc(fb.collection(db, 'users'), { uid: cred.user.uid, email: data.email, fullName: data.fullName || '', phone: data.phone || '', company: data.company || '', createdAt: fb.serverTimestamp() }); } } catch(_){ }
      if (status) status.textContent = 'Account created. You can now sign in.'; return;
    }
    if (API) { const res = await postJSON(API + endpoints.signupForm, data); if (status) status.textContent = res.message || 'Account created.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'Account created (demo).';
  });

  // Forgot username form is not backed by Firebase; treat as contact request or API endpoint if provided
  bind('forgotUsernameForm', 'forgotUsernameStatus', 'forgotUsernameSubmitBtn', async ({ data, status }) => {
    if (API) { const res = await postJSON(API + endpoints.forgotUsernameForm, data); if (status) status.textContent = res.message || 'If an account exists, we sent details.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'If an account exists, details will be sent.';
  });

  bind('forgotPasswordForm', 'forgotPasswordStatus', 'forgotPasswordSubmitBtn', async ({ data, status }) => {
    if (auth && fb) {
      const email = (data.usernameOrEmail || '').trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Enter a valid email to reset password.');
      await fb.sendPasswordResetEmail(auth, email);
      if (status) status.textContent = 'Password reset email sent.'; return;
    }
    if (API) { const res = await postJSON(API + endpoints.forgotPasswordForm, { email: data.usernameOrEmail }); if (status) status.textContent = res.message || 'Password reset email sent.'; return; }
    await new Promise((r) => setTimeout(r, 800)); if (status) status.textContent = 'Password reset email sent (demo).';
  });

  // Signup password match validation
  const signup = document.getElementById('signupForm');
  if (signup && !signup.dataset.pwdBound) {
    signup.dataset.pwdBound = '1';
    const pwd = signup.querySelector('input[name="password"]');
    const confirm = signup.querySelector('input[name="confirmPassword"]');
    const checkMatch = () => { if (confirm && pwd) { confirm.setCustomValidity(pwd.value !== confirm.value ? 'Passwords do not match' : ''); } };
    signup.addEventListener('input', checkMatch);
    signup.addEventListener('submit', checkMatch);
  }
}

function ratesTableEnhancements() {
  const select = document.getElementById('entriesSelect');
  const search = document.getElementById('entriesSearch');
  const tbody = document.getElementById('ratesTbody');
  const info = document.getElementById('entriesInfo');
  if (!tbody) return; // only on rates page
  const storageKey = 'ac_rates_entries';
  const queryKey = 'ac_rates_query';
  const rows = Array.from(tbody.querySelectorAll('tr'));
  function normalize(s){ return (s || '').toString().toLowerCase(); }
  function currentFiltered() {
    const q = normalize(search ? search.value : '');
    if (!q) return rows;
    return rows.filter(tr => normalize(tr.textContent).includes(q));
  }
  function render() {
    const limit = Math.max(1, parseInt(select?.value || '10', 10));
    const filtered = currentFiltered();
    rows.forEach(tr => tr.classList.add('hidden'));
    filtered.slice(0, limit).forEach(tr => tr.classList.remove('hidden'));
    const shown = Math.min(limit, filtered.length);
    if (info) {
      if (filtered.length !== rows.length) { info.textContent = `Showing 1 to ${shown} of ${filtered.length} entries (filtered from ${rows.length} total)`; }
      else { info.textContent = `Showing 1 to ${shown} of ${rows.length} entries`; }
    }
  }
  try {
    const saved = localStorage.getItem(storageKey);
    if (select && saved && Array.from(select.options).some(o => o.value === saved)) select.value = saved;
    const savedQ = localStorage.getItem(queryKey);
    if (search && typeof savedQ === 'string') search.value = savedQ;
  } catch(_) {}
  select?.addEventListener('change', () => { try { localStorage.setItem(storageKey, select.value); } catch(_) {} render(); });
  search?.addEventListener('input', () => { try { localStorage.setItem(queryKey, search.value); } catch(_) {} render(); });
  render();
}

function trackingFormsDemo() {
  // Local tracking
  const form = document.getElementById('trackForm');
  const status = document.getElementById('trackStatus');
  const btn = document.getElementById('trackSubmitBtn');
  const panel = document.getElementById('trackResult');
  const resTracking = document.getElementById('resTracking');
  const resStatus = document.getElementById('resStatus');
  const resUpdated = document.getElementById('resUpdated');
  const resEta = document.getElementById('resEta');
  if (form && !form.dataset.bound) {
    form.dataset.bound = '1';
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); if (!form.reportValidity()) return;
      if (btn) { btn.disabled = true; btn.dataset.originalText = btn.textContent; btn.textContent = 'Tracking...'; }
      if (status) status.textContent = '';
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        await new Promise((r) => setTimeout(r, 800));
        if (resTracking) resTracking.textContent = data.tracking;
        if (resStatus) resStatus.textContent = 'In Transit';
        if (resUpdated) resUpdated.textContent = new Date().toLocaleString();
        const eta = new Date(Date.now() + 36 * 60 * 60 * 1000);
        if (resEta) resEta.textContent = eta.toLocaleString();
        panel?.classList.remove('hidden');
        if (status) status.textContent = 'Status updated.';
      } catch (_) {
        if (status) status.textContent = 'Unable to fetch status. Please try again later.';
      } finally { if (btn && btn.dataset.originalText) { btn.disabled = false; btn.textContent = btn.dataset.originalText; } }
    });
  }

  // Online order tracking
  const formOrder = document.getElementById('trackFormOrder');
  const statusOrder = document.getElementById('trackOrderStatus');
  const btnOrder = document.getElementById('trackOrderSubmitBtn');
  const panelOrder = document.getElementById('trackOrderResult');
  const resOrderNumber = document.getElementById('resOrderNumber');
  const resOrderStatus = document.getElementById('resOrderStatus');
  const resOrderUpdated = document.getElementById('resOrderUpdated');
  const resOrderEta = document.getElementById('resOrderEta');
  if (formOrder && !formOrder.dataset.bound) {
    formOrder.dataset.bound = '1';
    formOrder.addEventListener('submit', async (e) => {
      e.preventDefault(); if (!formOrder.reportValidity()) return;
      if (btnOrder) { btnOrder.disabled = true; btnOrder.dataset.originalText = btnOrder.textContent; btnOrder.textContent = 'Tracking...'; }
      if (statusOrder) statusOrder.textContent = '';
      const data = Object.fromEntries(new FormData(formOrder).entries());
      try {
        await new Promise((r) => setTimeout(r, 800));
        if (resOrderNumber) resOrderNumber.textContent = data.orderNumber;
        if (resOrderStatus) resOrderStatus.textContent = 'Processing';
        if (resOrderUpdated) resOrderUpdated.textContent = new Date().toLocaleString();
        const eta = new Date(Date.now() + 48 * 60 * 60 * 1000);
        if (resOrderEta) resOrderEta.textContent = eta.toLocaleString();
        panelOrder?.classList.remove('hidden');
        if (statusOrder) statusOrder.textContent = 'Order status updated.';
      } catch (_) {
        if (statusOrder) statusOrder.textContent = 'Unable to fetch order status. Please try again later.';
      } finally { if (btnOrder && btnOrder.dataset.originalText) { btnOrder.disabled = false; btnOrder.textContent = btnOrder.dataset.originalText; } }
    });
  }
}

function init() {
  initFirebase();
  activeNavHighlight();
  smoothScrollWithHeaderOffset();
  mobileMenuToggle();
  stickyHeaderOnScroll();
  authWidgetControls();
  apiAwareFormHandlers();
  ratesTableEnhancements();
  trackingFormsDemo();
}

// DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
