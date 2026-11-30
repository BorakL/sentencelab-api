import dotenv from "dotenv";

dotenv.config();

const env = {
    MONGO_URI_TEST: process.env.MONGO_URI_TEST,
    PORT: process.env.PORT || 5000,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    MODEL: process.env.OPENAI_MODEL || "gpt-5.5",
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL || "gemini-3.8-flash",
    BASE_URL: process.env.BASE_URL
}

export default env;