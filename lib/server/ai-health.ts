import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { unstable_cache } from "next/cache";
import { istDate } from "@/lib/news/types";
import { env, hasAi } from "./env";
import { layout, p, sendEmail } from "./email";

export type AiOutage = "credit" | "key";

const REASON: Record<AiOutage, string> = {
  credit: "The Anthropic account is out of credit. Topping it up is all that is needed.",
  key: "Anthropic refused the site's API key. It may have been switched off, replaced or limited.",
};

/**
 * Why Claude is refusing us, when the reason won't pass on its own. Null for rate limits, overloads,
 * network trouble and anything else worth simply trying again.
 */
export function aiOutage(err: unknown): AiOutage | null {
  if (!(err instanceof Anthropic.APIError)) return null;
  if (err.status === 402 || err.type === "billing_error" || /credit balance/i.test(err.message)) return "credit";
  return err.status === 401 || err.status === 403 ? "key" : null;
}

/**
 * Asks the chat model for one word, at most every 10 minutes however many visitors there are. With no
 * credit the question is refused and costs nothing. After a top-up it passes, and the assistant is back.
 */
const probe = unstable_cache(
  async (): Promise<AiOutage | null> => {
    try {
      await new Anthropic({ apiKey: env.anthropicKey, maxRetries: 0, timeout: 8000 }).messages.create({
        model: env.chatModel,
        max_tokens: 16,
        output_config: { effort: "low" },
        messages: [{ role: "user", content: "Reply with: ok" }],
      });
      return null;
    } catch (err) {
      return aiOutage(err);
    }
  },
  ["ai-health"],
  { revalidate: 600 },
);

/** Whether the assistant can answer right now. */
export async function aiAvailable() {
  if (!hasAi()) return false;
  const outage = await probe();
  if (outage) await alert(outage);
  return !outage;
}

// The arguments are the cache key, so this sends one email per day and reason. A failed send is not kept.
const alertOncePerDay = unstable_cache(
  async (day: string, outage: AiOutage) => {
    const sent = await sendEmail({
      to: env.leadNotifyEmail,
      subject: "Zaiphr Labs: the site's AI has stopped working",
      html: layout(
        "The site's AI has stopped working",
        p(`On ${day} the website could not use Claude. ${REASON[outage]}`) +
          p("Until then the chat assistant is hidden from visitors, and the Stack Finder and daily news use their simpler fallbacks.") +
          p("Once it is fixed, the assistant returns by itself in about 10 minutes."),
      ),
    });
    if (!sent) throw new Error("alert email not sent");
    return true;
  },
  ["ai-alert"],
  { revalidate: 172800 },
);

/** Goes to the address that already gets the site's lead notices, and only from the live site. */
async function alert(outage: AiOutage) {
  if (process.env.VERCEL_ENV !== "production") return;
  try {
    await alertOncePerDay(istDate(), outage);
  } catch (e) {
    console.error("[ai-health] alert failed", e);
  }
}

/** For the catch block of any AI feature. Ignores passing trouble, and never throws. */
export async function reportAiFailure(err: unknown) {
  const outage = aiOutage(err);
  if (outage) await alert(outage);
}
