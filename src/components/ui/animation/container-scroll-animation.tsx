"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "motion/react";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Progress runs only while this section is pinned. The old measurement
  // started before the card was on screen, so the tilt jumped to a mid pose.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleRange = React.useMemo(
    () => (isMobile ? [0.7, 0.9] : [1.05, 1]) as [number, number],
    [isMobile],
  );

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange);

  return (
    <div ref={containerRef} className="relative h-[180vh] bg-background md:h-[220vh]">
      <div className="sticky top-0 flex h-dvh items-center justify-center bg-background px-4 [overflow-anchor:none]">
        <div
          className="relative w-full"
          style={{
            perspective: "1000px",
          }}
        >
          <Header titleComponent={titleComponent} />
          <Card rotate={rotate} scale={scale}>
            {children}
          </Card>
        </div>
      </div>
    </div>
  );
};

export const Header = ({
  titleComponent,
}: {
  titleComponent: string | React.ReactNode;
}) => {
  return (
    <div className="pointer-events-none relative z-0 mx-auto max-w-[100vw] px-4 text-center [overflow-anchor:none]">
      {titleComponent}
    </div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        width: "min(100%, 64rem, calc((100dvh - 11rem) * 4 / 3))",
        aspectRatio: "4 / 3",
        height: "auto",
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
      }}
      className="relative z-10 mx-auto -mt-8 rounded-[30px] border-4 border-[#6C6C6C] bg-[#222222] p-2 shadow-2xl md:-mt-10 md:p-6"
    >
      <div className=" h-full w-full  overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-900 md:rounded-2xl md:p-4 ">
        {children}
      </div>
    </motion.div>
  );
};

export default function HeroScrollDemo() {
  return (
    <ContainerScroll
      titleComponent={
        <h2 className="type-deco bg-linear-180 from-[#8C8879] to-transparent bg-clip-text text-[clamp(2.5rem,10vw,8rem)] leading-none font-normal -tracking-xl whitespace-nowrap text-transparent opacity-25">
          Scroll Animations
        </h2>
      }
    >
      <img
        src="/ipad-interface.jpg"
        alt="Design tool interface"
        height={720}
        width={1400}
        className="mx-auto h-full w-full rounded-2xl object-cover object-left-top"
        draggable={false}
      />
    </ContainerScroll>
  );
}
