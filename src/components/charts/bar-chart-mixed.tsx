"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/src/components/ui/chart"

export const description = "A stacked bar chart with a legend"

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 150 },
  { month: "July", desktop: 268, mobile: 176 },
  { month: "August", desktop: 192, mobile: 148 },
  { month: "September", desktop: 241, mobile: 118 },
  { month: "October", desktop: 286, mobile: 164 },
  { month: "November", desktop: 198, mobile: 142 },
  { month: "December", desktop: 224, mobile: 171 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#6aa3e0",
  },
  mobile: {
    label: "Mobile",
    color: "#8fbbea",
  },
} satisfies ChartConfig

export function ChartBarStacked() {
  return (
    <Card className="h-full bg-white ring-0 dark:bg-transparent">
      <CardHeader>
        <CardTitle>Bar Chart - Stacked + Legend</CardTitle>
        <CardDescription>January - December 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto min-h-0 w-full flex-1 dark:[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-neutral-800 dark:[&_.recharts-rectangle.recharts-tooltip-cursor]:opacity-40"
        >
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid
              vertical={false}
              horizontalCoordinatesGenerator={({ offset }) => {
                const lineCount = 10
                const top = offset.top
                const bottom = offset.top + offset.height
                return Array.from({ length: lineCount }, (_, index) => {
                  return top + ((bottom - top) * index) / (lineCount - 1)
                })
              }}
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={8}
              axisLine={false}
              interval={0}
              tick={{ fontSize: 11 }}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="desktop"
              stackId="a"
              fill="var(--color-desktop)"
              radius={[0, 0, 4, 4]}
            />
            <Bar
              dataKey="mobile"
              stackId="a"
              fill="var(--color-mobile)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter> */}
    </Card>
  )
}
