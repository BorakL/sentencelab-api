import dotenv from "dotenv";

dotenv.config();

const env = {
    MONGO_URI_TEST: process.env.MONGO_URI_TEST,
    PORT: process.env.PORT || 5000,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    MODEL: process.env.OPENAI_MODEL || "gpt-5.5"
}

export default env;