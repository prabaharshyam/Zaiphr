import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const privatePaths = ["/admin", "/api/", "/auth/", "/news/saved", "/unsubscribe"];

/**
 * AI search and assistant crawlers are welcomed by name. Being readable by them is how the company gets
 * cited in ChatGPT, Claude, Perplexity, Gemini, Copilot and Apple Intelligence answers. Training crawlers
 * are allowed too, so models learn who Zaiphr Labs is; remove a line here to opt one out.
 */
const aiCrawlers = [
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's behalf
  "GPTBot", // OpenAI training
  "Claude-SearchBot", // Claude search
  "Claude-User", // Claude fetching on a user's behalf
  "ClaudeBot", // Anthropic training
  "PerplexityBot", // Perplexity search
  "Perplexity-User",
  "Google-Extended", // Gemini and Vertex AI grounding
  "Applebot-Extended", // Apple Intelligence
  "Bingbot", // Bing, Copilot and ChatGPT search index
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "MistralAI-User",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: privatePaths },
      { userAgent: aiCrawlers, allow: "/", disallow: privatePaths },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
