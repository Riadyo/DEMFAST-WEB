
import Link from "next/link";

import {
  formulas as defaultFormulas,
  taskLabel,
  tasks,
  type FormulaId,
} from "@/lib/content";

export type FormulaPlansProps = {
  rougeName?: string;
  rougePromise?: string;

  bleuName?: string;
  bleuPromise?: string;

  blancheName?: string;
  blanchePromise?: string;
};

export default function FormulaPlans({
  rougeName,
  rougePromise,
  bleuName,
  bleuPromise,
  blancheName,
  blanchePromise,
}: FormulaPlansProps = {}) {
  const displayValues: Record<
    FormulaId,
    { name: string; promise: string }
  > = {
    rouge: {
      name: rougeName ?? defaultFormulas[0].name,
      promise: rougePromise ?? defaultFormulas[0].promise,
    },
    bleu: {
      name: bleuName ?? defaultFormulas[1].name,
      promise: bleuPromise ?? defaultFormulas[1].promise,
    },
    blanche: {
      name: blancheName ?? defaultFormulas[2].name,
      promise: blanchePromise ?? defaultFormulas[2].promise,
    },
  };

  const displayedFormulas = defaultFormulas.map((formula) => ({
    ...formula,
    ...displayValues[formula.id],
  }));

  return (
    <section className="section wrap">
      <div className="plans">
        {displayedFormulas.map((formula) => (
          <article
            key={formula.id}
            className="plan"
            data-formula={formula.id}
          >
            <header>
              <h2>Formule {formula.name.toLowerCase()}</h2>
              <p>{formula.promise}</p>
            </header>

            <div className="plan__body">
              <h3>Nous assurons</h3>

              <ul>
                {tasks
                  .filter((task) => !formula.client.includes(task.id))
                  .map((task) => (
                    <li key={task.id}>
                      {taskLabel(task.id, false)}
                    </li>
                  ))}
              </ul>

              <h3>Vous vous occupez de</h3>

              {formula.client.length ? (
                <ul className="plan__client">
                  {formula.client.map((id) => (
                    <li key={id}>{taskLabel(id, true)}</li>
                  ))}
                </ul>
              ) : (
                <p>Rien, on s’occupe de tout.</p>
              )}
            </div>

            <Link
              className="btn"
              href={`/contact?formule=${formula.id}`}
            >
              Choisir la formule {formula.name.toLowerCase()}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
