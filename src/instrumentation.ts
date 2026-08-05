export async function register(): Promise<void> {
  // Node server only — never run in the Edge runtime or the browser.
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { validateServerEnv } = await import("@/lib/env");
  validateServerEnv();
}
