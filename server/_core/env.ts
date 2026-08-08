export const ENV = {
  databaseUrl: process.env.DATABASE_URL ?? "",
  sessionSecret: process.env.JWT_SECRET ?? "",
  isProduction: process.env.NODE_ENV === "production",
  // Optional: any OpenAI-compatible endpoint powers the AI shopping assistant.
  aiApiUrl: process.env.AI_API_URL ?? "",
  aiApiKey: process.env.AI_API_KEY ?? "",
};
