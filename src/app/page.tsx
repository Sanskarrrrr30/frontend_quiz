"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, animate, motion } from "framer-motion";

type Question = {
  id: number;
  text: string;
  options: string[];
  answer: string;
};

const quiz: Question[] = [
  {
    id: 1,
    text: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    answer: "Meow-Meow",
  },
  {
    id: 2,
    text: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    answer: "Ice Cream",
  },
  {
    id: 3,
    text: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    answer: "Yellow",
  },
  {
    id: 4,
    text: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    answer: "Infinite",
  },
];

const gradientBase =
  "bg-[linear-gradient(90deg,#eefbff_0%,#f6fdff_50%,#eefbff_100%)]";
const gradientActive =
  "bg-[linear-gradient(90deg,#c4e7f7_0%,#dff5ff_50%,#c4e7f7_100%)]";

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  const currentQuestion = quiz[current];

  const score = useMemo(() => {
    const correct = quiz.filter((q) => selected[q.id] === q.answer).length;
    return Math.round((correct / quiz.length) * 100);
  }, [selected]);

  const handleSelect = (value: string) => {
    setSelected((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const goNext = () => {
    if (current < quiz.length - 1) {
      setCurrent((i) => i + 1);
    }
  };

  const goPrev = () => {
    if (current > 0) {
      setCurrent((i) => i - 1);
    }
  };

  const handleSubmit = () => setSubmitted(true);
  const reset = () => {
    setSelected({});
    setCurrent(0);
    setSubmitted(false);
    setDisplayScore(0);
  };

  useEffect(() => {
    if (!submitted) return;
    const controls = animate(0, score, {
      duration: 1,
      ease: "easeOut",
      onUpdate: (v) => setDisplayScore(Math.round(v)),
      delay: 0.1,
    });
    return () => controls.stop();
  }, [score, submitted]);

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#e6f4f8] px-4 text-center">
        <div className="mb-4 inline-flex rounded-full bg-white/80 px-6 py-3 text-sm font-medium text-slate-700 shadow-sm">
          Keep Learning!
        </div>
        <p
          className="font-display text-4xl text-[#1b4e6b] md:text-5xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Your Final score is
        </p>
        <div
          className="mt-4 font-display text-[96px] leading-none text-[#1b4e6b] md:text-[120px]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {displayScore}
          <span className="ml-1 text-4xl align-top md:text-5xl">
            {score === 0 ? "" : "%"}
          </span>
        </div>
        {score !== 0 ? (
          <button
            className="mt-8 rounded-lg bg-[#d4ecf8] px-8 py-3 text-base font-medium text-slate-800 shadow-sm transition hover:translate-y-[-2px] hover:shadow-md"
            onClick={reset}
          >
            Start Again
          </button>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,#c4e3f7_0%,transparent_35%),radial-gradient(circle_at_85%_20%,#b5e1f5_0%,transparent_30%),radial-gradient(circle_at_20%_80%,#9fd2ef_0%,transparent_35%)] blur-[2px]" />

      <div className="relative w-full max-w-6xl rounded-[28px] bg-white/80 p-10 shadow-[0_12px_40px_rgba(68,152,182,0.18)] ring-1 ring-[#d2eaf6] backdrop-blur-lg md:p-14">
        {current === 0 ? (
          <div className="absolute -bottom-4 -left-6 hidden flex-col items-center gap-2 md:flex">
            <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              Best of Luck!
            </div>
            <Image
              src="/paw.gif"
              alt="Paw"
              width={120}
              height={120}
              className="drop-shadow-md"
            />
          </div>
        ) : null}

        <header className="flex flex-col items-center gap-3 text-center">
          <h1
            className="font-display text-5xl text-[#1b4e6b] md:text-[56px]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Test Your Knowledge
          </h1>
          <div className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
            Answer all questions to see your results
          </div>
        </header>

        <div className="mt-8 flex items-center justify-center gap-3">
          {quiz.map((q, idx) => {
            const active = idx <= current;
            return (
              <span
                key={q.id}
                className={`h-[6px] flex-1 rounded-full transition-all ${
                  active ? "bg-[#1c3b4a]" : "bg-[#e1e7ea]"
                }`}
              />
            );
          })}
        </div>

        <section className="mt-10 flex flex-col items-center gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.1, duration: 1, ease: "easeOut" }}
              className="w-full"
            >
              <div
                className={`w-full rounded-[18px] border border-[#c9eaf7] px-6 py-4 text-center text-[19px] font-semibold text-slate-800 shadow-sm ${gradientActive}`}
              >
                {currentQuestion.id}. {currentQuestion.text}
              </div>

              <div className="mt-3 grid w-full gap-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = selected[currentQuestion.id] === option;
                  return (
                    <button
                      key={option}
                      onClick={() => handleSelect(option)}
                      className={`w-full rounded-[18px] border border-[#c9eaf7] px-6 py-5 text-center text-[18px] font-semibold text-[#163847] shadow-sm transition duration-150 hover:-translate-y-px hover:shadow-md ${
                        isSelected ? gradientActive : gradientBase
                      }`}
                      aria-pressed={isSelected}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        <div className="mt-10 flex items-center justify-end gap-3">
          <button
            onClick={goPrev}
            disabled={current === 0}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dceef7] text-slate-700 transition hover:-translate-y-px hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Previous question"
          >
            <ArrowLeft size={18} />
          </button>
          {current === quiz.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="rounded-lg bg-[#cfe9f8] px-6 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-px hover:shadow-md"
            >
              Submit
            </button>
          ) : (
            <button
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#dceef7] text-slate-700 transition hover:-translate-y-px hover:shadow-md"
              aria-label="Next question"
            >
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
