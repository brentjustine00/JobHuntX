import { resumeTemplate } from "./resumeTemplate.template.js";

// Default Master Developer Profile Context
const defaultProfileContext = `[YOUR NAME]
Location: [YOUR LOCATION]
Email: [YOUR EMAIL ADDRESS]
Phone: [YOUR PHONE NUMBER]
Portfolio: [YOUR_PORTFOLIO_URL]
GitHub: github.com/[YOUR_GITHUB_USERNAME]
LinkedIn: https://www.linkedin.com/in/[YOUR_LINKEDIN_USERNAME]/

TECHNICAL SKILLS:
- Languages: Python, JavaScript, TypeScript, HTML5, CSS3, SQL
- Backend and Automation: Asyncio, FastAPI, Node.js, REST APIs, Webhooks, Data Pipelines, Web Scraping
- Frontend and Mobile: React, Next.js, React Native, Tailwind CSS, Vercel
- Cloud and Databases: Supabase, OAuth 2.0, GraphQL, SQLite, PostgreSQL
- Tools and Protocols: Git, GitHub, Manifest V3, WebSockets, DOM Manipulation, JSON Parsing, Ngrok

PROJECTS:
1. JobHuntX AI: Automated AI Recruitment and ATS Resume Engine (JavaScript, Chrome Extensions API (Manifest V3), Groq API (Qwen 2.5), Google Apps Script, html2pdf.js, Chrome SidePanel API, DOM Manipulation):
   - Engineered a Manifest V3 Chrome Extension utilizing an ephemeral background service worker and the Chrome SidePanel API to construct a persistent split-screen workspace for job application workflows.
   - Developed a resilient DOM scraping engine that extracts unstructured HTML job descriptions in real-time from active job boards including LinkedIn, Wellfound, Greenhouse, and Lever.
   - Integrated the Groq API (Qwen 2.5 32B) for ultra-fast inference to parse target job descriptions and dynamically tailor resumes by selecting the top 3–4 most relevant projects while hiding the rest to fit single-page limits.
   - Built a Google Drive auto-upload sync that compiles resumes client-side using html2pdf.js, uploads the PDF via a Google Apps Script proxy, and dynamically inserts the live shareable links into tailored cover letters.
2. Real-Time OSINT Data Pipeline and Algorithmic Trading Bot (Python, Telethon, Pyrogram (Telegram API), TradeLocker API, WebSockets, Asyncio, Logging):
   - Architected a real-time Open Source Intelligence (OSINT) data pipeline that scrapes, sanitizes, and structure-parses raw text trading signals from dynamic Telegram channels.
   - Built an asynchronous execution engine using Python's asyncio to monitor incoming streams, extract trade parameters including entry price, stop-loss, and take-profit boundaries, and instantaneously convert them into valid JSON payloads.
   - Integrated directly with the TradeLocker API to automate real-time order placement, position management, and execution with sub-second latency.
   - Engineered a comprehensive state-management and error-handling framework to manage network dropouts, API rate limits, and market volatility safeguards, ensuring zero silent failures.
3. Gamified GitHub Analytics Platform and Dynamic Portfolio Builder (React, Next.js, GitHub REST API, GitHub GraphQL API, Supabase, OAuth 2.0, Tailwind CSS):
   - Designed an AI-powered developer insights platform that securely authenticates users via GitHub OAuth 2.0 to access public and private repository metadata.
   - Programmed complex pipeline workers to aggregate repository data footprints, tracking language distributions, commit velocities, complexity trends, and documentation standards.
   - Processed raw repository data through an LLM orchestration layer to generate personalized, gamified career pathways complete with automated achievement badges and milestone metrics.
   - Created a dynamic database schema in Supabase supporting a customizable public portfolio builder, allowing users to host, edit, and render public-facing developer profiles.
4. Distributed Event-Driven Dropshipping Platform with Embedded AI Support (React, Next.js, FastAPI, Supabase (Auth and Database), OpenAI API, CJ Dropshipping Webhooks, Ngrok):
   - Developed a robust, full-stack e-commerce architecture utilizing FastAPI for a high-performance, asynchronous backend paired with Next.js for a responsive frontend.
   - Built a secure webhook receiver infrastructure utilizing Ngrok during development to capture and verify real-time, asynchronous inventory and shipping event payloads from the CJ Dropshipping API.
   - Integrated a production-ready authentication and relational database layer using Supabase, deploying optimized SQL indexing and row-level security (RLS) policies.
   - Implemented an embedded, stateful AI customer support agent and live chat system powered by LLM API streams, utilizing prompt engineering and system-context constraints to handle customer inquiries dynamically.
5. Offline-First EdTech Mobile Application (NPE Board Reviewer) (React Native, Local Caching (SQLite, AsyncStorage), Supabase Sync, Adaptive Testing Algorithms):
   - Designed and published a high-performance mobile application dedicated to NPE Board Exam preparation, featuring an offline-first architecture to ensure seamless functionality in low-connectivity areas.
   - Programmed a custom multi-tiered question generation engine that samples a pool of over 500 questions, organizing them into unique 100-question tier structures with randomized sampling logic.
   - Engineered an offline data-synchronization protocol that caches local progress, quiz scores, and telemetry on the device, silently resolving conflicts and syncing with Supabase once network connectivity is restored.
   - Integrated an AI tutoring module that provides real-time, personalized critique, conceptual feedback, and adaptive learning suggestions based on a user’s weak testing domains.
6. High-Conversion, Core-Web-Vitals Optimized Digital Assets (HTML5, CSS3, Next.js, React, Tailwind CSS, Lighthouse Auditing, Web Performance Optimization):
   - Developed 3 high-fidelity, highly responsive landing pages focusing on semantic HTML, modern CSS practices, and responsive design layouts.
   - Achieved top-tier Google Lighthouse scores approaching 100/100 across Performance, Accessibility, Best Practices, and SEO metrics.
   - Implemented intensive frontend performance optimizations, including strict asset compression, next-gen image formats, code-splitting, lazy loading of non-critical elements, and the elimination of render-blocking resources.
7. Private 1-on-1 WebRTC Video Call Application (React, Vite, WebRTC APIs, Supabase Realtime, Tailwind CSS, CSS Animations):
   - Designed and built a React (Vite) application integrated with Supabase Realtime to host private 1-on-1 video calls utilizing a single shared-password login system.
   - Engineered robust WebRTC peer-to-peer connections with Google STUN servers for seamless ICE candidate negotiation and NAT traversal.
   - Developed custom signaling state layer in Supabase for ICE candidate negotiation and exchange.
   - Implemented auto-reconnect fallback logic (ICE restart and PeerConnection rebuilds) alongside a mobile-first dashboard containing mute, camera toggle, and draggable local preview controls.

WORK EXPERIENCE:
1. [YOUR EMPLOYER] - [YOUR JOB TITLE] ([START DATE] - Present):
   - Manage complex client ticketing workflows via text communication with high efficiency.
   - Optimize standard response cycles by keeping internal communication logs structured and accurate.
2. [YOUR PREVIOUS EMPLOYER] - [YOUR PREVIOUS JOB TITLE] ([START DATE] - [END DATE]):
   - Processed massive visual and physical records arrays into institutional digital tracking databases.
   - Ensured 100% data integrity and input accuracy metrics under rapid processing schedules.

EDUCATION:
- [YOUR DEGREE] - [YOUR STATUS], [YOUR UNIVERSITY] ([EXPECTED GRADUATION])
- Graduated Senior High School, [YOUR HIGH SCHOOL] (2020 - 2022)
- Completed Junior High School, [YOUR JUNIOR HIGH SCHOOL] (2016 - 2020)
- Graduated Elementary, [YOUR ELEMENTARY SCHOOL] (2010 - 2016)`;

