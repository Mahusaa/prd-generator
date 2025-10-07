import * as dotenv from "dotenv";

dotenv.config();

async function createTestUser() {
  console.log("🌱 Creating test user via better-auth...");

  const baseURL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const response = await fetch(`${baseURL}/api/auth/sign-up/email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: "test@example.com",
        password: "password123",
        name: "Test User",
      }),
    });

    if (response.ok) {
      console.log("✅ Test user created successfully!");
      console.log("\n📝 Test credentials:");
      console.log("   Email: test@example.com");
      console.log("   Password: password123");
    } else {
      const error = await response.text();
      console.error("❌ Failed to create user:", error);
      console.log("\n💡 Possible issues:");
      console.log("   1. User already exists - try a different email");
      console.log(
        "   2. Database tables not created - run: bun run db:migrate",
      );
      console.log("   3. DATABASE_URL not configured properly");
    }
  } catch (error) {
    console.error("❌ Error:", error);
    console.log("\n⚠️  Make sure the dev server is running: bun dev");
  }
}

createTestUser();
