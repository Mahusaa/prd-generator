import * as dotenv from "dotenv";

// Load .env file BEFORE importing db
dotenv.config();

import * as crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { db } from "./index";
import { account, user } from "./schema";

async function hashPassword(password: string): Promise<string> {
  // Use bcrypt to match better-auth's password hashing
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    // Create a test user
    const testUser = await db
      .insert(user)
      .values({
        id: crypto.randomUUID(),
        name: "Test User",
        email: "test@example.com",
        emailVerified: true,
      })
      .returning();

    console.log("✅ Created test user:", testUser[0].email);

    // Create account with password for the test user
    const hashedPassword = await hashPassword("password123");

    await db.insert(account).values({
      id: crypto.randomUUID(),
      accountId: testUser[0].email, // better-auth uses email as accountId for credential provider
      providerId: "credential",
      userId: testUser[0].id,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✅ Created account with password");

    console.log("\n🎉 Seed completed successfully!");
    console.log("\n📝 Test credentials:");
    console.log("   Email: test@example.com");
    console.log("   Password: password123");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  }

  process.exit(0);
}

seed();
