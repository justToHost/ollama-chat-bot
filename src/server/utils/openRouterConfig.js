
import { OpenRouter } from '@openrouter/sdk'
import { configDotenv } from "dotenv";

configDotenv()
console.log(process.env.OPENROUTER_API_KEY, ' .env processes')
export const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});
