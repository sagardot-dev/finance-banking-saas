import { db } from "@/db";
import { account, transcations } from "@/db/schema";
import { currentUser } from "@clerk/nextjs/server";
import { zValidator } from "@hono/zod-validator";
import { differenceInDays, parse, subDays } from "date-fns";
import { and, eq, gte, lte, sql, sum } from "drizzle-orm";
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
    const { from, to, accountId } = c.req.valid("query");
    if (!user?.id) {
      return c.json({ error: "Unthorized" }, 401);
    }
    const defaultTo = new Date();
    const defaultFrom = subDays(defaultTo, 30);

    const startDate = from
      ? parse(from, "yyyy-MM-dd", new Date())
      : defaultFrom;
    const endDate = to ? parse(to, "yyyy-MM-dd", new Date()) : defaultTo;
    const periodLength = differenceInDays(endDate, startDate) + 1;
    const lastPeriodStart = subDays(startDate, periodLength);
    const lastPeriodEnd = subDays(endDate, periodLength);

    async function fetchFinancialData(
      userId: string,
      startDate: Date,
      endDate: Date
    ) {
      return await db
        .select({
          income:
            sql`SUM(CASE WHEN ${transcations.amount} >= 0 THEN ${transcations.amount} ELSE 0 END)`.mapWith(
              Number
            ),
          expenses:
            sql`SUM(CASE WHEN ${transcations.amount} < 0 THEN ${transcations.amount} ELSE 0 END)`.mapWith(
              Number
            ),
          remaining: sum(transcations.amount).mapWith(Number),
        })
        .from(transcations)
        .innerJoin(account, eq(transcations.accountId, account.id))
        .where(
          and(
            accountId ? eq(transcations.accountId, accountId) : undefined,
            eq(account.userId, userId),
            gte(transcations.date, startDate),
            lte(transcations.date, endDate)
          )
        );
    }

    const [currentPeriod] = await fetchFinancialData(
      user.id,
      startDate,
      endDate
    );
    const [lastPeriod] = await fetchFinancialData(user.id, startDate, endDate);

    return c.json({
      currentPeriod,
      lastPeriod,
    });
  }
);

export default app;
