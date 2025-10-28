// src/features/transactions/api/use-get-transactions.ts
import { client } from "@/lib/hono";
import { convertAmountToMili, convertMiliToAmount } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";

export const useGetSummary = (from?: string, to?: string, accountId?: string) => {
  return useQuery({
    queryKey: ["summary", { from, to, accountId }],
    queryFn: async () => {
      const res = await client.api.summary.$get({
        query: {
          from,
          to,
          accountId,
        },
      });
      if (!res.ok) throw new Error("Failed to get data");
      const { data } = await res.json();
      return {
        ...data,
        incomeAmount: convertMiliToAmount(data.incomeAmount),
        expenseAmout: convertMiliToAmount(data.expenseAmout),
        remaningAmount: convertMiliToAmount(data.remaningAmount),
        categoried: data.categoried.map((category) => ({
          ...category,
          value: convertAmountToMili(category.value),
        })),
        days: data.days.map((day) => ({
          ...day,
          income: convertAmountToMili(day.income),
          expense: convertAmountToMili(day.expense),
        })),
      };
    },
  });
};
