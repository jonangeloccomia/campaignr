"use client";

import { useState } from "react";

type Operator = "+" | "−" | "×" | "÷";

const keys = [
  "C", "⌫", "%", "÷",
  "7", "8", "9", "×",
  "4", "5", "6", "−",
  "1", "2", "3", "+",
  "±", "0", ".", "=",
];

const initial = {
  display: "0",
  stored: null as number | null,
  operator: null as Operator | null,
  // true when the next digit starts a new number
  fresh: true,
};

type State = typeof initial;

function format(value: number) {
  // toPrecision hides float noise such as 0.1 + 0.2
  return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : "Oops";
}

function calculate(a: number, b: number, operator: Operator) {
  if (operator === "+") return a + b;
  if (operator === "−") return a - b;
  if (operator === "×") return a * b;
  return a / b;
}

function press(state: State, key: string): State {
  if (key === "C" || state.display === "Oops") {
    return /\d/.test(key) ? { ...initial, display: key, fresh: false } : initial;
  }

  const { display, stored, operator, fresh } = state;

  if (/\d/.test(key)) {
    if (fresh || display === "0") return { ...state, display: key, fresh: false };
    return display.length >= 12 ? state : { ...state, display: display + key };
  }

  switch (key) {
    case ".":
      if (fresh) return { ...state, display: "0.", fresh: false };
      return display.includes(".") ? state : { ...state, display: `${display}.` };
    case "⌫":
      if (fresh) return state;
      return { ...state, display: display.slice(0, -1).replace(/^-?$/, "0") };
    case "±":
      return { ...state, display: format(-Number(display)), fresh: false };
    case "%":
      return { ...state, display: format(Number(display) / 100), fresh: false };
  }

  // operators and "="
  const result =
    stored !== null && operator && !(fresh && key !== "=")
      ? format(calculate(stored, Number(display), operator))
      : display;

  if (key === "=" || result === "Oops") {
    return { ...initial, display: result };
  }

  return {
    display: result,
    stored: Number(result),
    operator: key as Operator,
    fresh: true,
  };
}

export function Calculator() {
  const [state, setState] = useState(initial);

  return (
    <div className="w-full max-w-xs rounded-[2.5rem] border-4 border-white bg-pink-300 p-5 shadow-2xl shadow-pink-900/30">
      <p className="text-center text-lg font-semibold text-white">
        🎀 Yana&apos;s calculator 🎀
      </p>
      <output
        aria-live="polite"
        className="mt-3 block truncate rounded-2xl bg-pink-50 px-4 py-5 text-right font-mono text-4xl text-rose-900 shadow-inner"
      >
        {state.display}
      </output>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setState((current) => press(current, key))}
            className={`aspect-square rounded-full text-2xl font-semibold shadow-md transition active:translate-y-0.5 active:shadow-none ${
              /[\d.±]/.test(key)
                ? "bg-white text-rose-700"
                : key === "="
                  ? "bg-rose-500 text-white"
                  : "bg-pink-100 text-rose-600"
            }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
