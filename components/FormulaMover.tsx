
"use client";

import Link from "next/link";
import TaskIcon from "@/components/TaskIcon";
import { useLayoutEffect, useRef, useState } from "react";
import {
  formulas as defaultFormulas,
  taskLabel,
  tasks,
  type FormulaId,
  type TaskId,
} from "@/lib/content";

const defaultRouge = defaultFormulas.find((f) => f.id === "rouge")!;
const defaultBleu = defaultFormulas.find((f) => f.id === "bleu")!;
const defaultBlanche = defaultFormulas.find((f) => f.id === "blanche")!;

export type FormulaMoverProps = {
  heading?: string;
  description?: string;

  rougeName?: string;
  rougePromise?: string;
  rougeSummary?: string;

  bleuName?: string;
  bleuPromise?: string;
  bleuSummary?: string;

  blancheName?: string;
  blanchePromise?: string;
  blancheSummary?: string;
};

export default function FormulaMover({
  heading = "Qui porte quoi ? Vous décidez.",
  description = "Trois formules, selon ce que vous préférez faire vous-même.",

  rougeName = defaultRouge.name,
  rougePromise = defaultRouge.promise,
  rougeSummary = defaultRouge.summary,

  bleuName = defaultBleu.name,
  bleuPromise = defaultBleu.promise,
  bleuSummary = defaultBleu.summary,

  blancheName = defaultBlanche.name,
  blanchePromise = defaultBlanche.promise,
  blancheSummary = defaultBlanche.summary,
}: FormulaMoverProps = {}) {
  const editableFormulas = defaultFormulas.map((formula) => {
    if (formula.id === "rouge") {
      return {
        ...formula,
        name: rougeName,
        promise: rougePromise,
        summary: rougeSummary,
      };
    }

    if (formula.id === "bleu") {
      return {
        ...formula,
        name: bleuName,
        promise: bleuPromise,
        summary: bleuSummary,
      };
    }

    return {
      ...formula,
      name: blancheName,
      promise: blanchePromise,
      summary: blancheSummary,
    };
  });

  const [current, setCurrent] = useState<FormulaId>("bleu");
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, DOMRect> | null>(null);

  const formula = editableFormulas.find((f) => f.id === current)!;
  const ours = tasks.filter((t) => !formula.client.includes(t.id));
  const theirs = tasks.filter((t) => formula.client.includes(t.id));

  const taskCards = () =>
    Array.from(
      root.current?.querySelectorAll<HTMLElement>("[data-task]") ?? []
    );

  function choose(id: FormulaId) {
    before.current = new Map(
      taskCards().map((el) => [
        el.dataset.task!,
        el.getBoundingClientRect(),
      ])
    );

    setCurrent(id);
  }

  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;

    if (!from || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    for (const [i, el] of taskCards().entries()) {
      const a = from.get(el.dataset.task!);
      if (!a) continue;

      const b = el.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;

      if (!dx && !dy) continue;

      el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)` },
          { transform: "none" },
        ],
        {
          duration: 520,
          delay: i * 25,
          fill: "backwards",
          easing: "cubic-bezier(.22,1,.36,1)",
        }
      );
    }
  }, [current]);

  const card = (id: TaskId, byClient: boolean) => (
    <li key={id} className="task" data-task={id}>
      <TaskIcon id={id} />
      {taskLabel(id, byClient)}
    </li>
  );

  return (
    <div className="mover" data-formula={current} ref={root}>
      <div className="mover__intro">
        <h2>{heading}</h2>
        <p>{description}</p>
      </div>

      <fieldset className="mover__options">
        <legend className="sr-only">Choisissez une formule</legend>

        {editableFormulas.map((f) => (
          <label key={f.id} className="option" data-formula={f.id}>
            <input
              type="radio"
              name="formule-choisie"
              value={f.id}
              checked={f.id === current}
              onChange={() => choose(f.id)}
            />

            <span className="option__swatch" aria-hidden="true" />

            <span>
              <strong>{f.name}</strong>
              <small>{f.promise}</small>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="mover__stage">
        <div className="mover__side mover__side--ours">
          <h3>DEMFAST s’en charge</h3>
          <ul>{ours.map((t) => card(t.id, false))}</ul>
        </div>

        <div className="mover__side mover__side--theirs">
          <h3>Vous vous en chargez</h3>

          {theirs.length ? (
            <ul>{theirs.map((t) => card(t.id, true))}</ul>
          ) : (
            <p className="mover__empty">Rien du tout.</p>
          )}
        </div>
      </div>

      <div className="mover__foot">
        <p aria-live="polite">{formula.summary}</p>

        <Link className="btn" href={`/contact?formule=${formula.id}`}>
          Choisir la formule {formula.name.toLowerCase()}
        </Link>
      </div>
    </div>
  );
}
