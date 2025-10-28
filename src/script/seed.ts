import { db } from "@/db";
import { usersTable, account, categories, transcations } from "@/db/schema";
import { eq } from "drizzle-orm";
import { faker } from "@faker-js/faker";

// Helper to generate random date in last 30 days
const randomDate = () => {
  const now = new Date();
  const daysAgo = Math.floor(Math.random() * 30);
  const date = new Date(now);
  date.setDate(now.getDate() - daysAgo);
  return date;
};

async function seed() {
  console.log("Seeding database...");

  // 1️⃣ Users
  const userIds: number[] = [];
  for (let i = 1; i <= 2; i++) {
    const user = await db.insert(usersTable).values({
      name: `User ${i}`,
      age: 20 + i,
      email: `user${i}@example.com`,
    }).returning({ id: usersTable.id });
    userIds.push(user[0].id);
  }

  // 2️⃣ Accounts
  const accountIds: string[] = [];
  for (const userId of userIds) {
    const acc = await db.insert(account).values({
      name: `Account for user ${userId}`,
      userId: userId.toString(),
      plaidId: faker.finance.accountName(),
    }).returning({ id: account.id });
    accountIds.push(acc[0].id);
  }

  // 3️⃣ Categories
  const categoryIds: string[] = [];
  const categoryNames = ["Food", "Transport", "Salary", "Entertainment"];
  for (const userId of userIds) {
    for (const name of categoryNames) {
      const cat = await db.insert(categories).values({
        name,
        userId: userId.toString(),
        plaudId: faker.finance.accountName(),
      }).returning({ id: categories.id });
      categoryIds.push(cat[0].id);
    }
  }

  // 4️⃣ Transactions
  for (const accId of accountIds) {
    for (let i = 0; i < 10; i++) {
      const amount = Math.floor(Math.random() * 1000) * (Math.random() < 0.7 ? 1 : -1); // income or expense
      const categoryId = categoryIds[Math.floor(Math.random() * categoryIds.length)];
      await db.insert(transcations).values({
        amount,
        payee: faker.company.name(),
        notes: faker.lorem.sentence(),
        date: randomDate(),
        accountId: accId,
        categoryId,
      });
    }
  }

  console.log("Seeding completed!");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
