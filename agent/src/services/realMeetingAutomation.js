import { chromium } from "playwright";
import { logger } from "../utils/logger.js";
import path from "path";
import os from "os";

let browser = null;
let page = null;
let context = null;
let usedExistingMeetTab = false;

const isMeetUrl = (url = "") => {
  return /https:\/\/meet\.google\.com\//i.test(url);
};

const extractMeetCode = (meetingLink = "") => {
  const match = String(meetingLink).match(/meet\.google\.com\/([a-z-]+)/i);
  return match?.[1]?.toLowerCase() || "";
};

const findExistingMeetPage = (context, meetingLink) => {
  const meetingCode = extractMeetCode(meetingLink);
  const pages = context.pages();

  for (const candidatePage of pages) {
    const candidateUrl = String(candidatePage.url() || "").toLowerCase();
    if (!isMeetUrl(candidateUrl)) {
      continue;
    }

    if (!meetingCode || candidateUrl.includes(meetingCode)) {
      return candidatePage;
    }
  }

  return null;
};

const getChromeProfileDir = () => {
  if (process.env.CHROME_PROFILE_DIR) {
    return process.env.CHROME_PROFILE_DIR;
  }
  return path.join(os.homedir(), ".ai-meeting-agent", "chrome-profile");
};

const launchBrowserContext = async () => {
  const headless = process.env.HEADLESS_BROWSER === "true";
  const userDataDir = getChromeProfileDir();
  const useExistingChrome = process.env.USE_EXISTING_CHROME === "true";
  const chromeCdpUrl = process.env.CHROME_CDP_URL || "http://127.0.0.1:9222";

  if (useExistingChrome) {
    logger.info(`🔗 Trying to attach to existing Chrome via CDP: ${chromeCdpUrl}`);
    try {
      const browserOverCdp = await chromium.connectOverCDP(chromeCdpUrl);
      const existingContexts = browserOverCdp.contexts();

      if (existingContexts.length > 0) {
        logger.info("✓ Attached to existing Chrome window");
        return {
          context: existingContexts[0],
          browser: browserOverCdp,
          attached: true,
        };
      }

      const newContext = await browserOverCdp.newContext();
      logger.info("✓ Attached to existing Chrome and created context");
      return {
        context: newContext,
        browser: browserOverCdp,
        attached: true,
      };
    } catch (error) {
      logger.warn(`⚠️  Could not attach to existing Chrome: ${error.message}`);
      throw new Error(
        `Could not attach to existing Chrome on ${chromeCdpUrl}. ` +
        `Start Chrome with --remote-debugging-port=9222 and retry.`
      );
    }
  }

  logger.info(`🧠 Using Chrome profile dir: ${userDataDir}`);

  const managedContext = await chromium.launchPersistentContext(userDataDir, {
    headless,
    channel: process.env.BROWSER_CHANNEL || "chrome",
    args: [
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      "--enable-usermedia-screen-capturing",
      "--disable-features=DialMediaRouteProvider",
    ],
    permissions: ["microphone", "camera"],
    viewport: null,
  });

  return {
    context: managedContext,
    browser: managedContext.browser(),
    attached: false,
  };
};
let isAttachedToExistingBrowser = false;

const clickFirstMatching = async (page, selectors, timeout = 3000) => {
  for (const selector of selectors) {
    try {
      const element = await page.waitForSelector(selector, { timeout });
      if (element) {
        await element.click();
        return selector;
      }
    } catch {
      // Try next selector
    }
  }
  return null;
};

const hasVisibleJoinAction = async (page) => {
  const joinSelectors = [
    'button:has-text("Join now")',
    'button:has-text("Ask to join")',
    'button[aria-label*="Join now"]',
    'button[aria-label*="Ask to join"]',
    'div[role="button"]:has-text("Join now")',
    'div[role="button"]:has-text("Ask to join")',
  ];

  for (const selector of joinSelectors) {
    try {
      const element = await page.$(selector);
      if (element) {
        return true;
      }
    } catch {
      // Try next selector
    }
  }

  return false;
};

const isAlreadyInMeeting = async (page) => {
  try {
    return await page.evaluate(() => {
      const text = (document.body?.innerText || "").toLowerCase();
      return text.includes("you are in the meeting") ||
             text.includes("leave call") ||
             text.includes("meeting details") ||
             text.includes("present now");
    });
  } catch {
    return false;
  }
};

