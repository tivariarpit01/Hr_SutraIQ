'use client';

import * as React from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { getEmployees } from '@/lib/data';

const departmentData = getEmployees().reduce((acc, employee) => {
    acc[employee.department] = (acc[employee.department] || 0) + 1;
    return acc;
}, {} as Record<string, number>);

const chartData = Object.entries(departmentData).map(([name, value]) => ({
    name,
    value,
    fill: `hsl(var(--chart-${Object.keys(departmentData).indexOf(name) + 1}))`
}));

const chartConfig = {
    value: {
        label: 'Employees',
    },
    Engineering: {
        label: 'Engineering',
        color: 'hsl(var(--chart-1))',
    },
    Design: {
        label: 'Design',
        color: 'hsl(var(--chart-2))',
    },
    Marketing: {
        label: 'Marketing',
        color: 'hsl(var(--chart-3))',
    },
    HR: {
        label: 'HR',
        color: 'hsl(var(--chart-4))',
    },
    Sales: {
        label: 'Sales',
        color: 'hsl(var(--chart-5))',
    }
};

export default function DepartmentHeadcountChart() {
  const id = React.useId()
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full aspect-square">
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