// State variables
let currentJobData = {
  title: "No job scanned yet",
  company: "Click scan below to extract details",
  description: "",
  url: ""
};
let tailoredResumeHtml = "";

// Initialize App
function initApp() {
  initTabs();
  loadConfiguration();
  registerEventListeners();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

/**
 * Handle Tab Navigation and transitions
 */
function initTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active class from all tabs & panels
      tabs.forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));

      // Set current tab & panel active
      tab.classList.add("active");
      const targetPanel = document.getElementById(tab.dataset.target);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });
}

/**
 * Load saved API key and profile settings from chrome.storage.local
 */
function loadConfiguration() {
  chrome.storage.local.get(["groqApiKey", "geminiApiKey", "developerProfile", "gdriveUrl"], (result) => {
    const key = result.groqApiKey || result.geminiApiKey;
    if (key) {
      document.getElementById("input-api-key").value = key;
    }
    if (result.gdriveUrl) {
      document.getElementById("input-gdrive-url").value = result.gdriveUrl;
    }
    
    // Set developer profile (use default if not saved yet)
    let profileText = result.developerProfile || defaultProfileContext;
    
    document.getElementById("profile-context-textarea").value = profileText;
    
    if (!result.developerProfile) {
      chrome.storage.local.set({ developerProfile: profileText });
    }
  });

  // Render initial default resume in the preview pane
  updateResumePreview(resumeTemplate);
}

/**
 * Set up listeners for buttons and form interactions
 */
function registerEventListeners() {
  // Scraper Page Scanner trigger
  document.getElementById("btn-scan-page").addEventListener("click", scanCurrentTab);

  // Gemini Tailor execution trigger
  document.getElementById("btn-generate").addEventListener("click", generateTailoredAssets);

  // Copy cover letter to clipboard
  document.getElementById("btn-copy-cl").addEventListener("click", copyCoverLetter);

  // Save Config buttons
  document.getElementById("btn-save-config").addEventListener("click", saveApiKey);
  document.getElementById("btn-save-gdrive").addEventListener("click", saveGDriveUrl);
  document.getElementById("btn-save-profile").addEventListener("click", saveProfileContext);

  // Download PDF compilation
  document.getElementById("btn-download-pdf").addEventListener("click", downloadPDF);
  document.getElementById("btn-download-pdf-preview").addEventListener("click", downloadPDF);
}

