// Single place for the Gemini model name. Google retires models regularly
// (gemini-1.5-flash was shut down), so it can be overridden with the
// GEMINI_MODEL env var on Vercel without a code change.
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
