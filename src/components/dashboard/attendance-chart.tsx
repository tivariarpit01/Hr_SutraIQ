'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

// 1. Define the shape of the data the component will receive
interface ChartData {
  day: string;
  attendance: number;
}
interface AttendanceChartProps {
  data: ChartData[];
}

const chartConfig = {
  attendance: {
    label: 'Attendance %',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

// 2. The component now accepts 'data' as a prop
export default function AttendanceChart({ data }: AttendanceChartProps) {
  return (
    <ChartContainer config={chartConfig} className="w-full h-[260px]">
      <LineChart
        accessibilityLayer
        data={data} // 3. Use the 'data' from props instead of the old chartData constant
        margin={{ left: 12, right: 12 }}
      >
        <CartesianGrid vertical={false} />
        <YAxis domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line dataKey="attendance" type="monotone" stroke="var(--color-attendance)" strokeWidth={2} dot={true} />
      </LineChart>
    </ChartContainer>
  );
}