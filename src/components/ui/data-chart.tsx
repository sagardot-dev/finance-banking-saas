"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { FileSearch } from "lucide-react";
import { AreaVariant } from "../dashboard-components/area-variant";

type Props = {
  data?: {
    date: string;
    income: number;
    expense: number;
  }[];
};

export const Chart = ({ data = [] }: Props) => {
  return (
    <Card className=" border-0 drop-shadow-sm">
      <CardHeader className=" flex space-y-3 lg:space-y-0 lg:flex-row lg:items-center justify-between ">
        <CardTitle className=" text-xl line-clamp-1">Transaction</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className=" flex flex-col gap-y-4 items-center justify-center h-[350px] w-full ">
            <FileSearch className=" size-6 text-muted-foreground" />
            <p className=" text-muted-foreground text-sm">
              No data for this periods
            </p>
          </div>
        ) : (
          <AreaVariant data={data} />
        )}
      </CardContent>
    </Card>
  );
};
