"use client";

import { useGetSummary } from "@/features/summary/api/use-get-summary";
import React from "react";
import { Chart } from "../ui/data-chart";

export const DataChat = () => {
  const { data, isLoading } = useGetSummary();
  return <div className=" grid grid-cols-1 md:grid-cols-6 gap-8">
    <div className=" col-span-6 gap-y-6">
    <Chart data={data?.days}/>
    </div>
  </div>;
};
