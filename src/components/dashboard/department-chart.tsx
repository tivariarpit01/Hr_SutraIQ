'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartConfig } from '@/components/ui/chart';

// 1. Define the shape of the data the component will receive
interface ChartData {
  department: string;
  count: number;
}
interface DepartmentHeadcountChartProps {
  data: ChartData[];
}

// A dynamic chart config can be useful, but a static one works too
const chartConfig = {
  count: {
    label: 'Employees',
  },
} satisfies ChartConfig;

export default function DepartmentHeadcountChart({ data }: DepartmentHeadcountChartProps) {
  // 2. Process the data from props, not from a mock function
  const chartData = React.useMemo(() => {
    // Generate a color for each department dynamically
    return data.map((item, index) => ({
      name: item.department,
      value: item.count,
      fill: `hsl(var(--chart-${index + 1}))`,
    }));
  }, [data]);

  // Dynamically create chart config entries for the legend
  const dynamicChartConfig = React.useMemo(() => {
    const config: ChartConfig = {
      value: { label: 'Employees' },
    };
    chartData.forEach((item) => {
      config[item.name] = {
        label: item.name,
        color: item.fill,
      };
    });
    return config;
  }, [chartData]);

  return (
    <ChartContainer config={dynamicChartConfig} className="w-full h-[260px]">
        <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
            <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80} cx="50%">
              {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
        </PieChart>
    </ChartContainer>
  );
}