
import { OpenRouter } from '@openrouter/sdk'
import { configDotenv } from "dotenv";

configDotenv()
export const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});
