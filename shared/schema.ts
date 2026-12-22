import { randomUUID } from "crypto";
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// The app generates each id instead of relying on the database default. In
// production, verification_codes.id defaulted to the literal text
// "gen_random_uuid()", so every insert after the first hit a duplicate key.
const id = () =>
  varchar("id").primaryKey().default(sql`gen_random_uuid()`).$defaultFn(() => randomUUID());

export const users = pgTable("users", {
  id: id(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const verificationCodes = pgTable("verification_codes", {
  id: id(),
  email: text("email").notNull(),
  code: text("code").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const insertVerificationCodeSchema = createInsertSchema(verificationCodes).omit({
  id: true,
});

export type InsertVerificationCode = z.infer<typeof insertVerificationCodeSchema>;
export type VerificationCode = typeof verificationCodes.$inferSelect;

export const donorSessions = pgTable("donor_sessions", {
  id: id(),
  email: text("email").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  expiresAt: timestamp("expires_at").notNull(),
});

export const insertDonorSessionSchema = createInsertSchema(donorSessions).omit({
  id: true,
});

export type InsertDonorSession = z.infer<typeof insertDonorSessionSchema>;
export type DonorSession = typeof donorSessions.$inferSelect;
