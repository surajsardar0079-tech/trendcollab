"use client"

import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Partnership } from "@/lib/types"

export function PartnershipChart({ partnerships }: { partnerships: Partnership[] }) {
  const chartData = partnerships
    .filter(p => p.status === 'active' || p.status === 'completed')
    .map(p => ({
      name: p.campaignName,
      reach: p.metrics.reach,
      engagement: p.metrics.engagement * 10000, // scaled for visualization
    }))

  const chartConfig = {
    reach: {
      label: "Reach",
      color: "hsl(var(--primary))",
    },
    engagement: {
      label: "Engagement (Scaled)",
      color: "hsl(var(--accent))",
    },
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.length > 15 ? `${value.slice(0, 15)}...` : value}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="reach" fill="var(--color-reach)" radius={4} />
        <Bar dataKey="engagement" fill="var(--color-engagement)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
