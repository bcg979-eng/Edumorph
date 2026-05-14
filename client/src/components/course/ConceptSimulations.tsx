import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";
import type { SimulationVariant } from "../../data/courseExperience";

type Props = {
  variant: SimulationVariant;
  title: string;
  graphCaption: string;
  steps: string[];
  narrative?: string[];
};

/** Short demo clips (HTTPS) — replace with your curriculum CDN when ready. */
export const DEMO_VIDEO_NOTE =
  "Sample streams for layout testing. Swap `src` in course data for your own lessons.";

/* —— Two-pointer on sorted array (two-sum style) —— */
const TP_NUMS = [1, 2, 4, 6, 10];
const TP_TARGET = 8;

function buildTwoPointerFrames() {
  const frames: { l: number; r: number; caption: string; done?: boolean }[] = [];
  let l = 0;
  let r = TP_NUMS.length - 1;
  frames.push({
    l,
    r,
    caption: `Start with L=${l} and R=${r} on a sorted array. Goal: find two values that sum to ${TP_TARGET}.`
  });
  while (l < r && frames.length < 24) {
    const sum = TP_NUMS[l] + TP_NUMS[r];
    if (sum === TP_TARGET) {
      frames.push({ l, r, caption: `Sum nums[L]+nums[R] = ${sum}. Match! Indices (${l}, ${r}) solve two-sum here.`, done: true });
      break;
    }
    if (sum > TP_TARGET) {
      frames.push({ l, r, caption: `Sum = ${sum} > ${TP_TARGET}. Move R left — larger pairs only shrink the sum.` });
      r -= 1;
    } else {
      frames.push({ l, r, caption: `Sum = ${sum} < ${TP_TARGET}. Move L right — we need a larger pair.` });
      l += 1;
    }
  }
  return frames;
}