/**
 * Scan current active tab via the content script
 */
function scanCurrentTab() {
  showLoading("Scanning active job page...");

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (!tabs || tabs.length === 0) {
      hideLoading();
      alert("No active tab found. Please navigate to a job listing page.");
      return;
    }

    const activeTab = tabs[0];
    
    // Attempt sending message to content script on active tab
    chrome.tabs.sendMessage(activeTab.id, { action: "SCAN_JOB_PAGE" }, (response) => {
      hideLoading();
      
      if (chrome.runtime.lastError) {
        const _ignoredError = chrome.runtime.lastError;
        // Script might not be loaded yet; inject it manually
        injectContentScript(activeTab.id);
        return;
      }

      if (response && response.success) {
        updateJobUI(response.data);
      } else {
        alert("Failed to scan the job page. The content script might not be running on this URL.");
      }
    });
  });
}

/**
 * Backup inject content script if the page was loaded before extension initialization
 */
function injectContentScript(tabId) {
  showLoading("Initializing scanner on tab...");
  chrome.scripting.executeScript(
    {
      target: { tabId: tabId },
      files: ["content.js"]
    },
    () => {
      if (chrome.runtime.lastError) {
        hideLoading();
        alert("Cannot script this page. Browser system pages are protected.");
        return;
      }

      // Retry sending message after injection
      setTimeout(() => {
        chrome.tabs.sendMessage(tabId, { action: "SCAN_JOB_PAGE" }, (response) => {
          hideLoading();
          if (response && response.success) {
            updateJobUI(response.data);
          } else {
            alert("Scanner initialized but failed to parse page contents.");
          }
        });
      }, 300);
    }
  );
}

/**
 * Update the DOM interface with scraped job data
 */
function updateJobUI(jobData) {
  currentJobData = jobData;
  document.getElementById("scraped-title").textContent = jobData.title;
  document.getElementById("scraped-company").textContent = jobData.company;
  document.getElementById("job-description-raw").value = jobData.description;
}

/**
 * Compile prompt and coordinate with background.js to hit Groq API (Qwen 2.5)
 */
async function generateTailoredAssets() {
  const jobDesc = document.getElementById("job-description-raw").value;
  if (!jobDesc.trim()) {
    alert("Please scan a job page or paste the job description first.");
    return;
  }

  // Fetch latest developer profile and API key
  chrome.storage.local.get(["groqApiKey", "geminiApiKey", "developerProfile"], async (config) => {
    const apiKey = config.groqApiKey || config.geminiApiKey;
    if (!apiKey) {
      alert("Groq API Key is missing! Go to the 'Configuration' tab and input your Groq API key from console.groq.com/keys.");
      return;
    }

    const developerProfile = (config.developerProfile || defaultProfileContext).trim().slice(0, 4800);
    const cleanedJobDesc = jobDesc
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
      .slice(0, 6000);
    const jobTitle = (currentJobData && currentJobData.title && currentJobData.title !== "No job scanned yet")
      ? currentJobData.title
      : "the open role";
    const companyName = (currentJobData && currentJobData.company && !currentJobData.company.includes("Click scan"))
      ? currentJobData.company
      : "your team";

    showLoading("Generating tailored assets via Groq (Qwen)...");

    const compiledPrompt = `You are an expert technical recruiter and career strategist writing on behalf of [YOUR NAME].
Read the ACTUAL Job Description below carefully and respond directly to what THIS specific employer and role need. NEVER output a generic template or force unrelated tools/projects that the job description did not ask for.

TARGET ROLE: ${jobTitle}
TARGET COMPANY: ${companyName}

JOB DESCRIPTION:
${cleanedJobDesc}

CANDIDATE PROFILE (use ONLY facts, projects, experience, and skills present here — do not invent anything):
${developerProfile}

TASK:
Return ONLY a single valid JSON object with these exact 3 keys:
1. "coverLetter": A natural, job-specific cover letter written specifically for ${jobTitle} at ${companyName}.
   - Format rules: NO fake dates, NO street addresses, NO subject lines. Start directly with a tailored salutation (e.g., "Dear ${companyName} Team," or "Dear Hiring Manager,").
   - Paragraph 1: Directly reference the specific role (${jobTitle}), company (${companyName}), and 1-2 concrete responsibilities, goals, or challenges actually stated in the JOB DESCRIPTION above, and state immediately how [YOUR NAME]'s background fits.
   - Paragraph 2: Highlight ONLY the candidate's projects, work experience, and technologies from CANDIDATE PROFILE that directly match what THIS job description asks for (e.g., if it's frontend/React, focus on React/Next.js/Tailwind/Core Web Vitals; if it's backend/automation/scraping, focus on FastAPI/Python/Asyncio/Webhooks/DOM scraping; if it's mobile, focus on React Native/SQLite/sync; if it's customer support/operations/data entry, focus on Nextvas Client Support, SPES Data Encoding, and workflow efficiency). Mirror the employer's real phrasing and priorities.
   - Paragraph 3: Concise, confident closing tailored to the role that naturally includes BOTH the candidate's portfolio link ([YOUR_PORTFOLIO_URL]) and the exact placeholder [Resume Link] where the tailored 1-page resume URL will be inserted.
   - End with:\n\nSincerely,\n[YOUR NAME]
   - Separate paragraphs with \n\n.
2. "selectedProjects": An array of 3 or 4 project IDs from ['project-recruitment', 'project-trading', 'project-github', 'project-dropshipping', 'project-edtech', 'project-digitalassets', 'project-webrtc'] that are genuinely MOST relevant to this specific job description.
3. "resumeBullets": An object mapping each ID in "selectedProjects" to an array of 1 or 2 concise, high-impact ATS bullet strings (15-24 words each so the tailored resume fits strictly on 1 page), rewritten to echo the real keywords and priorities of this JOB DESCRIPTION while staying 100% faithful to the CANDIDATE PROFILE. Total bullets across all selected projects must equal 6.

Output raw JSON only (no markdown fences, no commentary).`;

    // Send to background service worker
    chrome.runtime.sendMessage(
      { type: "GENERATE_TAILORED_ASSETS", prompt: compiledPrompt },
      (response) => {
        hideLoading();
        
        if (!response) {
          alert("Error: No response received from the extension background service worker.");
          return;
        }

        if (!response.success) {
          alert(`Failed: ${response.error}`);
          return;
        }

        handleAIOutput(response.data);
      }
    );
  });
}

