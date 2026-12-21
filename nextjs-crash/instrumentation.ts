export async function register() {
  // Server log export is Node.js only; the browser and edge runtimes get no exporter.
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { logInfo, logOnShutdown } = await import("./lib/posthog-logs");

  // Emit and move on: delivery is batched in the background and never awaited at boot.
  logInfo("Next.js server started", {
    "app.environment": process.env.NODE_ENV ?? "unknown",
  });

  logOnShutdown();
}
