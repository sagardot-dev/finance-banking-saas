import React from "react";
import { format, parseISO } from "date-fns";
import {
  ResponsiveContainer,
  XAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
} from "recharts";
import { ToolTips } from "../ui/tool-tip";

type Props = {
  data: {
    date: string;
    income: number;
    expense: number;
  }[];
};

export const LineVariant = ({ data }: Props) => {
  return (
    <ResponsiveContainer
      width="100%"
      height={350}
      style={{ outline: "none", border: "none" }}
    >
      <LineChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => format(parseISO(value), "dd MMM")}
          style={{ fontSize: "12px" }}
          tickMargin={16}
        />
        <Tooltip content={<ToolTips />} />
        <Line dataKey="income" fill="#3b82f6"  />
        <Line dataKey="expense" fill="#ef4444"  />
      </LineChart>
    </ResponsiveContainer>
  );
};