/**
 * Handle, clean, and parse the raw LLM output text
 */
function handleAIOutput(rawText) {
  try {
    const parsedData = robustParse(rawText);
    
    // Display resume bullets in the Tailor console
    let bulletsHtml = "";
    if (typeof parsedData.resumeBullets === "object" && !Array.isArray(parsedData.resumeBullets)) {
      for (const [projId, bullets] of Object.entries(parsedData.resumeBullets)) {
        const readableTitle = projId.replace("project-", "").replace("-", " ").toUpperCase();
        bulletsHtml += `<h4 style="margin-top: 8px; color: var(--accent-color); font-size: 0.8rem;">${readableTitle}</h4>`;
        bulletsHtml += bullets.map(b => `<p style="margin-bottom: 4px; margin-left: 8px;">• ${b}</p>`).join("");
      }
    } else if (Array.isArray(parsedData.resumeBullets)) {
      bulletsHtml = parsedData.resumeBullets
        .map((b, idx) => `<p style="margin-bottom: 6px;"><strong>Bullet ${idx + 1}:</strong> ${b}</p>`)
        .join("");
    }
    document.getElementById("output-resume-bullets").innerHTML = bulletsHtml;

    // Apply tailors directly into the HTML resume template
    tailorResumeTemplate(parsedData.resumeBullets, parsedData.selectedProjects);

    // Show result cards
    document.getElementById("results-section").style.display = "flex";
    
    // Enable PDF download buttons
    document.getElementById("btn-download-pdf-preview").removeAttribute("disabled");

    // Fetch Google Drive URL settings
    chrome.storage.local.get(["gdriveUrl"], (res) => {
      const gdriveUrl = res.gdriveUrl;
      if (gdriveUrl && gdriveUrl.trim()) {
        // Automatically compile PDF blob and upload to Google Drive!
        autoCompileAndUploadToDrive(parsedData.coverLetter, gdriveUrl);
      } else {
        // Display cover letter directly (with normal placeholder)
        displayCoverLetter(parsedData.coverLetter);
        alert("Tailored Cover Letter and Resume Bullets Generated Successfully!");
      }
    });

  } catch (error) {
    console.error("Parsing failed. Raw output: ", rawText);
    alert(`Failed to parse AI output: ${error.message}\n\nRaw output received (first 400 chars):\n${(rawText || '').substring(0, 400)}`);
  }
}

/**
 * Robust parsing of LLM JSON output to handle double JSON, markdown wrappers, or raw text fallbacks.
 */
