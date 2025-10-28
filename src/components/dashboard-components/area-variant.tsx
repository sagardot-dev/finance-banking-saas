"use client";

import { format, parseISO } from "date-fns";
import React from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ToolTips } from "../ui/tool-tip";

type Props = {
  data: {
    date: string;
    income: number;
    expense: number;
  }[];
};

export const AreaVariant = ({ data }: Props) => {
  return (
    <ResponsiveContainer
      style={{ outline: "none", border: "none" }}
      width="100%"
      height={350}
    >
      <AreaChart data={data}>
        <defs>
          <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
            <stop offset="2%" stopColor="#3d82f6" stopOpacity={0.8} />
            <stop offset="98%" stopColor="#3d82f6" stopOpacity={0} />
          </linearGradient>

          <linearGradient id="expense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="2%" stopColor="#f43f5e" stopOpacity={0.8} />
            <stop offset="98%" stopColor="#f43f5e" stopOpacity={0} />
          </linearGradient>
        </defs>

        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => format(parseISO(value), "dd MMM")}
          style={{ fontSize: "12px" }}
          tickMargin={16}
        />

        <CartesianGrid strokeDasharray="3" />

        <Area
          type="monotone"
          dataKey="income"
          stroke="#3d82f6"
          fill="url(#income)"
        />
        <Tooltip content={<ToolTips/>} />
        <Area
          type="monotone"
          dataKey="expense"
          stroke="#f43f5e"
          fill="url(#expense)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};
