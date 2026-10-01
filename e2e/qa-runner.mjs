/**
 * Standalone QA runner - npx playwright install chromium && node e2e/qa-runner.mjs
 */
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { hashPassword } from '../src/utils/authStorage.js';

const BASE = process.env.BASE_URL || 'http://localhost:5174';
const EMAIL = 'toxic@gmail.com';
const PASS = '1815';

const report = {
  timestamp: new Date().toISOString(),
  baseUrl: BASE,
  startup: {}, 
  auth: {},
  navigation: [],
  routes: [],
  dashboard: {},
  events: {},
  eventDetail: {},
  booking: {},
  myTickets: {},
  profile: {},
  responsive: [],
  consoleErrors: [],
  networkFailures: [],
  brokenImages: [],
  viteWarnings: [],
  bugs: [],
  passed: [],
  failed: [],
};

function bug(severity, page, issue, steps, fix) {
  report.bugs.push({ severity, page, issue, reproductionSteps: steps, recommendedFix: fix });
}

function pass(msg) {
  report.passed.push(msg);
}
function fail(msg) {
  report.failed.push(msg);
}

const TEST_USER = {
  name: 'Toxic Test User',
  email: EMAIL,
  password: PASS,
  phone: '+91 98765 43210',
  address: 'Ahmedabad, Gujarat, India',
  bio: 'QA test account',
  role: 'Event Enthusiast',
  joinedDate: 'June 2026',
  avatarColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
};

async function seedStorage(page) {
  const passwordHash = await hashPassword(PASS);
  const { password, ...safeUser } = { ...TEST_USER, passwordHash };
  await page.addInitScript((u) => {
    const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const filtered = users.filter((x) => x.email.toLowerCase() !== u.email.toLowerCase());
    filtered.push(u);
    localStorage.setItem('registered_users', JSON.stringify(filtered));
    localStorage.setItem('event_wallet_balance', '50000');
    if (!localStorage.getItem('event_wallet_transactions')) {
      localStorage.setItem('event_wallet_transactions', JSON.stringify([]));
    }
  }, safeUser);
}

function attachListeners(page) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const t = msg.text();
      if (!t.includes('Download the React DevTools')) {
        report.consoleErrors.push({ url: page.url(), text: t });
      }
    }
  });
  page.on('pageerror', (err) => {
    report.consoleErrors.push({ url: page.url(), text: err.message });
  });
  page.on('response', (res) => {
    const u = res.url();
    if (res.status() >= 400 && !u.includes('favicon') && !u.includes('chrome-extension')) {
      report.networkFailures.push({ url: u, status: res.status() });
    }
  });
}

async function brokenImages(page) {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => img.src && (!img.complete || img.naturalWidth === 0))
      .map((img) => img.src)
  );
}

async function login(page) {
  await page.goto(`${BASE}/Login`, { waitUntil: 'networkidle' });
  await page.fill('input[name="email"]', EMAIL);
  await page.fill('input[name="password"]', PASS);
  await page.click('button[type="submit"]');
  await page.waitForURL(/Dashboard/i, { timeout: 20000 });
}

async function logout(page) {
  const desktopMenu = page.locator('button').filter({ has: page.locator('span.text-sm.font-semibold') });
  if (await desktopMenu.count()) {
    await desktopMenu.first().click();
    await page.waitForTimeout(300);
  }
  const logoutLink = page.getByText('Log Out', { exact: false });
  if (await logoutLink.count()) {
    await logoutLink.first().click();
    await page.waitForTimeout(800);
  }
}

