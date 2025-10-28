import { db } from "@/db";
import { account, categories, transcations } from "@/db/schema";
import { calculatePercentageChange, fillMisiingDays } from "@/lib/utils";
import { currentUser } from "@clerk/nextjs/server";
import { zValidator } from "@hono/zod-validator";
import { differenceInDays, parse, subDays } from "date-fns";
import { and, desc, eq, gte, lt, lte, sql, sum } from "drizzle-orm";
import { Hono } from "hono";
import * as z from "zod";

const app = new Hono().get(
  "/",
  zValidator(
    "query",
    z.object({
      from: z.string().optional(),
      to: z.string().optional(),
      accountId: z.string().optional(),
    })
  ),
  async (c) => {
    const user = await currentUser();
    if (!user?.id) return c.json({ error: "Unauthorized" }, 401);

    const { from, to, accountId } = c.req.valid("query");

    const defaultTo = new Date();
    const defaultFrom = subDays(defaultTo, 30);

    const startDate = from
      ? parse(from, "yyyy-MM-dd", new Date())
      : defaultFrom;
    const endDate = to ? parse(to, "yyyy-MM-dd", new Date()) : defaultTo;

    const periodLength = differenceInDays(endDate, startDate) + 1;
    const lastPeriodStart = subDays(startDate, periodLength);
    const lastPeriodEnd = subDays(endDate, periodLength);

    async function fetchFinancialData(userId: string, start: Date, end: Date) {
      const [data] = await db
        .select({
          income: sql`
            SUM(CASE WHEN ${transcations.amount} >= 0 THEN ${transcations.amount} ELSE 0 END)
          `.mapWith(Number),
          expenses: sql`
            SUM(CASE WHEN ${transcations.amount} < 0 THEN ${transcations.amount} ELSE 0 END)
          `.mapWith(Number),
          remaining: sum(transcations.amount).mapWith(Number),
        })
        .from(transcations)
        .innerJoin(account, eq(transcations.accountId, account.id))
        .where(
          and(
            accountId ? eq(transcations.accountId, accountId) : undefined,
            eq(account.userId, userId),
            gte(transcations.date, start),
            lte(transcations.date, end)
          )
        );

      return {
        income: data?.income ?? 0,
        expenses: data?.expenses ?? 0,
        remaining: data?.remaining ?? 0,
      };
    }

    const currentPeriod = await fetchFinancialData(user.id, startDate, endDate);
    const lastPeriod = await fetchFinancialData(
      user.id,
      lastPeriodStart,
      lastPeriodEnd
    );

    const incomeChange = calculatePercentageChange(
      currentPeriod.income,
      lastPeriod.income
    );
    const expenseChange = calculatePercentageChange(
      currentPeriod.expenses,
      lastPeriod.expenses
    );
    const remainChange = calculatePercentageChange(
      currentPeriod.remaining,
      lastPeriod.remaining
    );

    // Categories
    const categoriesData = await db
      .select({
        name: categories.name,
        value: sql`SUM(ABS(${transcations.amount}))`.mapWith(Number),
      })
      .from(transcations)
      .innerJoin(account, eq(transcations.accountId, account.id))
      .innerJoin(categories, eq(transcations.categoryId, categories.id))
      .where(
        and(
          accountId ? eq(transcations.accountId, accountId) : undefined,
          eq(account.userId, user.id),
          lt(transcations.amount, 0),
          gte(transcations.date, startDate),
          lte(transcations.date, endDate)
        )
      )
      .groupBy(categories.name)
      .orderBy(desc(sql`SUM(ABS(${transcations.amount}))`));

    const topCategories = categoriesData.slice(0, 3);
    const otherCategories = categoriesData.slice(3);
    const otherSum = otherCategories.reduce((sum, c) => sum + c.value, 0);

    const finalCategories = [...topCategories];
    if (otherSum > 0) finalCategories.push({ name: "Other", value: otherSum });

    // Active days
    const activeDays = await db
      .select({
        date: transcations.date,
        income:
          sql`SUM(CASE WHEN ${transcations.amount} >= 0 THEN ${transcations.amount} ELSE 0 END)`.mapWith(
            Number
          ),
        expense:
          sql`SUM(CASE WHEN ${transcations.amount} < 0 THEN ABS(${transcations.amount}) ELSE 0 END)`.mapWith(
            Number
          ),
      })
      .from(transcations)
      .innerJoin(account, eq(transcations.accountId, account.id))
      .where(
        and(
          accountId ? eq(transcations.accountId, accountId) : undefined,
          eq(account.userId, user.id),
          gte(transcations.date, startDate),
          lte(transcations.date, endDate)
        )
      )
      .groupBy(transcations.date)
      .orderBy(transcations.date);

    const days = fillMisiingDays(activeDays, startDate, endDate);

    return c.json({
      data: {
        remaningAmount: currentPeriod.remaining,
        remainChange,
        incomeAmount: currentPeriod.income,
        incomeChange,
        expenseAmout: currentPeriod.expenses,
        expenseChange,
        categoried: finalCategories,
        days,
      },
    });
  }
);

export default app;
