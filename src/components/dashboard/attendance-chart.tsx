'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';

const chartData = [
  { day: 'Monday', attendance: 98 },
  { day: 'Tuesday', attendance: 95 },
  { day: 'Wednesday', attendance: 97 },
  { day: 'Thursday', attendance: 92 },
  { day: 'Friday', attendance: 88 },
  { day: 'Saturday', attendance: 30 },
  { day: 'Sunday', attendance: 10 },
];

const chartConfig = {
  attendance: {
    label: 'Attendance %',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function AttendanceChart() {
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
