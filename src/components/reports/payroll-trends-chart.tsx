
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

const chartData = [
  { month: 'January', payroll: 186000 },
  { month: 'February', payroll: 305000 },
  { month: 'March', payroll: 237000 },
  { month: 'April', payroll: 273000 },
  { month: 'May', payroll: 209000 },
  { month: 'June', payroll: 214000 },
];

const chartConfig = {
  payroll: {
    label: 'Payroll',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function PayrollTrendsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <YAxis
          tickFormatter={(value) => `$${Number(value) / 1000}k`}
        />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="payroll" fill="var(--color-payroll)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