export const joinGoogleMeet = async ({ meetingLink, studentName, responseMessage, googleEmail, googlePassword }) => {
  try {
    logger.info(`🎥 Launching browser to join: ${meetingLink}`);

    const browserSession = await launchBrowserContext();
    context = browserSession.context;
    isAttachedToExistingBrowser = browserSession.attached;

    const existingMeetPage = findExistingMeetPage(context, meetingLink);
    if (existingMeetPage) {
      page = existingMeetPage;
      usedExistingMeetTab = true;
      logger.info("✓ Reusing existing Google Meet tab from current Chrome session");
    } else {
      page = await context.newPage();
      usedExistingMeetTab = false;
    }

    browser = browserSession.browser;

    logger.info(`📱 Opening Google Meet: ${meetingLink}`);

    // Navigate only if we are not already on the same meeting tab
    const currentUrl = String(page.url() || "").toLowerCase();
    const meetingCode = extractMeetCode(meetingLink);
    const alreadyOnTargetMeet = isMeetUrl(currentUrl) && (!meetingCode || currentUrl.includes(meetingCode));

    if (!alreadyOnTargetMeet) {
      try {
        await page.goto(meetingLink, { waitUntil: "domcontentloaded", timeout: 30000 });
      } catch (error) {
        logger.warn(`Navigation error (continuing): ${error.message}`);
      }
    } else {
      logger.info("✓ Already on target Google Meet tab");
      await page.bringToFront().catch(() => null);
    }

    // Wait for page to stabilize
    await page.waitForTimeout(2000);

    logger.info(`📍 Page URL: ${page.url()}`);

    // Check if Google login is required (restricted meeting)
    const isLoginRequired = await checkIfLoginRequired(page);

    if (isLoginRequired) {
      logger.info("🔐 Meeting requires Google authentication - proceeding with login");
      let loginSuccess = await performGoogleLogin(page, googleEmail, googlePassword);

      if (!loginSuccess) {
        logger.warn("⚠️  Login on Meet page failed; trying Google Accounts sign-in page");
        await page.goto("https://accounts.google.com/", {
          waitUntil: "domcontentloaded",
          timeout: 30000,
        }).catch(() => null);
        await page.waitForTimeout(1200);
        loginSuccess = await performGoogleLogin(page, googleEmail, googlePassword);
      }

      if (!loginSuccess) {
        logger.warn("⚠️  Google login did not complete automatically; retrying Meet page with existing profile");
      }

      await page.goto(meetingLink, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => null);
      if (!page.isClosed()) {
        await page.waitForTimeout(3000);
      }
    }

    if (page.isClosed()) {
      throw new Error("Browser page closed unexpectedly during meeting join");
    }

    logger.info("✅ Meeting page loaded successfully");

    let joinState = {
      joinClicked: false,
      alreadyJoined: false,
      pendingApproval: false,
    };

    // Auto-join if enabled
    if (process.env.AUTO_JOIN_MEETING === "true") {
      joinState = await autoJoinMeeting(page, studentName, responseMessage);
    }

    const connectedToMeeting = joinState.alreadyJoined || joinState.joinClicked;

    logger.info(`✓ Successfully joined: ${meetingLink}`);

    const pageTitle = await page.title().catch(() => "Google Meet");

    return {
      success: true,
      meetingLink,
      pageTitle,
      studentName,
      connectedToMeeting,
      joinState,
      page, // Return page object for mic control
    };
  } catch (error) {
    logger.error(`❌ Failed to join meeting: ${error.message}`);
    await closeMeeting();
    throw error;
  }
};

const checkIfLoginRequired = async (page) => {
  try {
    // Check current URL
    const url = page.url();
    logger.info(`📍 Current URL: ${url}`);

    const hasJoinAction = await hasVisibleJoinAction(page);
    if (hasJoinAction) {
      logger.info("✓ Join action visible; no login required");
      return false;
    }

    const inMeetingRoom = await page.evaluate(() => {
      const text = (document.body?.innerText || "").toLowerCase();
      return text.includes("you are in the meeting") ||
             text.includes("meeting details") ||
             text.includes("leave call") ||
             text.includes("present now");
    }).catch(() => false);

    if (inMeetingRoom) {
      logger.info("✓ Already inside meeting room");
      return false;
    }

    // If we're on Google accounts page, login is required
    if (url.includes('accounts.google.com')) {
      logger.info("🔍 Google login page detected");
      return true;
    }

    // Check for email input field (Google login form)
    const emailInput = await page.$('input[type="email"]', { timeout: 2000 }).catch(() => null);
    if (emailInput) {
      logger.info("🔍 Google login form detected");
      return true;
    }

    // Check for access denied or permission messages
    const deniedMessage = await page.evaluate(() => {
      const text = document.body.innerText.toLowerCase();
      return text.includes('you are not signed in') ||
             text.includes('sign in') ||
             text.includes('not authorized');
    });

    if (deniedMessage) {
      logger.info("🔍 Access denied - login required");
      return true;
    }

    logger.info("✓ No login required");
    return false;
  } catch (error) {
    logger.info(`ℹ️  Login check (continuing): ${error.message}`);
    return false;
  }
};

