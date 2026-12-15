"use client";

import { useState } from "react";
import type { Project } from "@/app/_data/projects";
import { Icon } from "@/app/_components/Icon";
import styles from "./project.module.css";

export function Workflow({ workflow }: { workflow: Project["workflow"] }) {
  const [index, setIndex] = useState(0);
  const { steps, record, title } = workflow;
  const step = steps[index];
  const last = index === steps.length - 1;
  return (
    <section id="workflow" className={styles.workflow}>
      <p className={styles.eyebrow}>Example workflow</p>
      <h2>{title}</h2>
      <div className={styles.steps} role="group" aria-label="Workflow steps">
        {steps.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <span>{i + 1}</span>
            {item.label}
          </button>
        ))}
      </div>
      <div className={styles.demo} aria-live="polite">
        <div className={styles.explanation}>
          <div key={step.title} className={styles.enter}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
          <button type="button" onClick={() => setIndex(last ? 0 : index + 1)}>
            {last ? "Replay workflow" : "Next step"}{" "}
            <Icon name="arrow" size={18} />
          </button>
        </div>
        <div className={styles.record}>
          <div className={styles.recordHeading}>
            <span>{record}</span>
            <span>Sample data</span>
          </div>
          <div key={step.event} className={styles.enter}>
            <h3>{step.event}</h3>
            <dl>
              {step.values.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
