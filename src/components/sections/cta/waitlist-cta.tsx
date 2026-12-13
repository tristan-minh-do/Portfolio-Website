"use client";

import React from "react";

import NoiseBackgroundDemo from "@/src/components/ui/effects/noise-background";

export const WaitlistCTA = () => {
  return (
    <section className="pb-20 pt-10 w-full overflow-hidden relative z-30">
      <div className="">
        <div className="mx-auto shadow-xl w-full relative z-20 max-w-[90dvw] bg-gradient-to-br from-slate-800 dark:from-neutral-900 to-gray-900 rounded-2xl">
          <div className="relative -mx-6  sm:mx-0 sm:rounded-2xl overflow-hidden px-6  md:px-8 ">
            <div
              className="absolute inset-0 w-full h-full opacity-10 bg-noise fade-vignette [mask-image:radial-gradient(#fff,transparent,75%)]"
              style={{
                backgroundImage: "url(/noise.webp)",
                backgroundSize: "30%",
              }}
            ></div>
            <div
              className="pointer-events-none absolute inset-y-0 right-0 select-none overflow-hidden rounded-2xl"
              style={{
                mask: "radial-gradient(33.875rem 33.875rem at calc(100% - 8.9375rem) 0, white 3%, transparent 70%)",
              }}
            ></div>

            <div className="relative px-6 pb-14 pt-20 sm:px-10 sm:pb-20 lg:px-[4.5rem]">
              <h2 className="type-h2 mx-auto text-center text-white">
                Ready to signup and join the waitlist?
              </h2>
              <p className="type-p mx-auto mt-4 max-w-[26rem] text-center text-neutral-200">
                Get instant access to our state of the art project and join
                the waitlist.
              </p>

              <div className="relative z-10 mx-auto flex justify-center mt-6">
                <NoiseBackgroundDemo />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
