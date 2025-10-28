"use client";

import { useGetSummary } from "@/features/summary/api/use-get-summary";
import React from "react";
import { Chart } from "../ui/data-chart";

export const DataChat = () => {
  const { data, isLoading } = useGetSummary();
  return <div className=" grid grid-cols-1 ms:grid-cols-6 gap-8">
    <div className=" col-span-1 lg:col-span-3 xl:col-span-4">
    <Chart data={data?.days}/>
    </div>
  </div>;
};