const performGoogleLogin = async (page, googleEmail, googlePassword) => {
  try {
    // Use provided credentials or fall back to env vars
    const email = googleEmail || process.env.GOOGLE_EMAIL;
    const password = googlePassword || process.env.GOOGLE_PASSWORD;

    if (!email || !password) {
      logger.warn("⚠️  Google credentials not provided");
      logger.warn("   Either configure user Gmail login or set GOOGLE_EMAIL/GOOGLE_PASSWORD in .env");
      return false;
    }

    logger.info(`🔑 Logging in with email: ${email}`);

    // Handle account chooser first if present
    try {
      const choseExistingAccount = await clickFirstMatching(
        page,
        [
          'div[data-identifier] [role="link"]',
          'li [data-identifier]',
          'div[data-email][role="link"]',
        ],
        1200
      );

      if (choseExistingAccount) {
        logger.info("👤 Selected existing Google account from chooser");
        await page.waitForTimeout(2000);
        return true;
      }

      const useAnotherAccount =
        (await page.$('div[role="link"]:has-text("Use another account")')) ||
        (await page.$('button:has-text("Use another account")')) ||
        (await page.$('div:has-text("Use another account")')) ||
        (await page.$('span:has-text("Use another account")'));

      if (useAnotherAccount) {
        await useAnotherAccount.click();
        await page.waitForTimeout(1200);
      }

      const emailSelector =
        'input[type="email"], input[name="identifier"], input#identifierId';

      await page.waitForSelector(emailSelector, { timeout: 15000 });
      if (page.isClosed()) {
        return false;
      }
      await page.fill(emailSelector, email);
      logger.info("📧 Email entered");

      // Click identifier Next button with explicit + fallback selectors
      await page
        .click('#identifierNext button', { timeout: 5000 })
        .catch(() => page.click('button:has-text("Next")', { timeout: 5000 }))
        .catch(() => page.click('div[role="button"]:has-text("Next")', { timeout: 5000 }))
        .catch(() =>
          page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button, div[role="button"]'));
            const nextBtn = buttons.find((button) =>
              button.textContent?.trim().toLowerCase() === 'next'
            );
            if (nextBtn) nextBtn.click();
          })
        );

      await page.waitForTimeout(2500);

      // Wait for password input and enter password
      const passwordSelector = 'input[type="password"], input[name="Passwd"]';
      await page.waitForSelector(passwordSelector, { timeout: 15000 });
      if (page.isClosed()) {
        return false;
      }
      await page.fill(passwordSelector, password);
      logger.info("🔐 Password entered");

      // Click password Next button
      await page
        .click('#passwordNext button', { timeout: 5000 })
        .catch(() => page.click('button:has-text("Next")', { timeout: 5000 }))
        .catch(() => page.click('div[role="button"]:has-text("Next")', { timeout: 5000 }))
        .catch(() =>
          page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button, div[role="button"]'));
            const nextBtn = buttons.find((button) =>
              button.textContent?.trim().toLowerCase() === 'next'
            );
            if (nextBtn) nextBtn.click();
          })
        );

      await page.waitForTimeout(3000);

      // Check for 2FA or other verification
      const verify2FA = await page.$('[aria-label*="verification"]', { timeout: 5000 }).catch(() => null);
      if (verify2FA) {
        logger.warn("⚠️  2FA verification required - waiting 15 seconds");
        await page.waitForTimeout(15000);
      }

      // Wait for navigation to complete
      await page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 }).catch(() => {
        logger.warn("Navigation timeout - continuing");
      });

      logger.info("✓ Google login successful");
      return true;
    } catch (error) {
      logger.error(`❌ Email/Password entry failed: ${error.message}`);
      return false;
    }
  } catch (error) {
    logger.error(`❌ Google login failed: ${error.message}`);
    return false;
  }
};

