"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconMinus, IconPlus } from "@tabler/icons-react";
import { cn } from "@/src/lib/utils";
import LiquidGlassDemo from "@/src/components/blocks/demos/liquid-glass-demo";
import { Highlight } from "@/src/components/ui/hero-highlight";

const FAQs = [
  {
    question: "What is the purpose of this website?",
    answer:
      "This website is a place to help you find the best products and services in the world.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can contact support by email at support@example.com or by phone at 123-456-7890.",
  },
  {
    question: "How do I find the best products?",
    answer:
      "You can find the best products by searching for them on the search page or by browsing the categories.",
  },
  {
    question: "Can I return a product?",
    answer:
      "Yes, you can return a product within 30 days of purchase. Please refer to our return policy for more details.",
  },
];
export default function FrequentlyAskedQuestionsAccordion() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="mx-auto grid h-150dvh md:h-[125dvh] lg:h-dvh grid-cols-1 gap-20 lg:grid-cols-2 lg:pe-20 overflow-visible">
      <div className="w-full overflow-hidden h-full object-cover rounded-3xl rounded-tl-none rounded-tr-none lg:rounded-tr-3xl lg:rounded-bl-none drop-shadow-lg">
        <LiquidGlassDemo />
      </div>
      <div className="self-center px-10 lg:px-0">
        <h2 className="mb-5 text-center text-2xl font-normal text-balance text-neutral-800 md:mb-3 md:text-left md:text-4xl lg:text-5xl dark:text-neutral-100">About the Designer</h2>
        <p className="text-neutral-700 dark:text-neutral-200 mb-5 md:text-lg text-md max-w-lg text-center md:text-left mx-auto text-pretty md:mx-0">I'm a software engineer with a passion for building products that help people live better lives. {" "}
          <Highlight className="text-black dark:text-white/90">
          {" "}Here are some of the most common questions I get asked and my answers.</Highlight>
        </p>
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 ">
          {FAQs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              open={open}
              setOpen={setOpen}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const FAQItem = ({
  question,
  answer,
  setOpen,
  open,
}: {
  question: string;
  answer: string;
  open: string | null;
  setOpen: (open: string | null) => void;
}) => {
  const isOpen = open === question;

  return (
    <div
      className="cursor-pointer py-4"
      onClick={() => {
        if (isOpen) {
          setOpen(null);
        } else {
          setOpen(question);
        }
      }}
    >
      <div className="flex items-start">
        <div className="relative mr-4 mt-1 h-6 w-6 flex-shrink-0">
          <IconPlus
            className={cn(
              "absolute inset-0 h-6 w-6 transform text-blue-500 transition-all duration-200",
              isOpen && "rotate-90 scale-0",
            )}
          />
          <IconMinus
            className={cn(
              "absolute inset-0 h-6 w-6 rotate-90 scale-0 transform text-blue-500 transition-all duration-200",
              isOpen && "rotate-0 scale-100",
            )}
          />
        </div>
        <div>
          <h3 className="pt-1 text-md font-medium text-neutral-700 xl:text-lg dark:text-neutral-300">
            {question}
          </h3>
          <AnimatePresence mode="wait">
            {isOpen && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="overflow-hidden text-neutral-500 dark:text-neutral-400"
              >
                <p>{answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