function robustParse(rawText) {
  let text = rawText.trim();
  
  // Clean markdown wrappers
  if (text.startsWith("```json")) {
    text = text.substring(7);
  } else if (text.startsWith("```")) {
    text = text.substring(3);
  }
  if (text.endsWith("```")) {
    text = text.slice(0, -3);
  }
  text = text.trim();

  // 1. Try parsing directly
  try {
    const parsed = JSON.parse(text);
    if (parsed.coverLetter && (parsed.resumeBullets || parsed.selectedProjects)) {
      return {
        coverLetter: parsed.coverLetter,
        resumeBullets: parsed.resumeBullets || {},
        selectedProjects: parsed.selectedProjects || []
      };
    }
  } catch (e) {
    console.warn("Direct JSON.parse failed. Attempting fallback parse.");
  }

  // 2. Try parsing separate JSON blocks (e.g. if the model outputted multiple JSON arrays/objects)
  const jsonObjects = [];
  const objRegex = /\{[\s\S]*?\}/g;
  let match;
  while ((match = objRegex.exec(text)) !== null) {
    try {
      const parsedObj = JSON.parse(match[0]);
      jsonObjects.push(parsedObj);
    } catch (err) {
      // Skip partial invalid brackets
    }
  }

  let coverLetter = "";
  let resumeBullets = {};
  let selectedProjects = [];

  for (const obj of jsonObjects) {
    if (obj.coverLetter) coverLetter = obj.coverLetter;
    if (obj.selectedProjects && Array.isArray(obj.selectedProjects)) {
      selectedProjects = obj.selectedProjects;
    }
    if (obj.resumeBullets) {
      resumeBullets = obj.resumeBullets;
    }
  }

  // 3. Regex Fallbacks if JSON elements are still missing
  if (!coverLetter) {
    const clMatch = text.match(/"coverLetter"\s*:\s*"([\s\S]*?)"(?=\s*,\s*"|\s*})/i);
    if (clMatch) {
      coverLetter = clMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"');
    } else {
      // Find the three longest text paragraphs as cover letter
      const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(p => p.length > 80);
      if (paragraphs.length >= 3) {
        coverLetter = paragraphs.slice(0, 3).join("\n\n");
      }
    }
  }

  // If resumeBullets is empty/array fallback
  if (Object.keys(resumeBullets).length === 0) {
    // Check if there is a flat list of bullets instead
    const bulletsMatch = text.match(/"resumeBullets"\s*:\s*\[([\s\S]*?)\]/i);
    if (bulletsMatch) {
      const arrContent = bulletsMatch[1];
      const strRegex = /"([\s\S]*?)"/g;
      let m;
      const list = [];
      while ((m = strRegex.exec(arrContent)) !== null) {
        list.push(m[1].replace(/\\"/g, '"').replace(/\\n/g, "\n"));
      }
      resumeBullets = list;
    }
  }

  return {
    coverLetter: coverLetter || "Could not tailor cover letter text automatically. Please verify console logs.",
    resumeBullets: resumeBullets,
    selectedProjects: selectedProjects
  };
}

/**
 * Render the cover letter into the UI
 */
function ensurePortfolioInCoverLetter(clText) {
  const portfolioUrl = "[YOUR_PORTFOLIO_URL]";
  if (!clText || clText.includes(portfolioUrl)) {
    return clText;
  }
  if (/\n\s*Sincerely,/i.test(clText)) {
    return clText.replace(/(\n\s*Sincerely,)/i, `\n\nPortfolio: ${portfolioUrl}\n$1`);
  }
  return `${clText}\n\nPortfolio: ${portfolioUrl}`;
}

function displayCoverLetter(clText) {
  const container = document.getElementById("output-cover-letter");
  if (!container) return;

  const finalClText = ensurePortfolioInCoverLetter(clText);

  // Escape HTML characters to prevent XSS
  let safeText = finalClText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Convert http/https URLs into clickable links while keeping trailing punctuation outside the href
  const urlRegex = /https?:\/\/[^\s<]+/g;
  const formattedHtml = safeText.replace(urlRegex, (rawUrl) => {
    const match = rawUrl.match(/^(.*?)([.,;:!?)]*)$/);
    const cleanUrl = match ? match[1] : rawUrl;
    const trailing = match ? match[2] : "";
    return `<a href="${cleanUrl}" target="_blank" style="color: #3b82f6; font-weight: 600; text-decoration: underline;">${cleanUrl}</a>${trailing}`;
  });

  container.innerHTML = formattedHtml;
}

/**
 * Automate PDF compilation into a Blob and POST it to Google Apps Script
 */
function autoCompileAndUploadToDrive(coverLetterText, webAppUrl) {
  showLoading("Uploading 1-page PDF to Google Drive...");

  const htmlToCompile = tailoredResumeHtml || resumeTemplate;
  const filename = "Resume.pdf";

  compileSinglePagePdfBlob(htmlToCompile, filename)
    .then((pdfBlob) => {
      // Convert PDF Blob to Base64 string for JSON transit
      const reader = new FileReader();
      reader.readAsDataURL(pdfBlob);
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        
        // POST to Google Apps Script proxy
        fetch(webAppUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify({
            base64: base64String,
            filename: filename
          })
        })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`HTTP Error ${response.status}`);
          }
          const rawText = await response.text();
          try {
            return JSON.parse(rawText);
          } catch (err) {
            throw new Error(`Invalid response from Apps Script: ${rawText.substring(0, 150)}`);
          }
        })
        .then((result) => {
          hideLoading();
          if (result.success) {
            console.log("Auto-upload completed! Google Drive Link: ", result.url);
            
            // Search and replace placeholder link in the cover letter
            const mergedLetter = mergeDriveLinkIntoCoverLetter(ensurePortfolioInCoverLetter(coverLetterText), result.url);
            displayCoverLetter(mergedLetter);
            
            alert("Success! 1-page tailored resume uploaded to Google Drive. Link automatically merged into your Cover Letter!");
          } else {
            console.error("Apps Script reported error:", result.error);
            alert(`Drive Upload error: ${result.error}. Cover letter generated with default placeholder.`);
            displayCoverLetter(coverLetterText);
          }
        })
        .catch((error) => {
          hideLoading();
          console.error("Sync fetch error:", error);
          alert(`Google Drive Upload failed. Please check your Web App URL, deployment settings, and console logs. Cover letter generated with default placeholder.`);
          displayCoverLetter(coverLetterText);
        });
      };
    })
    .catch((pdfErr) => {
      hideLoading();
      console.error("PDF Blob generation failed:", pdfErr);
      alert("Resume compiled but PDF generation failed. Cover letter generated with default placeholder.");
      displayCoverLetter(coverLetterText);
    });
}

