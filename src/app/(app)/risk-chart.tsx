"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "January", risk: 3.2 },
  { month: "February", risk: 3.5 },
  { month: "March", risk: 4.1 },
  { month: "April", risk: 3.8 },
  { month: "May", risk: 4.5 },
  { month: "June", risk: 4.2 },
];

const chartConfig = {
  risk: {
    label: "Risk Score",
    color: "hsl(var(--accent))",
  },
};

export function RiskChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          domain={[0, 5]}
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="risk" fill="var(--color-risk)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
