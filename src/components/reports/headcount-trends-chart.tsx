
'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

const chartData = [
    { month: 'January', joined: 2, exited: 1 },
    { month: 'February', joined: 1, exited: 0 },
    { month: 'March', joined: 3, exited: 1 },
    { month: 'April', joined: 1, exited: 2 },
    { month: 'May', joined: 4, exited: 0 },
    { month: 'June', joined: 2, exited: 1 },
];

const chartConfig = {
  joined: {
    label: 'Joined',
    color: 'hsl(var(--chart-2))',
  },
  exited: {
    label: 'Exited',
    color: 'hsl(var(--chart-5))',
  },
} satisfies ChartConfig;

export default function HeadcountTrendsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
         <YAxis />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line dataKey="joined" type="monotone" stroke="var(--color-joined)" strokeWidth={2} dot={true} />
        <Line dataKey="exited" type="monotone" stroke="var(--color-exited)" strokeWidth={2} dot={true} />
      </LineChart>
    </ChartContainer>
  );
}
