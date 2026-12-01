import { NextRequest } from "next/server";

// Crawlers, link unfurlers and uptime pingers shouldn't wake your phone up.
const BOT_PATTERN =
  /bot|crawler|spider|crawling|facebookexternalhit|whatsapp|telegram|slackbot|discordbot|linkedinbot|twitterbot|embedly|slurp|bingpreview|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|axios|postman|vercel-screenshot/i;

function readDevice(ua: string) {
  const browser =
    /edg\//i.test(ua) ? "Edge"
    : /opr\/|opera/i.test(ua) ? "Opera"
    : /chrome|crios/i.test(ua) ? "Chrome"
    : /firefox|fxios/i.test(ua) ? "Firefox"
    : /safari/i.test(ua) ? "Safari"
    : "Unknown browser";

  const os =
    /iphone|ipad|ipod/i.test(ua) ? "iOS"
    : /android/i.test(ua) ? "Android"
    : /windows/i.test(ua) ? "Windows"
    : /mac os x/i.test(ua) ? "macOS"
    : /linux/i.test(ua) ? "Linux"
    : "Unknown OS";

  const kind = /mobile|iphone|ipod|android.*mobile/i.test(ua)
    ? "Phone"
    : /ipad|tablet/i.test(ua)
      ? "Tablet"
      : "Desktop";

  return { browser, os, kind };
}

// "https://www.linkedin.com/feed/" -> "LinkedIn"
function readSource(referrer: string, ref: string | null) {
  if (ref) return `Tagged link: ${ref}`;
  if (!referrer) return "Direct (typed the URL, or opened from an app)";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    const known: Record<string, string> = {
      "linkedin.com": "LinkedIn",
      "lnkd.in": "LinkedIn",
      "github.com": "GitHub",
      "google.com": "Google search",
      "x.com": "X / Twitter",
      "t.co": "X / Twitter",
      "instagram.com": "Instagram",
      "mail.google.com": "Gmail",
    };
    return known[host] ?? host;
  } catch {
    return referrer;
  }
}

/**
 * Health check: reports whether the mailer is wired up, without ever
 * revealing the key itself. Visit /api/notify-visit in a browser.
 */
// Overridable, but defaulted so that RESEND_API_KEY is the only variable
// that has to be configured for notifications to start working.
const DEFAULT_NOTIFY_EMAIL = "puneetkathpalia99@gmail.com";

export async function GET() {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL ?? DEFAULT_NOTIFY_EMAIL;

  let keyAccepted: boolean | "unchecked" = "unchecked";
  if (apiKey) {
    try {
      const probe = await fetch("https://api.resend.com/domains", {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      keyAccepted = probe.ok;
    } catch {
      keyAccepted = false;
    }
  }

  return Response.json(
    {
      hasApiKey: Boolean(apiKey),
      hasNotifyEmail: Boolean(notifyEmail),
      notifyEmailDomain: notifyEmail?.split("@")[1] ?? null,
      keyAccepted,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.NOTIFY_EMAIL ?? DEFAULT_NOTIFY_EMAIL;

  if (!apiKey) {
    console.error("notify-visit: RESEND_API_KEY env var is not set.");
    return new Response(null, { status: 204 });
  }

  const headers = request.headers;
  const ua = headers.get("user-agent") ?? "";

  if (BOT_PATTERN.test(ua)) {
    return new Response(null, { status: 204 });
  }

  let body: { referrer?: string; ref?: string | null; path?: string } = {};
  try {
    body = await request.json();
  } catch {
    // An empty or malformed body is fine; we still have the headers.
  }

  const { browser, os, kind } = readDevice(ua);
  const source = readSource(body.referrer ?? "", body.ref ?? null);

  const city = headers.get("x-vercel-ip-city");
  const region = headers.get("x-vercel-ip-country-region");
  const country = headers.get("x-vercel-ip-country");
  const place =
    [city ? decodeURIComponent(city) : null, region, country]
      .filter(Boolean)
      .join(", ") || "Location unavailable";

  const when = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const rows: [string, string][] = [
    ["When", `${when} IST`],
    ["Where", place],
    ["Came from", source],
    ["Device", `${kind} · ${os} · ${browser}`],
    ["Page", body.path || "/"],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;max-width:480px">
      <h2 style="margin:0 0 4px;font-size:18px">Someone opened your portfolio</h2>
      <p style="margin:0 0 16px;color:#666;font-size:13px">pk-journey.vercel.app</p>
      <table style="border-collapse:collapse;font-size:14px;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:6px 12px 6px 0;color:#888;white-space:nowrap;vertical-align:top">${label}</td>
            <td style="padding:6px 0"><strong>${value}</strong></td>
          </tr>`,
          )
          .join("")}
      </table>
      <p style="margin:20px 0 0;color:#999;font-size:12px;line-height:1.5">
        Location is approximate (derived from network, not GPS) and a visitor's
        name or email is never available from a page view.
      </p>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.NOTIFY_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: [notifyEmail],
        subject: `Portfolio visit — ${place}`,
        html,
      }),
    });

    if (!res.ok) {
      console.error("notify-visit: Resend rejected the send", res.status, await res.text());
    }
  } catch (error) {
    // Never let a notification failure surface to the visitor.
    console.error("notify-visit: could not reach Resend", error);
  }

  return new Response(null, { status: 204 });
}