function TwoPointerLab() {
  const frames = useMemo(() => buildTwoPointerFrames(), []);
  const [fi, setFi] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setFi((x) => (x < frames.length - 1 ? x + 1 : x));
    }, 2200);
    return () => window.clearInterval(t);
  }, [playing, frames.length]);

  const f = frames[Math.min(fi, frames.length - 1)];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-slate-950 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300/80">Live lab</p>
            <p className="mt-1 font-mono text-sm text-cyan-100/90">target = {TP_TARGET}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              className="gap-1.5 px-3"
              onClick={() => {
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
              {playing ? "Pause" : "Play walkthrough"}
            </Button>
            <Button type="button" variant="secondary" className="gap-1 px-3" onClick={() => setFi((x) => Math.min(frames.length - 1, x + 1))}>
              <SkipForward size={16} /> Step
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="gap-1 px-3"
              onClick={() => {
                setFi(0);
                setPlaying(false);
              }}
            >
              <RotateCcw size={16} /> Reset
            </Button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-center gap-3 sm:gap-4 md:gap-5">
          {TP_NUMS.map((n, i) => {
            const isL = i === f.l;
            const isR = i === f.r;
            const active = isL || isR;
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                <motion.div
                  layout
                  className={cn(
                    "relative flex h-16 min-w-[3.25rem] items-center justify-center rounded-xl border-2 font-mono text-lg font-bold tabular-nums transition-colors sm:h-[4.5rem] sm:min-w-[4rem] sm:text-xl",
                    active
                      ? "border-aurora bg-aurora/20 text-white shadow-[0_0_32px_-6px_rgba(77,242,215,0.55)]"
                      : "border-white/15 bg-white/[0.06] text-slate-300"
                  )}
                >
                  {n}
                  {f.done && active ? (
                    <motion.span layout className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-emerald-400 text-[10px] font-bold leading-5 text-slate-950 shadow-lg" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      ✓
                    </motion.span>
                  ) : null}
                </motion.div>
                <div className="flex h-8 items-start gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  {isL ? <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-amber-200">L</span> : <span className="w-6" />}
                  {isR ? <span className="rounded bg-fuchsia-400/20 px-1.5 py-0.5 text-fuchsia-200">R</span> : <span className="w-6" />}
                </div>
              </div>
            );
          })}
        </div>

        <motion.div
          key={fi}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-xl border border-white/10 bg-black/35 p-4 text-center text-sm leading-relaxed text-slate-200"
        >
          {f.caption}
        </motion.div>

        <div className="mt-4 flex justify-center gap-1">
          {frames.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Frame ${i + 1}`}
              onClick={() => {
                setFi(i);
                setPlaying(false);
              }}
              className={cn("h-2 w-8 rounded-full transition", i === fi ? "bg-aurora" : i < fi ? "bg-white/25" : "bg-white/10 hover:bg-white/20")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* —— Stack push/pop —— */
const STACK_OPS: { op: "push" | "pop"; v?: string; caption: string }[] = [
  { op: "push", v: "(", caption: "Push opening bracket — stack grows." },
  { op: "push", v: "[", caption: "Another opener; order matters for matching." },
  { op: "push", v: "{", caption: "Third opener stacked on top." },
  { op: "pop", caption: "Pop matches closing } — LIFO in action." },
  { op: "pop", caption: "Pop matches ]" },
  { op: "pop", caption: "Stack empty → balanced pattern complete." }
];

function StackQueueLab() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setI((x) => (x < STACK_OPS.length - 1 ? x + 1 : x)), 1600);
    return () => window.clearInterval(t);
  }, [playing]);

  const stack = useMemo(() => {
    const s: string[] = [];
    for (let k = 0; k <= i; k++) {
      const o = STACK_OPS[k];
      if (o.op === "push" && o.v) s.push(o.v);
      else if (o.op === "pop") s.pop();
    }
    return s;
  }, [i]);

  const cap = STACK_OPS[i]?.caption ?? "";

  return (
    <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-b from-violet-950/40 to-slate-950/90 p-6">
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
        <Button type="button" variant="secondary" className="gap-1" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Animate"}
        </Button>
        <Button type="button" variant="secondary" onClick={() => setI((x) => Math.min(STACK_OPS.length - 1, x + 1))}>
          Step
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setI(0);
            setPlaying(false);
          }}
        >
          Reset
        </Button>
      </div>
      <div className="mt-6 flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-center">
        <div className="flex min-h-[220px] w-full max-w-[200px] flex-col-reverse items-stretch justify-end gap-1 rounded-xl border border-white/15 bg-black/40 p-3">
          <AnimatePresence initial={false}>
            {stack.map((ch, idx) => (
              <motion.div
                key={`stack-${idx}-${ch}`}
                layout
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -8 }}
                className="rounded-lg border border-violet-300/30 bg-violet-500/20 py-3 text-center font-mono text-lg font-semibold text-violet-100"
              >
                {ch}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="max-w-md flex-1 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-slate-200">{cap}</div>
      </div>
    </div>
  );
}

/* —— Recursion call depth —— */
function RecursionTreeLab() {
  const [depth, setDepth] = useState(0);
  const max = 4;
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setDepth((d) => (d < max ? d + 1 : 0)), 900);
    return () => window.clearInterval(t);
  }, [playing]);

  return (
    <div className="rounded-2xl border border-emerald-400/25 bg-gradient-to-b from-emerald-950/30 to-slate-950 p-6">
      <div className="flex flex-wrap gap-2 pb-4">
        <Button type="button" variant="secondary" className="gap-1" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          Pulse calls
        </Button>
        <Button type="button" variant="ghost" onClick={() => { setDepth(0); setPlaying(false); }}>
          Reset
        </Button>
      </div>
      <p className="mb-4 text-sm text-slate-300">Each bar is a stack frame for <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-aurora">factorial(n)</code>. Watch depth grow, then collapse at the base case.</p>
      <div className="flex items-end justify-center gap-2">
        {Array.from({ length: max + 1 }, (_, i) => (
          <motion.div
            key={i}
            animate={{
              height: i <= depth ? 28 + i * 22 : 8,
              opacity: i <= depth ? 1 : 0.25
            }}
            className="w-10 rounded-t-lg bg-gradient-to-t from-emerald-600/80 to-aurora/60"
          />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-400">Teaching visual — pair with your recursion video series.</p>
    </div>
  );
}

/* —— BFS wave on tiny graph —— */
const BFS_ORDER = [0, 1, 2, 3, 4, 5];

function BfsLayersLab() {
  const [wave, setWave] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => setWave((w) => (w < BFS_ORDER.length ? w + 1 : 0)), 700);
    return () => window.clearInterval(t);
  }, [playing]);

  const lit = useCallback((id: number) => BFS_ORDER.slice(0, wave).includes(id), [wave]);

  return (
    <div className="rounded-2xl border border-sky-400/25 bg-gradient-to-b from-sky-950/35 to-slate-950 p-6">
      <div className="flex flex-wrap gap-2 pb-4">
        <Button type="button" variant="secondary" className="gap-1" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
          Wave BFS
        </Button>
        <Button type="button" variant="ghost" onClick={() => { setWave(0); setPlaying(false); }}>
          Reset
        </Button>
      </div>
      <div className="mx-auto grid max-w-sm grid-cols-3 gap-3">
        {BFS_ORDER.map((id) => (
          <motion.div
            key={id}
            animate={{
              scale: lit(id) ? 1.05 : 1,
              boxShadow: lit(id) ? "0 0 24px rgba(56,189,248,0.45)" : "0 0 0 rgba(0,0,0,0)"
            }}
            className={cn(
              "flex aspect-square items-center justify-center rounded-xl border-2 font-mono text-lg font-bold",
              lit(id) ? "border-sky-400 bg-sky-500/25 text-sky-100" : "border-white/10 bg-white/[0.05] text-slate-500"
            )}
          >
            {id}
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-slate-300">Nodes light in visit order — queue pulls the next frontier each wave.</p>
    </div>
  );
}

export function ConceptSimulation({ variant, title, graphCaption, steps, narrative }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-lg font-bold text-cyan-50">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{graphCaption}</p>
      </div>

      {variant === "twoPointer" ? <TwoPointerLab /> : null}
      {variant === "stackQueue" ? <StackQueueLab /> : null}
      {variant === "recursionTree" ? <RecursionTreeLab /> : null}
      {variant === "bfsLayers" ? <BfsLayersLab /> : null}

      {narrative?.length ? (
        <ul className="space-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-4">
          {narrative.map((line) => (
            <li key={line} className="text-sm leading-relaxed text-slate-300">
              · {line}
            </li>
          ))}
        </ul>
      ) : null}

      <ol className="space-y-2 border-t border-white/10 pt-4">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-2 text-sm text-slate-300">
            <span className="font-mono text-xs text-cyan-400/90">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
