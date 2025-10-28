"use client";

import { cn, formatCurrency, formatPercentage } from "@/lib/utils";
import React from "react";
import { IconType } from "react-icons";
import { VariantProps, cva } from "class-variance-authority";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { CountUp } from "../ui/count-up";

const boxVarient = cva(" shrink-0 rounded-md p-3", {
  variants: {
    variant: {
      default: "bg-blue-500/20",
      success: "bg-emerald-500/20",
      danger: "bg-red-500/20",
      warning: "bg-yelow-500/20",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const iconVarient = cva("size-6", {
  variants: {
    variant: {
      default: "fill-blue-500",
      success: "fill-emerald-500",
      danger: "fill-red-500",
      warning: "fill-yelow-500",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

type BoxVarient = VariantProps<typeof boxVarient>;
type iconVarient = VariantProps<typeof iconVarient>;

interface DataCardProps extends BoxVarient, iconVarient {
  title: string;
  value?: number;
  percentageChange?: number;
  icon: IconType;
  dateRange: string;
}

export const DataCard = ({
  title,
  icon: Icon,
  value = 0,
  dateRange,
  percentageChange = 0,
  variant,
}: DataCardProps) => {
  return (
    <Card className=" border-none drop-shadow-lg/5">
      <CardHeader className=" flex gap-x-4 flex-row items-center justify-between">
        <div className=" space-y-2">
          <CardTitle className=" text-2xl line-clamp-1 font-semibold ">
            {title}
          </CardTitle>
          <CardDescription className="  line-clamp-1">
            {dateRange}
          </CardDescription>
        </div>
        <div className={cn(boxVarient({ variant }))}>
          <Icon className={cn(iconVarient({ variant }))} />
        </div>
      </CardHeader>
      <CardContent>
        <h1 className=" font-bold text-2xl mb-1 line-clamp-1 break-all ">
          <CountUp
            preserveValue
            start={0}
            end={value}
            decimals={2}
            decimalPlaces={2}
            formattingFn={formatCurrency}
          />
        </h1>
        <p
          className={cn(
            "text-muted text-sm line-clamp-1",
            percentageChange > 0 && "text-emerald-400",
            percentageChange < 0 && "text-rose-500"
          )}
        >
          {formatPercentage(percentageChange, {addPrefix : true})} from last period
        </p>
      </CardContent>
    </Card>
  );
};