/**
 * Merge the Google Drive shareable link into the cover letter body
 */
function mergeDriveLinkIntoCoverLetter(coverLetter, driveLink) {
  // Common placeholders LLMs generate
  const placeholders = [
    /\[\s*Insert\s+Resume\s+Link\s*\]/gi,
    /\[\s*Resume\s+Link\s*\]/gi,
    /\[\s*link\s*\]/gi,
    /\[\s*your\s+resume\s+link\s*\]/gi,
    /\[\s*portfolio\/resume\s+link\s*\]/gi,
    /\[\s*insert\s+link\s+here\s*\]/gi
  ];

  let replaced = false;
  let resultText = coverLetter;

  for (const regex of placeholders) {
    if (regex.test(resultText)) {
      resultText = resultText.replace(regex, driveLink);
      replaced = true;
    }
  }

  // If no placeholder matched, prepend/append it at the bottom of the letter
  if (!replaced) {
    resultText += `\n\nResume: ${driveLink}`;
  }
  return resultText;
}

/**
 * Inject the tailored bullet points into the resumeTemplate variables
 */
function tailorResumeTemplate(bullets, selectedProjects) {
  // Create a document element from the resume template string
  const parser = new DOMParser();
  const doc = parser.parseFromString(resumeTemplate, "text/html");

  const allProjectIds = [
    "project-recruitment",
    "project-trading",
    "project-github",
    "project-dropshipping",
    "project-edtech",
    "project-digitalassets",
    "project-webrtc"
  ];

  // If selectedProjects is provided and has items, hide the others and inject bullets
  const cappedProjects = Array.isArray(selectedProjects) ? selectedProjects.slice(0, 4) : [];
  if (cappedProjects.length > 0) {
    allProjectIds.forEach((projId) => {
      const projEl = doc.getElementById(projId);
      if (projEl) {
        if (cappedProjects.includes(projId)) {
          // Show project
          projEl.style.display = "block";
          
          // Inject custom bullets if provided (max 2 per project for single-page fit)
          const projectBullets = bullets[projId];
          if (projectBullets && Array.isArray(projectBullets)) {
            const bulletContainer = projEl.querySelector(".bullets");
            if (bulletContainer) {
              bulletContainer.innerHTML = projectBullets
                .slice(0, 2)
                .map(b => `<li>${b}</li>`)
                .join("");
            }
          }
        } else {
          // Hide project to keep resume single-paged and highly focused
          projEl.style.display = "none";
        }
      }
    });
  } else {
    // Fallback: If AI returned flat array or select failed, show default projects and inject flat list
    const flatBullets = Array.isArray(bullets) ? bullets : Object.values(bullets).flat();
    
    // Show top 4 projects, hide others
    const defaultVisible = ["project-recruitment", "project-trading", "project-dropshipping", "project-edtech"];
    allProjectIds.forEach((projId) => {
      const projEl = doc.getElementById(projId);
      if (projEl) {
        if (defaultVisible.includes(projId)) {
          projEl.style.display = "block";
        } else {
          projEl.style.display = "none";
        }
      }
    });

    // Distribute flat bullets to visible projects
    const b1 = flatBullets[0] || "Built a zero-input browser extension scraper for Wellfound & LinkedIn.";
    const b2 = flatBullets[1] || "Architected a real-time OSINT data pipeline scraping signals from Telegram.";
    const b3 = flatBullets[2] || "Designed an AI-powered developer insights platform authenticating via GitHub OAuth.";
    const b4 = flatBullets[3] || "Developed robust e-commerce architecture utilizing FastAPI backend.";
    const b5 = flatBullets[4] || "Published Board Exam prep mobile app with offline-first caching.";
    const b6 = flatBullets[5] || "Developed 3 responsive landing pages focusing on semantic HTML layouts.";

    const elB1 = doc.getElementById("bullet-project1");
    const elB2 = doc.getElementById("bullet-project2");
    const elB3 = doc.getElementById("bullet-project3");
    const elB4 = doc.getElementById("bullet-project4");
    const elB5 = doc.getElementById("bullet-project5");
    const elB6 = doc.getElementById("bullet-project6");

    if (elB1) elB1.textContent = b1;
    if (elB2) elB2.textContent = b2;
    if (elB3) elB3.textContent = b3;
    if (elB4) elB4.textContent = b4;
    if (elB5) elB5.textContent = b5;
    if (elB6) elB6.textContent = b6;
  }

  // Serialize back to HTML string
  tailoredResumeHtml = doc.documentElement.outerHTML;

  // Update preview panel frame
  updateResumePreview(tailoredResumeHtml);
}

