import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FAQ } from "../data";
import Reveal from "./Reveal";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

function Item({ q, a, i }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];
  return (
    <Reveal delay={i * 0.05} y={16}>
      <div
        className={`bg-bg border rounded-[18px] px-[22px] mb-3 transition-colors duration-300 ${
          open ? "border-teal" : "border-line"
        }`}
      >
        <h3 className="m-0">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="w-full text-left cursor-pointer bg-transparent border-0 font-h font-bold text-[17px] leading-[normal] py-5 flex justify-between gap-4 text-inherit focus-visible:outline-2 focus-visible:outline-teal"
          >
            {q}
            <motion.span
              aria-hidden="true"
              className="text-teal text-[24px] leading-none"
              animate={{ rotate: open ? 45 : 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease }}
            >
              +
            </motion.span>
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              style={{ overflow: "hidden" }}
            >
              <p className="mt-0 mb-5 text-muted">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  return (
    <Section id="faq" alt>
      <Reveal>
        <SectionHeader title="Frequently asked questions">
          Quick answers before you visit. Still unsure? Call 042-38900939.
        </SectionHeader>
      </Reveal>
      <div className="max-w-[780px]">
        {FAQ.map(([q, a], i) => (
          <Item key={q} q={q} a={a} i={i} />
        ))}
      </div>
    </Section>
  );
}
