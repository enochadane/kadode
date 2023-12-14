import { relations } from "drizzle-orm";
import { pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "@/db/models/users";

export const contacts = pgTable("contacts", {
  uuid: varchar("uuid", { length: 256 }).primaryKey(),
  userUUID: varchar("userUUID", { length: 256 }).references(() => users.uuid),
  firstName: text("firstName").notNull(),
  lastName: text("lastName").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const contactsRelations = relations(users, ({ many }) => ({
  contacts: many(contacts),
}));

export const selectContactsSchema = createSelectSchema(contacts);

export const insertContactsSchema = createInsertSchema(contacts, {
  uuid: z.string().uuid().optional(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
});