/**
 * Render HTML content inside the preview iframe safely
 */
function updateResumePreview(htmlString) {
  const iframe = document.getElementById("resume-preview-frame");
  if (iframe) {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.open();
    doc.write(htmlString);
    doc.close();
  }
}

/**
 * Copy cover letter text block to clipboard
 */
function copyCoverLetter() {
  const container = document.getElementById("output-cover-letter");
  const text = container ? (container.innerText || container.textContent) : "";
  navigator.clipboard.writeText(text).then(() => {
    const status = document.getElementById("cl-copy-status");
    if (status) {
      status.style.display = "inline";
      setTimeout(() => {
        status.style.display = "none";
      }, 2000);
    }
  });
}

/**
 * Trigger html2pdf compilation and download to disk
 */
/**
 * Render HTML into hidden sandbox, enforce single-page fit, and compile a 1-page PDF Blob.
 */
function compileSinglePagePdfBlob(htmlString, filename) {
  return new Promise((resolve, reject) => {
    const sandbox = document.getElementById("hidden-resume-sandbox");
    if (!sandbox) {
      reject(new Error("Resume sandbox element not found."));
      return;
    }

    if (typeof html2pdf !== "function") {
      reject(new Error("html2pdf library is not loaded properly."));
      return;
    }

    // Parse full HTML document cleanly so resume styles don't leak into the side panel UI
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, "text/html");
    const styleTags = Array.from(doc.querySelectorAll("style"))
      .map(s => s.textContent.replace(/(^|\})\s*body\s*\{/gm, "$1 #hidden-resume-sandbox .resume-root {"))
      .join("\n");

    const containerEl = doc.querySelector(".resume-container");
    const innerMarkup = containerEl ? containerEl.outerHTML : doc.body.innerHTML;

    sandbox.innerHTML = `<style>${styleTags}</style><div class="resume-root">${innerMarkup}</div>`;

    setTimeout(() => {
      try {
        const targetElement = sandbox.querySelector(".resume-container") || sandbox.querySelector(".resume-root") || sandbox;

        // Enforce strict 1-page fit for Letter (7.8in x 10.4in printable area at 780px width => <= 1010px)
        fitElementToSinglePage(targetElement, 1010);

        const options = {
          margin: [0.3, 0.35, 0.3, 0.35],
          filename: filename,
          image: { type: "jpeg", quality: 0.98 },
          enableLinks: true,
          html2canvas: { scale: 2.0, useCORS: true, letterRendering: true, scrollX: 0, scrollY: 0 },
          jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
          pagebreak: { mode: ["avoid-all", "css", "legacy"] }
        };

        html2pdf()
          .set(options)
          .from(targetElement)
          .toPdf()
          .get("pdf")
          .then((pdf) => {
            // Hard clamp: delete any trailing blank overflow page so PDF is guaranteed to be 1 page
            while (pdf.internal.getNumberOfPages() > 1) {
              pdf.deletePage(pdf.internal.getNumberOfPages());
            }
            const blob = pdf.output("blob");
            sandbox.innerHTML = "";
            resolve(blob);
          })
          .catch((err) => {
            sandbox.innerHTML = "";
            reject(err);
          });
      } catch (err) {
        sandbox.innerHTML = "";
        reject(err);
      }
    }, 150);
  });
}

/**
 * Progressively compact spacing, cap visible projects, and tighten typography
 * until targetElement fits comfortably within maxHeightPx (1 Letter page).
 */
