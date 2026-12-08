import { Schema, model } from 'mongoose';
import { z } from 'zod';

/**
 * @openapi
 * components:
 *   schemas:
 *     RegisterInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *           example: Una
 *         email:
 *           type: string
 *           example: una@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 64
 *           example: difficult password
 *     LoginInput:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           example: una@example.com
 *         password:
 *           type: string
 *           example: difficult password
 *     PublicUser:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         name:
 *           type: string
 *         email:
 *           type: string
 *     TokenResponse:
 *       type: object
 *       properties:
 *         token:
 *           type: string
 *           description: Short-lived JWT access token. Send it as "Authorization Bearer token".
 */

// Same rules as the Angular register form. Zod checks the body before the controller runs.
export const registerZSchema = z.object({
  name: z.string().trim().min(1).max(50),
  email: z.email().toLowerCase(),
  password: z.string().min(8).max(64),
});

export const loginZSchema = z.object({
  email: z.email().toLowerCase(),
  password: z.string().min(1).max(64),
});

export interface IUser {
  name: string;
  email: string;
  passwordHash: string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    // unique builds an index, so two users with the same email can never be saved (even in a race)
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select:false -> queries leave the hash out unless asked with .select('+passwordHash')
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

export const UserModel = model<IUser>('User', userSchema);
