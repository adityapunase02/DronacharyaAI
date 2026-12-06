// Single place for the Gemini model settings. Google retires models regularly
// (gemini-1.5-flash was shut down), so the model can be overridden with the
// GEMINI_MODEL env var on Vercel without a code change.
// gemini-3.5-flash-lite is used because it answers in seconds; the larger
// gemini-3.8-flash took ~3 minutes for the industry-insights prompt.
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Fail after 60s instead of leaving the user on a spinner.
export const GEMINI_REQUEST_OPTIONS = { timeout: 60_000 };