function fitElementToSinglePage(targetElement, maxHeightPx) {
  if (!targetElement) return;

  // Step 1: If more than 4 projects are visible (e.g., untailored download), hide extras beyond top 4
  const visibleProjects = Array.from(targetElement.querySelectorAll(".project-item"))
    .filter(el => el.style.display !== "none");
  if (targetElement.scrollHeight > maxHeightPx && visibleProjects.length > 4) {
    visibleProjects.slice(4).forEach(el => {
      el.style.display = "none";
    });
  }

  if (targetElement.scrollHeight <= maxHeightPx) return;

  // Step 2: Progressive spacing & typography compaction (keeps clickable link coordinates exact)
  const compactionSteps = [
    { lineHeight: "1.25", fontSize: "8.5pt", sectionMt: "7px", sectionMb: "4px", itemMb: "5px", liMb: "1px", liFs: "8.3pt" },
    { lineHeight: "1.20", fontSize: "8.1pt", sectionMt: "5px", sectionMb: "3px", itemMb: "4px", liMb: "1px", liFs: "7.9pt" },
    { lineHeight: "1.16", fontSize: "7.7pt", sectionMt: "4px", sectionMb: "2px", itemMb: "3px", liMb: "0.5px", liFs: "7.6pt" }
  ];

  for (const step of compactionSteps) {
    const root = targetElement.closest(".resume-root") || targetElement;
    root.style.lineHeight = step.lineHeight;
    root.style.fontSize = step.fontSize;

    targetElement.querySelectorAll(".section-title").forEach(el => {
      el.style.marginTop = step.sectionMt;
      el.style.marginBottom = step.sectionMb;
    });
    targetElement.querySelectorAll(".project-item, .work-item").forEach(el => {
      el.style.marginBottom = step.itemMb;
    });
    targetElement.querySelectorAll(".bullets li").forEach(el => {
      el.style.marginBottom = step.liMb;
      el.style.fontSize = step.liFs;
    });

    if (targetElement.scrollHeight <= maxHeightPx) return;
  }

  // Step 3: If still overflowing with 4 projects, hide the 4th project as last-resort single-page guard
  const remainingProjects = Array.from(targetElement.querySelectorAll(".project-item"))
    .filter(el => el.style.display !== "none");
  if (targetElement.scrollHeight > maxHeightPx && remainingProjects.length > 3) {
    remainingProjects[remainingProjects.length - 1].style.display = "none";
  }
}

/**
 * Trigger html2pdf compilation and download to disk
 */
function downloadPDF() {
  const htmlToCompile = tailoredResumeHtml || resumeTemplate;
  const filename = "Resume.pdf";

  showLoading("Compiling 1-Page PDF Resume...");

  compileSinglePagePdfBlob(htmlToCompile, filename)
    .then((blob) => {
      const blobUrl = URL.createObjectURL(blob);

      if (chrome && chrome.downloads && chrome.downloads.download) {
        chrome.downloads.download(
          {
            url: blobUrl,
            filename: filename,
            saveAs: true
          },
          (downloadId) => {
            hideLoading();
            if (chrome.runtime.lastError) {
              console.warn("chrome.downloads fallback:", chrome.runtime.lastError);
              triggerAnchorDownload(blobUrl, filename);
            }
          }
        );
      } else {
        triggerAnchorDownload(blobUrl, filename);
        hideLoading();
      }
    })
    .catch((err) => {
      hideLoading();
      console.error("PDF Compilation error:", err);
      alert(`PDF Compilation failed: ${err.message || err}`);
    });
}

function triggerAnchorDownload(blobUrl, filename) {
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Save Google AI Studio API Key
 */
function saveApiKey() {
  const apiKey = document.getElementById("input-api-key").value.trim();
  if (!apiKey) {
    alert("Please enter a valid Groq API key (starts with gsk_).");
    return;
  }
  if (apiKey.startsWith("AIza")) {
    alert("That looks like a Google Gemini key (starts with AIza). Please get a Groq API key (starts with gsk_) from https://console.groq.com/keys.");
    return;
  }
  chrome.storage.local.set({ groqApiKey: apiKey, geminiApiKey: "" }, () => {
    alert("Groq API Key saved successfully!");
  });
}

/**
 * Save Google Drive Apps Script URL
 */
function saveGDriveUrl() {
  const url = document.getElementById("input-gdrive-url").value.trim();
  chrome.storage.local.set({ gdriveUrl: url }, () => {
    alert("Google Drive settings saved successfully!");
  });
}

/**
 * Save Developer Profile Prompt Context
 */
function saveProfileContext() {
  const profileText = document.getElementById("profile-context-textarea").value.trim();
  if (!profileText) {
    alert("Developer profile content cannot be empty.");
    return;
  }
  chrome.storage.local.set({ developerProfile: profileText }, () => {
    alert("Master Developer Profile context updated successfully!");
  });
}

// UI Loader Helpers
function showLoading(text) {
  const overlay = document.getElementById("loading-overlay");
  const loadingText = document.getElementById("loading-text");
  loadingText.textContent = text;
  overlay.style.display = "flex";
}

function hideLoading() {
  document.getElementById("loading-overlay").style.display = "none";
}
