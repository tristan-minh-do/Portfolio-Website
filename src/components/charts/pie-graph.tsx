"use client"

import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { animate } from "motion/react"
import { Popover } from "radix-ui"
import { Label, Pie, PieChart, Sector } from "recharts"
import { cn } from "@/src/lib/utils"
import type { PieSectorShapeProps } from "recharts/types/polar/Pie"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/primitives/card"
import {
  ChartContainer,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/src/components/ui/primitives/chart"
export const description = "An interactive pie chart"

const desktopData = [
  { month: "january", desktop: 186, fill: "var(--color-january)" },
  { month: "february", desktop: 305, fill: "var(--color-february)" },
  { month: "march", desktop: 237, fill: "var(--color-march)" },
  { month: "april", desktop: 173, fill: "var(--color-april)" },
  { month: "may", desktop: 209, fill: "var(--color-may)" },
]

const monthColors = {
  january: "#d6e9f8",
  february: "#b7d4f2",
  march: "#8fbbea",
  april: "#6aa3e0",
  may: "#4d8fd4",
} as const

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
  },
  mobile: {
    label: "Mobile",
  },
  january: {
    label: "January",
    color: monthColors.january,
  },
  february: {
    label: "February",
    color: monthColors.february,
  },
  march: {
    label: "March",
    color: monthColors.march,
  },
  april: {
    label: "April",
    color: monthColors.april,
  },
  may: {
    label: "May",
    color: monthColors.may,
  },
} satisfies ChartConfig

const FOCUS_EASE = [0.22, 1, 0.36, 1] as const
const FOCUS_DURATION = 0.65
const FOCUS_POP = 10

type FocusFrame = {
  extras: number[]
  count: number
}
const FOCUS_RING_GAP = 2
const FOCUS_RING_THICKNESS = 13

function FocusedSector({
  extra,
  outerRadius = 0,
  ...props
}: PieSectorShapeProps & { extra: number }) {
  const grown = outerRadius + extra
  const scale = extra / FOCUS_POP
  const ringInner = grown + FOCUS_RING_GAP * scale
  const ringOuter = ringInner + FOCUS_RING_THICKNESS * scale

  return (
    <g>
      <Sector {...props} outerRadius={grown} />
      {scale > 0.02 ? (
        <Sector {...props} innerRadius={ringInner} outerRadius={ringOuter} />
      ) : null}
    </g>
  )
}

function monthOption(key: string) {
  const config = chartConfig[key as keyof typeof chartConfig]
  if (!config || !("color" in config)) return null
  return config
}

function MonthMenu({
  months,
  value,
  onValueChange,
}: {
  months: string[]
  value: string
  onValueChange: (month: string) => void
}) {
  const selected = monthOption(value)

  return (
    <Popover.Root modal={false}>
      <Popover.Trigger
        className="ml-auto flex h-8 w-[9.5rem] items-center justify-between gap-1.5 rounded-full border border-(--line) bg-(--card) pr-2.5 pl-3 font-sans text-[13px] font-medium tracking-[-0.01em] text-(--ink) shadow-none outline-none"
        aria-label="Select a value"
      >
        <span className="flex min-w-0 items-center gap-1.5">
          {selected ? (
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: selected.color }}
            />
          ) : null}
          <span className="truncate">{selected?.label ?? "Select month"}</span>
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={6}
          onOpenAutoFocus={(event) => event.preventDefault()}
          className="z-[80] w-[9.5rem] rounded-2xl bg-white p-1 font-sans text-[13px] font-medium tracking-[-0.01em] text-[#111111] shadow-lg ring-1 ring-black/10 outline-none dark:bg-[#1a1a1a] dark:text-[#ededed] dark:ring-white/10"
        >
          {months.map((key) => {
            const option = monthOption(key)
            if (!option) return null

            const active = key === value

            return (
              <Popover.Close asChild key={key}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center gap-2 rounded-full px-2.5 py-1.5 text-left outline-none hover:bg-[#f4f4f4] focus-visible:bg-[#f4f4f4] dark:hover:bg-white/10 dark:focus-visible:bg-white/10",
                    active && "bg-[#f4f4f4] dark:bg-white/10"
                  )}
                  onClick={() => onValueChange(key)}
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: option.color }}
                  />
                  <span className="flex-1">{option.label}</span>
                  {active ? (
                    <CheckIcon className="size-3.5 shrink-0" />
                  ) : (
                    <span className="size-3.5 shrink-0" />
                  )}
                </button>
              </Popover.Close>
            )
          })}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

export function ChartPieInteractive() {
  const id = "pie-interactive"
  const [activeMonth, setActiveMonth] = React.useState(desktopData[0].month)

  const activeIndex = React.useMemo(
    () => desktopData.findIndex((item) => item.month === activeMonth),
    [activeMonth]
  )
  const months = React.useMemo(() => desktopData.map((item) => item.month), [])
  const focusRef = React.useRef<FocusFrame>({
    extras: desktopData.map((_, index) => (index === activeIndex ? FOCUS_POP : 0)),
    count: desktopData[activeIndex]?.desktop ?? 0,
  })
  const [focus, setFocus] = React.useState<FocusFrame>(focusRef.current)
  const focusReady = React.useRef(false)

  React.useEffect(() => {
    const toExtras = desktopData.map((_, index) =>
      index === activeIndex ? FOCUS_POP : 0
    )
    const toCount = desktopData[activeIndex]?.desktop ?? 0

    if (!focusReady.current) {
      focusReady.current = true
      return
    }

    const fromExtras = focusRef.current.extras
    const fromCount = focusRef.current.count
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (reduceMotion) {
      const next = { extras: toExtras, count: toCount }
      focusRef.current = next
      setFocus(next)
      return
    }

    const controls = animate(0, 1, {
      duration: FOCUS_DURATION,
      ease: FOCUS_EASE,
      onUpdate: (progress) => {
        const next = {
          extras: fromExtras.map(
            (start, index) => start + (toExtras[index] - start) * progress
          ),
          count: fromCount + (toCount - fromCount) * progress,
        }
        focusRef.current = next
        setFocus(next)
      },
    })

    return () => controls.stop()
  }, [activeIndex])

  const renderPieShape = React.useCallback(
    (props: PieSectorShapeProps) => (
      <FocusedSector {...props} extra={focus.extras[props.index] ?? 0} />
    ),
    [focus]
  )

  return (
    <Card
      data-chart={id}
      style={{ background: "transparent" }}
      className="flex flex-col bg-transparent shadow-none ring-0"
    >
      <ChartStyle id={id} config={chartConfig} />
      <CardHeader className="flex-row items-start space-y-0 pb-0">
        <div className="flex py-0 my-0 justify-between">
          <div>
            <CardTitle className="font-semibold">Radar Chart - Dots</CardTitle>
            <CardDescription>
              Showing total visitors for
            </CardDescription>
          </div>
          <MonthMenu
            months={months}
            value={activeMonth}
            onValueChange={setActiveMonth}
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 justify-center -mt-5">
        <ChartContainer
          id={id}
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[300px] [&_.recharts-pie-sector]:cursor-pointer"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={desktopData}
              dataKey="desktop"
              nameKey="month"
              innerRadius={60}
              strokeWidth={5}
              shape={renderPieShape}
              onClick={(_, index) => {
                const month = desktopData[index]?.month
                if (month) setActiveMonth(month)
              }}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {Math.round(focus.count).toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Visitors
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
