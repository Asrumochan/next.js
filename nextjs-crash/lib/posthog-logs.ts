import { SeverityNumber, type Logger } from "@opentelemetry/api-logs";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";

// Dedicated PostHog logger. Only lines emitted through it are exported;
// the app's own console/logging output is not routed here.
// To also export the app's existing logs, emit them through `posthogLogger`.

const SERVICE_NAME = "nextjs-crash";
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").trim().replace(/\/+$/, "");

let loggerProvider: LoggerProvider | undefined;

if (token) {
  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": SERVICE_NAME }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  });
} else if (process.env.NODE_ENV !== "production") {
  console.warn(
    "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured",
  );
}

// Logger taken from the provider constructed above, not from the global `logs` API.
export const posthogLogger: Logger | undefined = loggerProvider?.getLogger(SERVICE_NAME);

export function logInfo(body: string, attributes: Record<string, string | number | boolean> = {}) {
  try {
    posthogLogger?.emit({ body, severityNumber: SeverityNumber.INFO, severityText: "INFO", attributes });
  } catch {
    // Logging must never break the app.
  }
}

export function logOnShutdown() {
  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    process.once(signal, () => {
      logInfo("Next.js server shutting down", { "process.signal": signal });
      void flushPosthogLogs().finally(() => {
        // If nothing else handles the signal, preserve the default termination.
        if (process.listenerCount(signal) === 0) process.kill(process.pid, signal);
      });
    });
  }
}

// Flush at shutdown only, with a short bound; never awaited during boot.
export async function flushPosthogLogs(timeoutMs = 2000) {
  if (!loggerProvider) return;
  try {
    await Promise.race([
      loggerProvider.shutdown(),
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // Ignore delivery errors.
  }
}
