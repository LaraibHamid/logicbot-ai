import { responses } from "../data/responses";
import { normalizeInput } from "./normalizeInput";

export function getBotResponse(message) {
  const input = normalizeInput(message);

  // Weather
  if (input.includes("weather")) {
    return "🌤️ I cannot access live weather because I don't use the internet.";
  }

  // Time
  if (input.includes("time")) {
    return `🕒 Current Time: ${new Date().toLocaleTimeString()}`;
  }

  // Date
  if (input.includes("date")) {
    return `📅 Today's Date: ${new Date().toLocaleDateString()}`;
  }

  // Rule Matching
  for (const key in responses) {
    const rule = responses[key];

    if (rule.keywords.some(keyword => input.includes(keyword))) {
      return rule.response;
    }
  }

  return "🤖 I'm still a rule-based chatbot, so I don't understand that yet.";
}