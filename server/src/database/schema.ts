


import { bigint, pgTable, varchar, text, timestamp } from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {

    id: bigint("id", {mode: "number"})
    .primaryKey()
    .generatedByDefaultAsIdentity(),

    firstName: varchar("first_name", {length: 40})
    .notNull(),

    lastName: varchar("last_name", {length: 40})
    .notNull(),

    email: varchar("email", {length: 255})
    .notNull()
    .unique(),

    phoneNumber: varchar("phone_number", {length: 15}),

    password: text("password_hash").notNull(),

    createdAt: timestamp("created_at", {withTimezone: false})
    .notNull()
    .defaultNow(),

    updatedAt: timestamp("updated_at", {withTimezone: false})
    .notNull()
    .defaultNow()
})