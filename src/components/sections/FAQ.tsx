"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./FAQ.module.css";

export function FAQ({ dict }: { dict: Dictionary }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className={`section ${styles.wrap}`}>
      <div className="container">
        <p className="eyebrow">{dict.faq.eyebrow}</p>
        <h2 className="section-title">{dict.faq.title}</h2>
        <div className={styles.list}>
          {dict.faq.items.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            const isOpen = open === index;
            return (
              <div key={item.q} className={styles.item}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.q}</span>
                    <i className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"}`} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={styles.panel}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