async function main() {
  console.log('QA Runner starting against', BASE);
  const browser = await chromium.launch({ headless: true });

  // --- 1. Startup ---
  const ctx0 = await browser.newContext();
  const home = await ctx0.newPage();
  attachListeners(home);
  const res = await home.goto(BASE, { waitUntil: 'networkidle', timeout: 30000 });
  report.startup.httpOk = res?.ok();
  report.startup.title = await home.title();
  const brokenHome = await brokenImages(home);
  report.brokenImages.push(...brokenHome.map((src) => ({ page: 'Home', src })));
  if (res?.ok()) pass('Home loads with HTTP 200');
  else fail('Home failed to load');
  await ctx0.close();

  // --- 2. Auth: protected routes ---
  const ctx1 = await browser.newContext();
  const p1 = await ctx1.newPage();
  for (const route of ['/Events', '/Dashboard', '/Profile', '/MyBookings']) {
    await p1.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded' });
    await p1.waitForTimeout(400);
    const ok = p1.url().includes('/Login');
    report.routes.push({ route, loggedOutRedirect: ok });
    if (ok) pass(`Protected ${route} redirects to Login`);
    else {
      fail(`Protected ${route} NOT redirected`);
      bug('High', route, 'Unauthenticated access allowed', [`Open ${BASE}${route} while logged out`], 'Ensure ProtectedRoute wraps route');
    }
  }
  await ctx1.close();

  // --- 3. Invalid login ---
  const ctx2 = await browser.newContext();
  const p2 = await ctx2.newPage();
  attachListeners(p2);
  await p2.goto(`${BASE}/Login`);
  await p2.fill('input[name="email"]', 'invalid@test.com');
  await p2.fill('input[name="password"]', 'wrongpass');
  await p2.click('button[type="submit"]');
  await p2.waitForTimeout(2000);
  report.auth.invalidLoginStaysOnPage = p2.url().includes('/Login');
  if (report.auth.invalidLoginStaysOnPage) pass('Invalid login rejected');
  else fail('Invalid login may have succeeded incorrectly');
  await ctx2.close();

  // --- 4. Valid login + session ---
  const ctx3 = await browser.newContext();
  const page = await ctx3.newPage();
  attachListeners(page);
  await seedStorage(page);
  await login(page);
  report.auth.loginSuccess = page.url().includes('Dashboard');
  pass('Login with toxic@gmail.com succeeds');

  await page.reload({ waitUntil: 'networkidle' });
  await page.goto(`${BASE}/Dashboard`);
  report.auth.sessionPersists = page.url().includes('Dashboard');
  if (report.auth.sessionPersists) pass('Session persists after reload');
  else {
    fail('Session lost on reload');
    bug('Critical', 'Auth', 'Session not persisted', ['Login', 'Refresh page'], 'Check logged_in_user localStorage hydration');
  }

  report.auth.forgotPasswordExists = false;
  const forgot = await page.locator('text=/forgot/i').count();
  if (!forgot) pass('Forgot password N/A (not implemented)');

  // --- 5. Navigation ---
  const navItems = [
    { name: 'Events', expect: '/Events' },
    { name: 'Dashboard', expect: '/Dashboard' },
    { name: 'About', expect: '/About' },
    { name: 'Contact', expect: '/Contact' },
  ];
  for (const item of navItems) {
    const link = page.getByRole('link', { name: new RegExp(item.name, 'i') }).first();
    if (await link.count()) {
      await link.click();
      await page.waitForTimeout(1000);
      const ok = page.url().includes(item.expect);
      report.navigation.push({ link: item.name, url: page.url(), ok });
      if (ok) pass(`Navbar ${item.name} works`);
      else fail(`Navbar ${item.name} broken -> ${page.url()}`);
    }
  }

  // My Tickets / Scanner (logged in only)
  for (const item of ['My Tickets', 'Scanner']) {
    const link = page.getByRole('link', { name: item }).first();
    if (await link.count()) {
      await link.click();
      await page.waitForTimeout(1000);
      report.navigation.push({ link: item, url: page.url() });
      pass(`Navbar ${item} navigates`);
    }
  }

  // Footer
  await page.goto(BASE, { waitUntil: 'networkidle' });
  for (const label of ['Home Base', 'VIP Experiences', 'About Sovereignty', 'Contact Concierge']) {
    const fl = page.getByRole('link', { name: label });
    if (await fl.count()) {
      await fl.first().click();
      await page.waitForTimeout(800);
      report.navigation.push({ footer: label, url: page.url() });
    }
  }

  // --- 6. Dashboard ---
  await page.goto(`${BASE}/Dashboard`, { waitUntil: 'networkidle' });
  const dashText = await page.textContent('body');
  report.dashboard.hasStats = /Total Events|Passes Booked|My Favorites|Total Spent/i.test(dashText || '');
  if (report.dashboard.hasStats) pass('Dashboard stats visible');
  else {
    fail('Dashboard stats missing');
    bug('Medium', 'Dashboard', 'Statistics widgets missing', ['Login', 'Go to Dashboard'], 'Verify stats cards render');
  }

  // --- 7. Events ---
  await page.goto(`${BASE}/Events`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const eventLinks = await page.locator('a[href*="/Events/"]').count();
  report.events.cardCount = eventLinks;
  if (eventLinks > 0) pass(`Events page shows ${eventLinks} event links`);
  else {
    fail('No event cards found');
    bug('Critical', 'Events', 'No events displayed', ['Login', 'Open /Events'], 'Check EventContext and eventsData');
  }

  const searchInput = page.locator('input[placeholder*="earch" i], input[type="search"]').first();
  if (await searchInput.count()) {
    await searchInput.fill('Sunburn');
    await page.waitForTimeout(600);
    report.events.searchWorks = true;
    pass('Event search input accepts text');
  }

  const filterBtn = page.locator('button, select').filter({ hasText: /Music|Sports|All|Filter|Category/i }).first();
  if (await filterBtn.count()) {
    await filterBtn.click().catch(() => {});
    report.events.filtersPresent = true;
  }

  const brokenEv = await brokenImages(page);
  brokenEv.forEach((src) => report.brokenImages.push({ page: 'Events', src }));

  // Event detail
  await page.locator('a[href*="/Events/"]').first().click();
  await page.waitForTimeout(2000);
  const detailText = await page.textContent('body');
  report.eventDetail.hasTitle = (detailText?.length || 0) > 200;
  report.eventDetail.hasSchedule = /schedule|timeline|pm|am/i.test(detailText || '');
  report.eventDetail.hasSpeakers = /speaker|headliner|artist|dj/i.test(detailText || '');
  report.eventDetail.hasCountdown = await page.locator('text=/day|hour|minute|second|countdown/i').count() > 0;
  report.eventDetail.hasTicketPlans = /premium|vip|standard|ticket|tier/i.test(detailText || '');

  const detailBroken = await brokenImages(page);
  detailBroken.forEach((src) => report.brokenImages.push({ page: 'EventDetail', src }));

  // --- 8. Booking ---
  const eventId = page.url().match(/\/Events\/([^/]+)/)?.[1] || 'sunburn-goa-2026';
  await page.goto(`${BASE}/Events/${eventId}/book`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Quantity +
  const plusBtn = page.locator('button').filter({ hasText: '+' }).first();
  if (await plusBtn.count()) {
    await plusBtn.click();
    report.booking.quantitySelector = true;
  }

  const tierBtn = page.getByText(/Premium|VIP|Standard/i).first();
  if (await tierBtn.count()) {
    await tierBtn.click().catch(() => {});
    report.booking.tierSelector = true;
  }

  // Wallet payment
  const walletRadio = page.getByText(/wallet/i).first();
  if (await walletRadio.count()) await walletRadio.click().catch(() => {});

  const payBtn = page.getByRole('button', { name: /pay|confirm|complete|place order|book now/i }).first();
  if (await payBtn.count()) {
    await payBtn.click();
    await page.waitForTimeout(5000);
    const bookBody = await page.textContent('body');
    report.booking.successFlow = /success|confirmed|booking id|qr|ticket/i.test(bookBody || '');
    report.booking.qrVisible =
      (await page.locator('[data-testid="booking-qr-code"]').count()) > 0 ||
      (await page.locator('img[alt*="QR" i], img[src^="data:image"]').count()) > 0;
    if (report.booking.successFlow) pass('Booking flow reaches success state');
    else {
      fail('Booking success state unclear');
      bug('High', 'Booking', 'Booking confirmation/QR not shown after payment', [`Login`, `Book event ${eventId}`, 'Complete payment'], 'Verify checkoutStep success handler and QR generation');
    }
  } else {
    fail('Pay/Confirm button not found on booking page');
    bug('High', 'Booking', 'Payment button missing', ['Navigate to booking page'], 'Check BookingPage render conditions');
  }

  // --- 9. My Tickets ---
  await page.goto(`${BASE}/MyBookings`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const ticketsText = await page.textContent('body');
  report.myTickets.hasContent = /booking|ticket|no booking|download|confirmed|qr/i.test(ticketsText || '');
  const dlBtn = page.getByRole('button', { name: /pdf/i });
  report.myTickets.downloadButton = (await dlBtn.count()) > 0;
  if (report.myTickets.hasContent) pass('My Tickets page renders content');
  else fail('My Tickets page empty or broken');

  // --- 10. Profile ---
  await page.goto(`${BASE}/Profile`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  const nameField = page.locator('input[name="name"]');
  const profileLoaded = await page.getByText(/Manage Your Profile/i).count();
  if (profileLoaded) pass('Luxury profile page loaded');
  if (await nameField.count()) {
    await nameField.first().fill('Toxic QA');
    const save = page.getByRole('button', { name: /save changes/i }).first();
    if (await save.count()) {
      await save.click();
      await page.waitForTimeout(1500);
      report.profile.updateAttempted = true;
      pass('Profile update submitted');
    }
  }
  const whiteScreen = await page.evaluate(() => {
    const bg = getComputedStyle(document.body).backgroundColor;
    return document.body.innerText.trim().length < 20;
  });
  if (whiteScreen) {
    bug('Critical', 'Profile', 'Blank profile page detected', ['Open /Profile'], 'Check ProfileErrorBoundary and ProfileContent render');
  }

  // --- 11. Other pages ---
  for (const p of ['/Wallet', '/Wishlist', '/Scanner', '/create-event', '/Contact', '/About']) {
    await page.goto(`${BASE}${p}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    const redirectedLogin = page.url().includes('/Login');
    report.routes.push({ page: p, url: page.url(), redirectedLogin });
    if (!redirectedLogin) pass(`Page ${p} loads when authenticated`);
    const b = await brokenImages(page);
    b.forEach((src) => report.brokenImages.push({ page: p, src }));
  }

  // --- 12. Logout ---
  await logout(page);
  await page.waitForTimeout(500);
  report.auth.logoutWorks = !page.url().includes('Dashboard') || page.url().includes('Login');
  await page.goto(`${BASE}/Dashboard`);
  await page.waitForTimeout(500);
  report.auth.afterLogoutProtected = page.url().includes('/Login');
  if (report.auth.afterLogoutProtected) pass('After logout, Dashboard redirects to Login');
  else bug('High', 'Auth', 'Dashboard accessible after logout', ['Logout', 'Go to /Dashboard'], 'Clear logged_in_user on logout');

  // --- 13. Responsive ---
  const viewports = [
    [320, 568], [375, 812], [425, 812], [768, 1024], [1024, 768], [1440, 900],
  ];
  for (const [w, h] of viewports) {
    await page.setViewportSize({ width: w, height: h });
    await seedStorage(page);
    await page.addInitScript(() => {
      localStorage.setItem('logged_in_user', JSON.stringify({ name: 'Toxic', email: 'toxic@gmail.com', avatarColor: '#667eea' }));
    });
    await page.goto(`${BASE}/Events`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 8);
    const menuVisible = await page.locator('button').filter({ has: page.locator('svg') }).count() > 0;
    report.responsive.push({ width: w, height: h, horizontalOverflow: overflow, hasMobileMenu: menuVisible });
    if (overflow) {
      bug('Medium', 'Responsive', `Horizontal scroll at ${w}px`, [`Set viewport ${w}x${h}`, 'Open Events'], 'Fix fixed widths / overflow-x');
    }
  }

  await ctx3.close();

  const ctxPublic = await browser.newContext();
  const pub = await ctxPublic.newPage();
  await pub.goto(`${BASE}/About`, { waitUntil: 'networkidle' });
  report.routes.push({ page: '/About-public', redirectedLogin: pub.url().includes('/Login') });
  if (!pub.url().includes('/Login')) pass('About is public');
  await pub.goto(`${BASE}/Contact`, { waitUntil: 'networkidle' });
  if (!pub.url().includes('/Login')) pass('Contact is public');
  await ctxPublic.close();

  await browser.close();

  const outPath = path.join(process.cwd(), 'e2e', 'qa-results.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2));
  console.log('Results:', outPath);
  console.log('Passed:', report.passed.length, 'Failed:', report.failed.length, 'Bugs:', report.bugs.length);
  console.log('Console errors:', report.consoleErrors.length);
  console.log('Network 4xx/5xx:', report.networkFailures.length);
  console.log('Broken images:', report.brokenImages.length);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
