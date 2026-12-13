import { useState } from "react";
import { DOCS, FILTERS } from "../data";
import { CHIP, GRID3 } from "../ui";
import DoctorCard from "./DoctorCard";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function Doctors() {
  const [filter, setFilter] = useState("All");
  const reduce = useReducedMotion();

  return (
    <Section id="doctors" alt>
      <Reveal><SectionHeader title="Meet our specialists">
        Experienced, qualified and approachable. Filter by department or book
        directly with the doctor you need.
      </SectionHeader></Reveal>
      <div
        className="flex flex-wrap gap-[10px] mb-[30px]"
        role="group"
        aria-label="Filter doctors by department"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            className={CHIP}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className={GRID3}>
        <AnimatePresence mode="popLayout" initial={false}>
          {DOCS.filter((d) => filter === "All" || d.f === filter).map((d, n) => (
            <motion.div
              key={d.id}
              layout={!reduce}
              className="h-full"
              initial={reduce ? false : { opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, delay: reduce ? 0 : (n % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <DoctorCard doc={d} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}
