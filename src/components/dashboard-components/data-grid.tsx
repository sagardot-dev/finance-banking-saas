"use client";

import { useGetSummary } from "@/features/summary/api/use-get-summary";
import { formateDateRange } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import React from "react";
import { FaPiggyBank } from "react-icons/fa";
import { FaArrowTrendDown, FaArrowTrendUp } from "react-icons/fa6";
import { DataCard } from "./data-card";

export const DataGrid = () => {
  const params = useSearchParams();
  const to = params.get("to") || undefined;
  const from = params.get("from") || undefined;

  const { data } = useGetSummary();

  const dateRangeLable = formateDateRange({ from, to });

  return (
    <div className=" z-10 grid grid-cols-1 md:grid-cols-3 gap-7 pb-3 mb-7">
      <DataCard
        title="Remaing"
        value={data?.remaningAmount}
        percentageChange={data?.remainChange}
        icon={FaPiggyBank}
        variant="default"
        dateRange={dateRangeLable}
      />
      <DataCard
        title="Incomes"
        value={data?.incomeAmount}
        percentageChange={data?.incomeChange}
        icon={FaArrowTrendUp}
        variant="success"
        dateRange={dateRangeLable}
      />
      <DataCard
        title="Expenses"
        value={data?.expenseAmout}
        percentageChange={data?.expenseChange}
        icon={FaArrowTrendDown}
        variant="danger"
        dateRange={dateRangeLable}
      />
    </div>
  );
};
