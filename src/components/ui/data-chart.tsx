"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { FileSearch } from "lucide-react";
import { AreaVariant } from "../dashboard-components/area-variant";
import { BarVariant } from "../dashboard-components/bar-variant";
import { LineVariant } from "../dashboard-components/line-variant";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  data?: {
    date: string;
    income: number;
    expense: number;
  }[];
};

export const Chart = ({ data = [] }: Props) => {
  const hasData = data.length > 0;

  return (
    <div className="flex flex-col w-full p-2 gap-y-6">
      <Card className="border-0 drop-shadow-sm">
        {/* One Tabs wrapper for both header + chart */}
        <Tabs defaultValue="area" className="w-full">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <CardTitle className="text-xl font-semibold">
                Transaction
              </CardTitle>
              <TabsList className="grid w-full md:w-[400px] grid-cols-3">
                <TabsTrigger value="area">Area</TabsTrigger>
                <TabsTrigger value="bar">Bar</TabsTrigger>
                <TabsTrigger value="line">Line</TabsTrigger>
              </TabsList>
            </div>
          </CardHeader>

          <CardContent className="p-4">
            {!hasData ? (
              <EmptyState />
            ) : (
              <>
                <TabsContent value="area">
                  <AreaVariant data={data} />
                </TabsContent>
                <TabsContent value="bar">
                  <BarVariant data={data} />
                </TabsContent>
                <TabsContent value="line">
                  <LineVariant data={data} />
                </TabsContent>
              </>
            )}
          </CardContent>
        </Tabs>
      </Card>
    </div>
  );
};

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-[350px] w-full gap-y-4">
    <FileSearch className="size-6 text-muted-foreground" />
    <p className="text-muted-foreground text-sm">
      No data available for this period
    </p>
  </div>
);
