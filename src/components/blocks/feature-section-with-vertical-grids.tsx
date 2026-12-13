"use client";
import { useId, useMemo, useRef, useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { Zap, BarChart3, Puzzle } from "lucide-react";
import { createMap } from "svg-dotted-map";
import { motion, useInView, AnimatePresence } from "motion/react";

export default function FeatureSectionWithVerticalGrids() {
  return (
    <section className="@container mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-20 lg:py-32">
      <Heading>Autonomous AI workflow features</Heading>
      <Subheading className="mt-2">
        From prototype to production, autonomously
      </Subheading>
      <div className="mx-auto mt-8 grid grid-cols-1 gap-4 md:mt-12 @min-[1024px]:grid-cols-3 @min-[1024px]:grid-rows-2">
        <Card className="min-w-0 @min-[1024px]:row-span-2">
          <CardContent className="flex h-full flex-col">
            <CardHeader>
              <CardTitle>Easy auth setup</CardTitle>
              <CardDescription>
                Get started in minutes with our simple authentication flow.
              </CardDescription>
            </CardHeader>
            <CardSkeleton className="mt-auto flex flex-1 items-center justify-center overflow-hidden pt-4">
              <LoginSkeleton />
            </CardSkeleton>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex h-full flex-col">
            <CardHeader>
              <CardTitle>You&apos;re secure, everywhere</CardTitle>
              <CardDescription>
                Enterprise-grade security that follows your users across the
                globe. Built-in encryption, compliance, and monitoring.
              </CardDescription>
            </CardHeader>
            <CardSkeleton className="mt-auto flex flex-1 items-center justify-center pt-4">
              <WorldMapSkeleton />
            </CardSkeleton>
          </CardContent>
        </Card>

        <Card className="min-w-0 @min-[1024px]:row-span-2">
          <CardContent className="flex h-full flex-col">
            <CardHeader>
              <CardTitle>Real-time collaboration</CardTitle>
              <CardDescription>
                Connect with your team instantly. AI-powered insights help you
                work smarter together.
              </CardDescription>
            </CardHeader>
            <CardSkeleton className="mt-auto flex flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-2 pt-2 pb-6 @min-[520px]:flex-row @min-[520px]:items-center @min-[520px]:gap-4 @min-[520px]:px-4 @min-[1024px]:flex-col @min-[1024px]:justify-between @min-[1024px]:gap-2 @min-[1024px]:px-0 @min-[1024px]:pt-4 @min-[1024px]:pb-0">
              <div className="flex w-full min-w-0 flex-1 flex-col items-center">
                <ChatConversation className="min-h-0 w-full shrink p-2" />
                <VerticalPulseLines className="h-16 w-full shrink-0 @min-[1024px]:h-24" />
              </div>
              <div className="shrink-0 origin-center @min-[1024px]:scale-75">
                <FlippingImagesWithBar />
              </div>
            </CardSkeleton>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex h-full flex-col">
            <CardHeader>
              <CardTitle>SDK available for everything</CardTitle>
              <CardDescription>
                Native SDKs for every platform. React, Vue, iOS, Android, and
                more.
              </CardDescription>
            </CardHeader>
            <CardSkeleton className="mt-auto flex min-h-52 flex-1 items-center justify-center overflow-hidden py-6 @min-[700px]:min-h-64 @min-[1024px]:min-h-0 @min-[1024px]:mask-r-from-50% @min-[1024px]:py-0 @min-[1024px]:pt-4">
              <KeyboardSkeleton />
            </CardSkeleton>
          </CardContent>
        </Card>
      </div>

      <div className="mx-auto mt-4 grid grid-cols-1 gap-4 md:mt-12 @min-[1024px]:grid-cols-3">
        <FeatureCard
          icon={<Zap className="group-hover:text-brand-primary size-5" />}
          title="Lightning-fast deployments"
          description="Push to production in seconds. Our CI/CD pipeline handles builds, tests, and rollbacks automatically."
        />
        <FeatureCard
          icon={<BarChart3 className="group-hover:text-brand-primary size-5" />}
          title="Built-in analytics"
          description="Track user behavior, monitor performance, and gain actionable insights without third-party tools."
        />
        <FeatureCard
          icon={<Puzzle className="group-hover:text-brand-primary size-5" />}
          title="Seamless integrations"
          description="Connect with your existing stack. Slack, GitHub, Jira, and 100+ integrations out of the box."
        />
      </div>
    </section>
  );
}

function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 shadow-black/10 ring-black/10 dark:bg-neutral-900 dark:shadow-white/5 dark:ring-white/10",
        className,
      )}
    >
      {children}
    </div>
  );
}

function CardContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("", className)}>{children}</div>;
}

function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2 p-6", className)}>{children}</div>
  );
}

function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={cn(
        "text-sm font-semibold text-neutral-900 dark:text-white",
        className,
      )}
    >
      {children}
    </h3>
  );
}

function CardDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-sm text-balance text-neutral-600 dark:text-neutral-400",
        className,
      )}
    >
      {children}
    </p>
  );
}

function CardSkeleton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn(className)}>{children}</div>;
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group min-w-0 rounded-2xl p-6">
      {icon}
      <h3 className="mt-4 text-sm font-semibold text-neutral-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm text-balance text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
    </div>
  );
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  children: React.ReactNode;
}

export function Heading({
  as: Tag = "h1",
  children,
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-2xl tracking-tight text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type SubheadingTag = "p" | "span" | "div";

interface SubheadingProps extends React.HTMLAttributes<HTMLElement> {
  tag?: SubheadingTag;
  children: React.ReactNode;
}

export function Subheading({
  tag: Tag = "p",
  children,
  className,
  ...props
}: SubheadingProps) {
  return (
    <Tag
      className={cn(
        "text-sm text-neutral-600 md:text-base lg:text-lg dark:text-neutral-400",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function LoginSkeleton({ className }: { className?: string }) {
  return (
    <div className="h-full w-full p-4 @min-[1024px]:mask-b-from-50% md:p-8">
      <div className={cn("relative mx-auto w-full max-w-md @min-[1024px]:max-w-none", className)}>
        <GridLineHorizontal className="top-0" offset="40px" />
        <GridLineHorizontal className="top-auto bottom-0" offset="40px" />
        <GridLineVertical className="left-0" offset="40px" />
        <GridLineVertical className="right-0 left-auto" offset="40px" />

        <div className="w-full px-6 py-6">
          <div className="flex flex-col items-center gap-4">
            <LoginLogo />

            <div className="flex w-full flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="skeleton-email"
                  className="text-[8px] font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Email
                </label>
                <input
                  id="skeleton-email"
                  name="skeleton-demo-email"
                  type="text"
                  autoComplete="one-time-code"
                  data-form-type="other"
                  placeholder="you@example.com"
                  className="w-full rounded-md bg-white px-2 py-1.5 text-[8px] text-neutral-700 shadow-sm ring-1 shadow-black/10 ring-black/10 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-400 dark:bg-neutral-900 dark:text-neutral-200 dark:shadow-white/5 dark:ring-white/10 dark:placeholder:text-neutral-500 dark:focus:ring-neutral-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="skeleton-password"
                  className="text-[8px] font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Password
                </label>
                <input
                  id="skeleton-password"
                  name="skeleton-demo-password"
                  type="password"
                  autoComplete="new-password"
                  data-form-type="other"
                  placeholder="••••••••"
                  className="w-full rounded-md bg-white px-2 py-1.5 text-[8px] text-neutral-700 shadow-sm ring-1 shadow-black/10 ring-black/10 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-neutral-400 dark:bg-neutral-900 dark:text-neutral-200 dark:shadow-white/5 dark:ring-white/10 dark:placeholder:text-neutral-500 dark:focus:ring-neutral-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-1">
                  <input
                    type="checkbox"
                    className="size-2.5 cursor-pointer rounded-sm accent-neutral-700"
                  />
                  <span className="text-[7px] text-neutral-600 dark:text-neutral-400">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="text-[7px] text-neutral-500 transition-colors hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="button"
                className="w-full rounded-md bg-linear-to-b from-neutral-700 to-neutral-950 px-3 py-2 text-center text-[8px] font-semibold text-white transition-all hover:from-neutral-600 hover:to-neutral-900 active:scale-[0.98] dark:from-neutral-600 dark:to-neutral-900 dark:hover:from-neutral-500 dark:hover:to-neutral-800"
                style={{
                  boxShadow:
                    "0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
              >
                Sign in
              </button>

              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-700" />
                <span className="text-[7px] text-neutral-400 dark:text-neutral-500">
                  or continue with
                </span>
                <div className="h-px flex-1 bg-neutral-200 dark:bg-neutral-700" />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-1 rounded-md bg-white py-1.5 shadow-sm ring-1 shadow-black/5 ring-black/10 transition-all hover:bg-neutral-50 active:scale-[0.98] dark:bg-neutral-800 dark:ring-white/10 dark:hover:bg-neutral-700"
                >
                  <svg className="size-2.5" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      className="fill-[#4285F4]"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      className="fill-[#34A853]"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      className="fill-[#FBBC05]"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      className="fill-[#EA4335]"
                    />
                  </svg>
                  <span className="text-[7px] font-medium text-neutral-700 dark:text-neutral-300">
                    Google
                  </span>
                </button>
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-1 rounded-md bg-white py-1.5 shadow-sm ring-1 shadow-black/5 ring-black/10 transition-all hover:bg-neutral-50 active:scale-[0.98] dark:bg-neutral-800 dark:ring-white/10 dark:hover:bg-neutral-700"
                >
                  <svg
                    className="size-2.5 text-neutral-900 dark:text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  <span className="text-[7px] font-medium text-neutral-700 dark:text-neutral-300">
                    GitHub
                  </span>
                </button>
              </div>

              <p className="text-center text-[7px] text-neutral-500 dark:text-neutral-400">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  className="font-medium text-neutral-700 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  Sign up
                </button>
              </p>
            </div>

            <TestimonialCard />
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialCard() {
  return (
    <div className="mt-2 w-full rounded-xl bg-white p-4 shadow-lg ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10">
      <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
        &ldquo;Setting up auth took us 10 minutes instead of 2 weeks. The SDK
        just works out of the box with zero configuration. Our team shipped the
        entire login flow before lunch. Best developer experience we&apos;ve
        had.&rdquo;
      </p>
      <div className="mt-3 flex items-center gap-2">
        <img
          src="https://assets.aceternity.com/avatars/1.webp"
          alt="Sarah Chen"
          className="size-5 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-[10px] font-medium text-neutral-800 dark:text-neutral-200">
            Sarah Chen
          </span>
          <span className="text-[8px] text-neutral-500 dark:text-neutral-400">
            CTO at TechFlow
          </span>
        </div>
      </div>
    </div>
  );
}

function LoginLogo() {
  return (
    <a href="#" className="flex items-center gap-1.5">
      <div className="relative flex size-5 items-center justify-center rounded-md">
        <img
          src="https://assets.aceternity.com/logo.png"
          height={20}
          width={20}
          alt="Logo"
        />
      </div>
      <span className="text-xs font-semibold text-neutral-900 dark:text-white">
        Nexus
      </span>
    </a>
  );
}

function GridLineHorizontal({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) {
  return (
    <div
      style={
        {
          "--background": "#ffffff",
          "--height": "1px",
          "--width": "5px",
          "--fade-stop": "90%",
          "--offset": offset || "200px",
          maskComposite: "exclude",
        } as React.CSSProperties
      }
      className={cn(
        "[--color-dark:var(--color-neutral-800)] [--color:var(--color-neutral-400)]",
        "absolute left-[calc(var(--offset)/2*-1)] h-(--height) w-[calc(100%+var(--offset))]",
        "bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "bg-size-[var(--width)_var(--height)]",
        "[mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),linear-gradient(black,black)]",
        "mask-exclude",
        "z-30",
        "dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]",
        className,
      )}
    />
  );
}

function GridLineVertical({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) {
  return (
    <div
      style={
        {
          "--background": "#ffffff",
          "--height": "5px",
          "--width": "1px",
          "--fade-stop": "90%",
          "--offset": offset || "150px",
          maskComposite: "exclude",
        } as React.CSSProperties
      }
      className={cn(
        "[--color-dark:var(--color-neutral-800)] [--color:var(--color-neutral-400)]",
        "absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-(--width)",
        "bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]",
        "bg-size-[var(--width)_var(--height)]",
        "[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),linear-gradient(black,black)]",
        "mask-exclude",
        "z-30",
        "dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]",
        className,
      )}
    />
  );
}

interface Pin {
  id: string;
  image: string;
  name?: string;
  location: {
    lat: number;
    lng: number;
  };
}

const DEFAULT_PINS: Pin[] = [
  {
    id: "1",
    image: "https://assets.aceternity.com/avatars/manu.webp",
    name: "Alex",
    location: { lat: 40.7128, lng: -99.006 },
  },
  {
    id: "2",
    image: "https://assets.aceternity.com/avatars/4.webp",
    name: "Sarah",
    location: { lat: 51.5074, lng: -0.1278 },
  },
  {
    id: "3",
    image: "https://assets.aceternity.com/avatars/1.webp",
    name: "James",
    location: { lat: 35.6762, lng: 80.6503 },
  },
];

function latLngToPosition(
  lat: number,
  lng: number,
  width: number,
  height: number,
): { x: number; y: number } {
  const x = ((lng + 180) / 360) * width;
  const latRad = (lat * Math.PI) / 180;
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2));
  const y = height / 2 - (mercN * width) / (2 * Math.PI);

  return { x, y };
}

export function WorldMapSkeleton({
  pins = DEFAULT_PINS,
  className,
  dotRadius = 0.22,
  width = 120,
  height = 60,
  mapSamples = 6000,
}: {
  pins?: Pin[];
  className?: string;
  dotRadius?: number;
  width?: number;
  height?: number;
  mapSamples?: number;
}) {
  const [pinsReady, setPinsReady] = useState(false);
  useEffect(() => {
    setPinsReady(true);
  }, []);

  const { points, xStep, yToRowIndex } = useMemo(() => {
    const { points } = createMap({
      width,
      height,
      mapSamples,
    });

    const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x);
    const rowMap = new Map<number, number>();
    let step = 0;
    let prevY = Number.NaN;
    let prevXInRow = Number.NaN;

    for (const p of sorted) {
      if (p.y !== prevY) {
        prevY = p.y;
        prevXInRow = Number.NaN;
        if (!rowMap.has(p.y)) rowMap.set(p.y, rowMap.size);
      }
      if (!Number.isNaN(prevXInRow)) {
        const delta = p.x - prevXInRow;
        if (delta > 0) step = step === 0 ? delta : Math.min(step, delta);
      }
      prevXInRow = p.x;
    }

    return { points, xStep: step || 1, yToRowIndex: rowMap };
  }, [width, height, mapSamples]);

  const pinPositions = useMemo(() => {
    return pins.map((pin) => {
      const pos = latLngToPosition(
        pin.location.lat,
        pin.location.lng,
        width,
        height,
      );
      return { ...pin, x: pos.x, y: pos.y };
    });
  }, [pins, width, height]);

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[2/1] w-full max-w-2xl mask-t-from-90% mask-radial-from-50%",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="absolute inset-0 h-full w-full text-neutral-300 dark:text-neutral-600"
      >
        {points.map((point, index) => {
          const rowIndex = yToRowIndex.get(point.y) ?? 0;
          const offsetX = rowIndex % 2 === 1 ? xStep / 2 : 0;
          return (
            <circle
              cx={point.x + offsetX}
              cy={point.y}
              r={dotRadius}
              fill="currentColor"
              key={`${point.x}-${point.y}-${index}`}
            />
          );
        })}
      </svg>

      {pinsReady &&
        pinPositions.map((pin, index) => (
          <MapPin
            key={pin.id}
            x={(pin.x / width) * 100}
            y={(pin.y / height) * 100}
            image={pin.image}
            name={pin.name}
            delay={index * 0.1}
          />
        ))}
    </div>
  );
}

function MapPin({
  x,
  y,
  image,
  name,
  delay = 0,
}: {
  x: number;
  y: number;
  image: string;
  name?: string;
  delay?: number;
}) {
  const pinId = useId();

  return (
    <motion.div
      className="absolute z-10"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -100%)",
      }}
      initial={{ opacity: 0, y: 10, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: 0.3 + delay,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <motion.div
        className="relative cursor-pointer"
        whileHover={{ scale: 1.1, y: -2 }}
        transition={{ duration: 0.2 }}
      >
        <svg
          width="40"
          height="50"
          viewBox="0 0 40 50"
          fill="none"
          className="size-12 shadow-black/10 drop-shadow-sm dark:shadow-white/10"
        >
          <defs>
            <clipPath id={`avatar-clip-${pinId}`}>
              <circle cx="20" cy="18" r="14" />
            </clipPath>
          </defs>
          <path
            d="M20 49C20 49 38 30 38 18C38 8.059 29.941 0 20 0C10.059 0 2 8.059 2 18C2 30 20 49 20 49Z"
            className="fill-white stroke-black/10 dark:fill-neutral-800 dark:stroke-white/20"
            strokeWidth="1"
          />
          <circle
            cx="20"
            cy="18"
            r="15"
            className="fill-white dark:fill-neutral-800"
          />
          <image
            href={image}
            x="6"
            y="4"
            width="28"
            height="28"
            clipPath={`url(#avatar-clip-${pinId})`}
            preserveAspectRatio="xMidYMid slice"
          />
        </svg>

        {name && (
          <motion.div
            className="pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg dark:bg-white dark:text-neutral-900"
            initial={false}
            whileHover={{ opacity: 1 }}
          >
            {name}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

export function ChatConversation({ className }: { className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const messages = [
    {
      id: 1,
      name: "AI Agent",
      avatar: "https://assets.aceternity.com/avatars/1.webp",
      text: "Workflow completed. 847 tasks processed.",
      isUser: false,
    },
    {
      id: 2,
      name: "You",
      avatar: "https://assets.aceternity.com/avatars/manu.webp",
      text: "Deploy to production",
      isUser: true,
    },
    {
      id: 3,
      name: "AI Agent",
      avatar: "https://assets.aceternity.com/avatars/8.webp",
      text: "Deployed. All systems operational.",
      isUser: false,
    },
  ];

  return (
    <div
      className={cn("flex min-h-60 items-center justify-center p-4", className)}
    >
      <div ref={ref} className="flex flex-col justify-center gap-3">
        {messages.map((message, index) => {
          const baseDelay = index * 0.3;
          return (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${message.isUser ? "flex-row-reverse" : ""}`}
            >
              <motion.img
                src={message.avatar}
                alt={message.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: baseDelay }}
                className="size-8 shrink-0 rounded-full object-cover"
              />
              <motion.div
                initial={{ opacity: 0, x: message.isUser ? 10 : -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.3, delay: baseDelay + 0.15 }}
                className="rounded-xl bg-white px-3 py-2 text-sm text-neutral-700 shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-neutral-800 dark:text-neutral-200"
              >
                {message.text}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function VerticalPulseLines({ className }: { className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-full w-full items-center justify-center gap-6 overflow-hidden px-8",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-linear-to-b from-white to-transparent dark:from-neutral-900" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-linear-to-t from-white to-transparent dark:from-neutral-900" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="relative h-full w-px">
          <div className="absolute inset-0 border-l border-dashed border-neutral-300 dark:border-neutral-600" />
          <motion.div
            className="absolute left-0 h-12 w-px bg-linear-to-b from-transparent via-blue-500 to-transparent"
            initial={{ y: "-100%", opacity: 0 }}
            animate={
              isInView
                ? {
                    y: ["0%", "600%"],
                    opacity: [0, 1, 1, 0],
                  }
                : {}
            }
            transition={{
              duration: 1.5,
              delay: i * 0.2,
              repeat: Infinity,
              repeatDelay: 0.8,
              ease: "linear",
            }}
          />
        </div>
      ))}
    </div>
  );
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
}

const SPARKLE_COLORS = [
  "var(--color-blue-500)",
  "var(--color-sky-500)",
  "var(--color-violet-500)",
  "var(--color-purple-500)",
];

function generateSparkles(): Sparkle[] {
  return Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 10 - 15,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
    delay: Math.random() * 0.3,
  }));
}

export function FlippingImagesWithBar() {
  const images = [
    {
      title: "Shad",
      href: "https://assets.aceternity.com/avatars/shadcn.webp",
    },
    {
      title: "Second Person",
      href: "https://assets.aceternity.com/avatars/2.webp",
    },
    {
      title: "Third Person",
      href: "https://assets.aceternity.com/avatars/3.webp",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<"appear" | "scanning" | "flipping">(
    "appear",
  );
  const [barProgress, setBarProgress] = useState(0);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const sparklesRef = useRef<Sparkle[]>(sparkles);

  useEffect(() => {
    if (phase === "appear") {
      const timer = setTimeout(() => setPhase("scanning"), 500);
      return () => clearTimeout(timer);
    }
  }, [phase, currentIndex]);

  useEffect(() => {
    if (phase === "scanning") {
      // Generate sparkles before starting the animation
      const newSparkles = generateSparkles();
      sparklesRef.current = newSparkles;

      const duration = 2000;
      const startTime = Date.now();
      let isFirstFrame = true;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Set sparkles on first frame along with progress
        if (isFirstFrame) {
          setSparkles(sparklesRef.current);
          isFirstFrame = false;
        }

        setBarProgress(progress);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setTimeout(() => {
            setPhase("flipping");
          }, 100);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === "flipping") {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setBarProgress(0);
        setPhase("appear");
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [phase, images.length]);

  const currentImage = images[currentIndex];

  return (
    <div className="mx-auto max-w-xl">
      <div className="relative h-60 w-52 rounded-lg bg-gray-200 p-4 dark:bg-neutral-800/50">
        <GridLineHorizontal className="top-0" offset="200px" />
        <GridLineHorizontal className="top-auto bottom-0" offset="200px" />
        <GridLineVertical className="left-0" offset="80px" />
        <GridLineVertical className="right-0 left-auto" offset="80px" />
        <div className="relative h-full w-full overflow-hidden rounded-lg bg-white shadow-sm ring-1 shadow-black/10 ring-black/5 dark:bg-neutral-800">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              className="absolute inset-0"
              initial={{ filter: "blur(12px)", opacity: 0 }}
              animate={{
                filter: phase === "flipping" ? "blur(12px)" : "blur(0px)",
                opacity: phase === "flipping" ? 0 : 1,
              }}
              exit={{ filter: "blur(12px)", opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
            >
              {/* Grayscale image (base layer) */}
              <img
                width={300}
                height={300}
                src={currentImage.href}
                alt={currentImage.title}
                className="h-full w-full object-cover grayscale"
              />

              {/* Colored image revealed by bar */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - barProgress * 100}% 0 0)`,
                }}
              >
                <img
                  width={300}
                  height={300}
                  src={currentImage.href}
                  alt={currentImage.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Scanning bar */}
              {phase === "scanning" && (
                <motion.div
                  className="absolute top-0 bottom-0 w-px bg-linear-to-b from-transparent via-sky-500 to-transparent"
                  style={{
                    left: `${barProgress * 100}%`,

                    boxShadow:
                      "0 0 20px rgba(59, 130, 246, 0.9), 0 0 40px rgba(99, 102, 241, 0.7), 0 0 60px rgba(139, 92, 246, 0.5)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Sparkles on the left side of the bar */}
                  {sparkles.map((sparkle) => (
                    <motion.span
                      key={sparkle.id}
                      className="absolute rounded-full"
                      style={{
                        left: sparkle.x,
                        top: `${sparkle.y}%`,
                        width: sparkle.size,
                        height: sparkle.size,
                        backgroundColor: sparkle.color,
                        boxShadow: `0 0 ${sparkle.size / 2}px ${sparkle.color}`,
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                        x: [0, -10, -20],
                      }}
                      transition={{
                        duration: 0.6,
                        delay: sparkle.delay,
                        repeat: Infinity,
                        repeatDelay: 0.2,
                      }}
                    />
                  ))}

                  {/* Additional trailing sparkles */}
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={`trail-${i}`}
                      className="absolute rounded-full"
                      style={{
                        left: -8 - i * 4,
                        top: `${20 + i * 15}%`,
                        width: 2,
                        height: 2,
                        backgroundColor:
                          SPARKLE_COLORS[i % SPARKLE_COLORS.length],
                      }}
                      animate={{
                        opacity: [0.8, 0],
                        scale: [1, 0],
                      }}
                      transition={{
                        duration: 0.4,
                        repeat: Infinity,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function KeyboardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto w-fit origin-center scale-[1.1] @min-[400px]:scale-[1.45] @min-[560px]:scale-[1.85] @min-[760px]:scale-[2.05] @min-[1024px]:translate-x-10 @min-[1024px]:-translate-y-6 @min-[1024px]:scale-220",
        className,
      )}
    >
      <div className="rounded-xl bg-neutral-200 p-[3px] shadow-sm ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10">
        <Row>
          <Key className="w-5 rounded-tl-lg">esc</Key>
          <Key>F1</Key>
          <Key>F2</Key>
          <Key>F3</Key>
          <Key>F4</Key>
          <Key>F5</Key>
          <Key>F6</Key>
          <Key>F7</Key>
          <Key>F8</Key>
          <Key>F9</Key>
          <Key>F10</Key>
          <Key>F11</Key>
          <Key>F12</Key>
          <Key className="rounded-tr-lg">
            <div className="size-1.5 rounded-full bg-linear-to-b from-neutral-300 via-neutral-200 to-neutral-300 p-px dark:from-neutral-600 dark:via-neutral-700 dark:to-neutral-600">
              <div className="size-full rounded-full bg-neutral-100 dark:bg-neutral-800" />
            </div>
          </Key>
        </Row>

        <Row>
          <Key>~</Key>
          <Key>1</Key>
          <Key>2</Key>
          <Key>3</Key>
          <Key>4</Key>
          <Key>5</Key>
          <Key>6</Key>
          <Key>7</Key>
          <Key>8</Key>
          <Key>9</Key>
          <Key>0</Key>
          <Key>-</Key>
          <Key>=</Key>
          <Key className="w-5">delete</Key>
        </Row>

        <Row>
          <Key className="w-5">tab</Key>
          <Key>Q</Key>
          <Key>W</Key>
          <Key>E</Key>
          <Key>R</Key>
          <Key>T</Key>
          <Key>Y</Key>
          <Key>U</Key>
          <Key>I</Key>
          <Key>O</Key>
          <Key>P</Key>
          <Key>[</Key>
          <Key>]</Key>
          <Key>\</Key>
        </Row>

        <Row>
          <Key className="w-[22px]">caps</Key>
          <Key>A</Key>
          <Key>S</Key>
          <Key>D</Key>
          <Key>F</Key>
          <Key>G</Key>
          <Key>H</Key>
          <Key>J</Key>
          <Key>K</Key>
          <Key>L</Key>
          <Key>;</Key>
          <Key>&apos;</Key>
          <Key className="w-[23px]">return</Key>
        </Row>

        <Row>
          <Key className="w-[29px]">shift</Key>
          <Key>Z</Key>
          <Key>X</Key>
          <Key>C</Key>
          <Key>V</Key>
          <Key>B</Key>
          <Key>N</Key>
          <Key>M</Key>
          <Key>,</Key>
          <Key>.</Key>
          <Key>/</Key>
          <Key className="w-[29px]">shift</Key>
        </Row>

        <Row>
          <Key className="rounded-bl-lg">fn</Key>
          <Key>ctrl</Key>
          <Key>opt</Key>
          <Key className="w-4">cmd</Key>
          <Key className="w-[66px]" />
          <Key className="w-4">cmd</Key>
          <Key>opt</Key>
          <div className="flex h-3 items-center gap-px rounded-[2px]">
            <Key className="h-3 w-3">←</Key>
            <div className="flex flex-col gap-px">
              <Key className="h-[5.5px] w-3">↑</Key>
              <Key className="h-[5.5px] w-3">↓</Key>
            </div>
            <Key className="h-3 w-3 rounded-br-lg">→</Key>
          </div>
        </Row>
      </div>
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="mb-px flex gap-px">{children}</div>;
}

function Key({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-3 w-3 cursor-default items-center justify-center rounded-[2px] bg-neutral-100 text-[3px] font-medium text-neutral-700 shadow-[0_0.5px_0.5px_0_rgba(0,0,0,0.1),inset_0_0.5px_0_0_rgba(255,255,255,1)] transition-shadow duration-150 hover:shadow-[0_0_6px_0_rgba(0,0,0,0.3),0_0.5px_0.5px_0_rgba(0,0,0,0.1),inset_0_0.5px_0_0_rgba(255,255,255,1)] dark:bg-neutral-700 dark:text-neutral-300 dark:shadow-[0_0.5px_0.5px_0_rgba(0,0,0,0.3),inset_0_0.5px_0_0_rgba(255,255,255,0.1)] dark:hover:shadow-[0_0_6px_0_rgba(255,255,255,0.2),0_0.5px_0.5px_0_rgba(0,0,0,0.3),inset_0_0.5px_0_0_rgba(255,255,255,0.1)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