const autoJoinMeeting = async (page, studentName, responseMessage) => {
  try {
    logger.info("🤖 Auto-joining meeting...");

    // Ensure mic starts muted before joining (best effort)
    const preJoinMuteSelector = await clickFirstMatching(
      page,
      [
        'button[aria-label*="Turn off microphone"]',
        'button[aria-label*="Mute microphone"]',
        'button[aria-label*="microphone"][aria-pressed="false"]',
      ],
      1200
    );

    if (preJoinMuteSelector) {
      logger.info("🔇 Microphone muted before join");
      await page.waitForTimeout(250);
    }

    // Try to click join button across common Meet variants
    const joinSelector = await clickFirstMatching(
      page,
      [
        'button:has-text("Join now")',
        'button:has-text("Ask to join")',
        'button[aria-label*="Join now"]',
        'button[aria-label*="Ask to join"]',
        'div[role="button"]:has-text("Join now")',
        'div[role="button"]:has-text("Ask to join")',
      ],
      5000
    );

    if (joinSelector) {
      logger.info(`✓ Clicked join using selector: ${joinSelector}`);
      await page.waitForTimeout(2500);
      return {
        joinClicked: true,
        alreadyJoined: false,
        pendingApproval: false,
      };
    } else {
      const alreadyJoined = await isAlreadyInMeeting(page);

      if (alreadyJoined) {
        logger.info("✓ Join button not shown because meeting is already joined");
        return {
          joinClicked: false,
          alreadyJoined: true,
          pendingApproval: false,
        };
      } else {
        logger.warn("⚠️  Join button not found immediately; meeting may require host approval or UI changed");
        return {
          joinClicked: false,
          alreadyJoined: false,
          pendingApproval: true,
        };
      }
    }

    logger.info(`✓ Successfully auto-joined as ${studentName}`);
    return {
      joinClicked: false,
      alreadyJoined: false,
      pendingApproval: true,
    };
  } catch (error) {
    logger.error(`⚠️  Auto-join failed (continuing): ${error.message}`);
    return {
      joinClicked: false,
      alreadyJoined: false,
      pendingApproval: true,
    };
  }
};

export const closeMeeting = async () => {
  try {
    if (page && !isAttachedToExistingBrowser) {
      await page.close();
      page = null;
    }
    if (page && isAttachedToExistingBrowser) {
      page = null;
    }
    if (context && !isAttachedToExistingBrowser) {
      await context.close();
      context = null;
    }
    if (browser && !isAttachedToExistingBrowser) {
      await browser.close();
      browser = null;
    }
    if (isAttachedToExistingBrowser) {
      context = null;
      browser = null;
    }
    isAttachedToExistingBrowser = false;
    usedExistingMeetTab = false;
    logger.info("✓ Browser closed");
  } catch (error) {
    logger.error(`⚠️  Error closing browser: ${error.message}`);
  }
};

export const getPageContent = async () => {
  if (!page) return null;
  try {
    return await page.content();
  } catch (error) {
    logger.error(`Error getting page content: ${error.message}`);
    return null;
  }
};

export const setMicrophoneState = async (page, enabled) => {
  if (!page) {
    logger.warn("No active page for mic control");
    return false;
  }

  try {
    const micSelectors = [
      'button[aria-label*="Turn on microphone"]',
      'button[aria-label*="Turn off microphone"]',
      'button[aria-label*="microphone"]',
      'button[data-is-muted]'
    ];

    let micButton = null;
    for (const selector of micSelectors) {
      micButton = await page.$(selector);
      if (micButton) break;
    }

    if (!micButton) {
      logger.warn("Microphone button not found in Google Meet UI");
      return false;
    }

    // Get current mic state
    const ariaLabel = (await micButton.getAttribute('aria-label')) || '';
    const isMuted = /turn on microphone|unmute/i.test(ariaLabel);

    // Click only if we need to change state
    if ((enabled && isMuted) || (!enabled && !isMuted)) {
      await micButton.click();
      await page.waitForTimeout(300);
      logger.info(enabled ? "🎤 Microphone ENABLED" : "🔇 Microphone MUTED");
      return true;
    }

    logger.info(`Microphone already ${enabled ? 'enabled' : 'muted'}`);
    return false;
  } catch (error) {
    logger.error(`Failed to control microphone: ${error.message}`);
    return false;
  }
};

export const takeMeetingScreenshot = async (filename = "meeting.png") => {
  if (!page) {
    logger.warn("No active page for screenshot");
    return null;
  }
  try {
    const path = `/tmp/${filename}`;
    await page.screenshot({ path });
    logger.info(`📸 Screenshot saved: ${path}`);
    return path;
  } catch (error) {
    logger.error(`Error taking screenshot: ${error.message}`);
    return null;
  }
};
