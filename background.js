// Background service worker for JobHuntX AI (MV3) - Powered by Groq (Qwen)

// Configure side panel to open on clicking the extension toolbar icon
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error("Error setting panel behavior:", error));

console.log("JobHuntX AI Background Worker Initialized (Groq / Qwen).");

// Listener for messages from sidepanel.js or content.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "GENERATE_TAILORED_ASSETS") {
    chrome.storage.local.get(["groqApiKey", "geminiApiKey"], (result) => {
      const apiKey = (result.groqApiKey || result.geminiApiKey || "").trim();
      if (!apiKey) {
        sendResponse({
          success: false,
          error: "Groq API Key is missing. Please save your API key (from console.groq.com/keys) in the 'Configuration' tab."
        });
        return;
      }

      if (apiKey.startsWith("AIza")) {
        sendResponse({
          success: false,
          error: "Your saved API key starts with 'AIza' (a Google Gemini key). JobHuntX now uses Groq (Qwen) — please paste a Groq API key (starts with 'gsk_') from console.groq.com/keys in the Configuration tab and click Save."
        });
        return;
      }

      fetchGroqAPI(request.prompt, apiKey)
        .then((data) => {
          sendResponse({ success: true, data: data });
        })
        .catch((error) => {
          console.error("Groq API call failed:", error);
          sendResponse({ success: false, error: formatGroqError(error.message) });
        });
    });
    return true; // Keep message channel open for async response
  }
});

/**
 * Dynamically discover active Qwen models from GroqCloud API catalog,
 * filtering out decommissioned or deprecated models.
 */
async function getAvailableQwenModels(apiKey) {
  try {
    const res = await fetch("https://api.groq.com/openai/v1/models", {
      headers: {
        "Authorization": `Bearer ${apiKey}`
      }
    });
    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.data)) {
        const qwenModels = data.data
          .filter(m => {
            const id = (m.id || "").toLowerCase();
            const isDeprecated =
              id.includes("coder") ||
              id.includes("qwq") ||
              id.includes("3.6") ||
              id === "qwen/qwen3-32b";
            return id.includes("qwen") && !isDeprecated && m.active !== false;
          })
          .map(m => m.id);

        if (qwenModels.length > 0) {
          qwenModels.sort((a, b) => {
            if (a.includes("3.8")) return -1;
            if (b.includes("3.8")) return 1;
            if (a.includes("2.5-32b")) return -1;
            if (b.includes("2.5-32b")) return 1;
            return 0;
          });
          return qwenModels;
        }
      }
    }
  } catch (e) {
    console.warn("Could not query Groq models catalog, using verified fallback:", e);
  }

  return ["qwen/qwen3.8-27b", "qwen-2.5-32b"];
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function extractGroqErrorDetail(errorText) {
  try {
    const parsed = JSON.parse(errorText);
    if (parsed && parsed.error && parsed.error.message) {
      return parsed.error.message;
    }
  } catch (e) {}
  return errorText;
}

/**
 * Execute Groq Chat Completions API with Qwen models.
 * Keeps max_tokens bounded to stay safely within Groq Free Tier's 8,000 TPM limit,
 * disables Qwen3 thinking tokens (reasoning_effort: "none"), and handles compact/backoff retries.
 */
async function fetchGroqAPI(compiledPrompt, apiKey) {
  const models = await getAvailableQwenModels(apiKey);
  let lastError = null;

  for (const model of models) {
    // Allow up to 2 attempts on a model (e.g. if payload trim or brief retry-after is needed)
    let promptToSend = compiledPrompt;
    let maxTokensToSend = 1300;
    let includeReasoningParams = model.includes("qwen3");

    for (let attemptIdx = 0; attemptIdx < 2; attemptIdx++) {
      try {
        const requestBody = {
          model: model,
          messages: [
            {
              role: "system",
              content: "You are an expert technical recruiter and career writer. Read the job description carefully and tailor every response specifically to what that job asks for. Output strictly valid JSON."
            },
            {
              role: "user",
              content: promptToSend
            }
          ],
          temperature: 0.55,
          max_tokens: maxTokensToSend,
          response_format: { type: "json_object" }
        };

        if (includeReasoningParams) {
          requestBody.reasoning_effort = "none";
        }

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify(requestBody)
        });

        if (response.ok) {
          const json = await response.json();
          if (json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content) {
            const content = json.choices[0].message.content.trim();
            if (content.length > 0) {
              return content;
            }
          }
        }

        const errorText = await response.text();
        const detail = extractGroqErrorDetail(errorText) || response.statusText;
        lastError = new Error(`Groq API Error (HTTP ${response.status} on ${model}): ${detail}`);

        if (response.status === 401) {
          throw new Error(`Invalid Groq API Key (HTTP 401): ${detail}`);
        }

        // If 400 was caused by reasoning_effort on a model variant, retry cleanly without it
        if (response.status === 400 && includeReasoningParams && detail.toLowerCase().includes("reasoning")) {
          includeReasoningParams = false;
          continue;
        }

        // Handle 413 Payload Too Large or 429 TPM / Rate Limit
        if ((response.status === 413 || response.status === 429) && attemptIdx === 0) {
          const lowerDetail = detail.toLowerCase();
          if (lowerDetail.includes("too large") || lowerDetail.includes("requested") || lowerDetail.includes("tokens")) {
            // Trim prompt and lower max_tokens so total tokens fit well inside 8,000 TPM free tier
            promptToSend = promptToSend.slice(0, 7500);
            maxTokensToSend = 950;
            await sleep(800);
            continue;
          }
          const retryAfterHeader = parseFloat(response.headers.get("retry-after") || "0");
          if (retryAfterHeader > 0 && retryAfterHeader <= 5) {
            await sleep(Math.ceil(retryAfterHeader * 1000) + 250);
            continue;
          }
        }

        // Move to next fallback model on 404/429/413/503
        if ([400, 404, 413, 429, 503].includes(response.status)) {
          break;
        }
      } catch (err) {
        lastError = err;
        if (err.message && err.message.includes("HTTP 401")) {
          throw err;
        }
        break;
      }
    }
  }

  throw lastError || new Error("Failed to receive a valid response from Groq API.");
}

/**
 * Format raw API errors while preserving the exact Groq diagnostic detail.
 */
function formatGroqError(rawErrorMessage) {
  if (rawErrorMessage.includes("413") || rawErrorMessage.includes("429") || rawErrorMessage.toLowerCase().includes("rate_limit") || rawErrorMessage.toLowerCase().includes("limit")) {
    return `Groq Rate / Token Limit Error:
${rawErrorMessage}

How to fix:
1. If it mentions "tokens per minute (TPM)" or "Request too large": shorten the pasted job description text slightly (Groq Free Tier Qwen has an 8,000 TPM cap per minute).
2. If you haven't used the key yet: verify your organization limits at https://console.groq.com/settings/limits or generate a fresh Groq key at https://console.groq.com/keys and click Save Settings.`;
  }

  if (rawErrorMessage.includes("401")) {
    return `Invalid Groq API Key:
${rawErrorMessage}

Please create/copy your key from https://console.groq.com/keys (starts with gsk_) and click Save Settings in the Configuration tab.`;
  }

  return rawErrorMessage;
}
