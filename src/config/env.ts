import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().int().positive(),
    NODE_ENV: z.enum(["development", "test", "production"]),
    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
    API_KEY: z.string().min(1, "API_KEY is required").optional(),
    CORS_ORIGIN: z.string().min(1).default("http://localhost:4200"),
    JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
    JWT_EXPIRES_IN: z.string().default("15m"),
    REFRESH_TOKEN_DAYS: z.coerce.number().int().positive().default(7),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
    console.error("Environment validation failed");
    console.error(z.prettifyError(result.error));
    process.exit(1);
}

export const env = {
    port: result.data.PORT,
    nodeEnv: result.data.NODE_ENV,
    mongoURI: result.data.MONGODB_URI,
    apiKey: result.data.API_KEY || "default_api_key",
    corsOrigin: result.data.CORS_ORIGIN,
    jwtSecret: result.data.JWT_SECRET,
    jwtExpiresIn: result.data.JWT_EXPIRES_IN,
    refreshTokenDays: result.data.REFRESH_TOKEN_DAYS,
};
