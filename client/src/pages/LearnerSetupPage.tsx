import { motion } from "framer-motion";
import {
  Brain,
  Gauge,
  GraduationCap,
  HelpCircle,
  Layers,
  Rocket,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import type { Category } from "../data/mockData";
import { cn } from "../lib/utils";
import { useAppStore } from "../store/appStore";

const pageMotion = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

function FlowSteps({ steps, accentDot }: { steps: string[]; accentDot: string }) {
  return (
    <ol className="mt-2 space-y-2">
      {steps.map((label, i) => (
        <li key={label} className="flex gap-2.5 text-sm leading-snug text-slate-300">
          <span className={cn("mt-2 h-1.5 w-1.5 shrink-0 rounded-full", accentDot)} />
          <span>
            <span className="font-mono text-[11px] text-slate-500">{String(i + 1).padStart(2, "0")}</span> {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

function FeatureList({ items, icon: Icon, iconClass }: { items: string[]; icon: LucideIcon; iconClass: string }) {
  return (
    <ul className="mt-2 space-y-2">
      {items.map((f) => (
        <li key={f} className="flex gap-2 text-sm leading-snug text-slate-300">
          <Icon size={16} className={cn("mt-0.5 shrink-0", iconClass)} />
          {f}
        </li>
      ))}
    </ul>
  );
}

const laneCtaEmerald =
  "border-0 bg-emerald-500 text-slate-950 shadow-[0_0_28px_-10px_rgba(52,211,153,0.65)] hover:bg-emerald-400 hover:text-slate-950 focus:ring-emerald-300/80";
const laneCtaCyan =
  "border-0 bg-cyan-500 text-slate-950 shadow-[0_0_28px_-10px_rgba(6,182,212,0.55)] hover:bg-cyan-400 hover:text-slate-950 focus:ring-cyan-300/80";
const laneCtaFuchsia =
  "border-0 bg-fuchsia-600 text-white shadow-[0_0_28px_-10px_rgba(192,38,211,0.5)] hover:bg-fuchsia-500 hover:text-white focus:ring-fuchsia-300/80";

function LaneCard({
  borderClass,
  iconBgClass,
  titleClass,
  icon,
  title,
  hook,
  buttonLabel,
  buttonVariant = "primary",
  buttonClassName,
  onAction,
  detailsLabel,
  children
}: {
  borderClass: string;
  iconBgClass: string;
  titleClass: string;
  icon: ReactNode;
  title: string;
  hook: string;
  buttonLabel: string;
  buttonVariant?: "primary" | "secondary" | "ghost";
  buttonClassName?: string;
  onAction: () => void;
  detailsLabel: string;
  children: ReactNode;
}) {
  return (
    <Card
      className={cn(
        "flex h-full min-h-[26rem] flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_18px_48px_-24px_rgba(0,0,0,0.65)]",
        borderClass
      )}
    >
      {/* Top band: identity + CTA aligned across all lanes */}
      <div className="shrink-0 border-b border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent px-5 pb-5 pt-5">
        <div className="flex gap-3">
          <div className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-xl shadow-inner", iconBgClass)}>{icon}</div>
          <div className="min-w-0 flex-1">
            <h2 className={cn("font-display text-lg font-bold leading-tight tracking-tight", titleClass)}>{title}</h2>
            <p className="mt-2 min-h-[2.75rem] text-sm leading-snug text-slate-400">{hook}</p>
          </div>
        </div>
        <Button variant={buttonVariant} className={cn("mt-4 w-full font-semibold", buttonClassName)} onClick={onAction}>
          {buttonLabel}
        </Button>
      </div>

      {/* Details: flow, features, extra copy */}
      <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">{detailsLabel}</p>
        <div className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1">{children}</div>
      </div>
    </Card>
  );
}

const beginnerFlow = [
  "Video explanation",
  "Visual simulation / graph animation",
  "Simple notes",
  "Mini quiz",
  "Coding playground",
  "Final quiz",
  "Weak concept detection",
  "Automatic revision recommendation"
];

const beginnerFeatures = [
  "AI explains in simple language",
  "Concept-by-concept learning",
  "Gamified encouragement",
  "Slow-paced adaptive learning"
];

const averageFlow = ["Smart notes", "Practice problems", "Coding playground", "Quiz", "Weak area detection", "Targeted re-explanation"];

const averageFeatures = ["Medium difficulty", "Faster progression", "Concept optimization"];

const advancedFlow = [
  "Direct coding challenges",
  "Competitive problems",
  "Timed quizzes",
  "Optimization challenges",
  "Advanced concepts"
];

const advancedFeatures = [
  "AI gives harder problems",
  "Real interview-style DSA questions",
  "Competitive coding mode",
  "Minimal theory"
];

export function LearnerSetupPage() {
  const completeLearnerOnboarding = useAppStore((s) => s.completeLearnerOnboarding);
  const setPage = useAppStore((s) => s.setPage);

  const pickLevel = (category: Category) => {
    completeLearnerOnboarding(category);
  };

  const goClassificationQuiz = () => {
    setPage("quiz");
  };

  return (
    <motion.main {...pageMotion} className="mx-auto max-w-7xl px-4 py-8">
      <Badge>Student categories</Badge>
      <h1 className="mt-4 max-w-4xl font-display text-3xl font-bold md:text-4xl">Choose your learning lane</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-400">
        Right after you sign in, EduMorph AI routes you through the path that matches how you learn. Pick beginner, average / intermediate, or advanced—or use the smart classification block below when you are unsure.
      </p>

      <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3 md:items-stretch">
        <LaneCard
          borderClass="border-emerald-400/25"
          iconBgClass="bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/25"
          titleClass="text-emerald-100"
          icon={<GraduationCap size={24} />}
          title="Weak / beginner"
          hook="Foundations first: visuals, notes, then guided code."
          buttonLabel="I am a beginner"
          buttonVariant="primary"
          buttonClassName={laneCtaEmerald}
          onAction={() => pickLevel("Beginner")}
          detailsLabel="Learning flow & features"
        >
          <div>
            <p className="text-xs font-medium text-slate-400">Flow</p>
            <FlowSteps steps={beginnerFlow} accentDot="bg-emerald-400/90" />
          </div>
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-slate-400">Special features</p>
            <FeatureList items={beginnerFeatures} icon={Sparkles} iconClass="text-emerald-300/90" />
          </div>
        </LaneCard>

        <LaneCard
          borderClass="border-cyan-400/25"
          iconBgClass="bg-cyan-500/15 text-cyan-100 ring-1 ring-cyan-400/25"
          titleClass="text-cyan-50"
          icon={<Layers size={24} />}
          title="Average / intermediate"
          hook="Balanced pace: smart notes, practice, then quizzes and targeted re-explanation."
          buttonLabel="I am average / intermediate"
          buttonVariant="primary"
          buttonClassName={laneCtaCyan}
          onAction={() => pickLevel("Intermediate")}
          detailsLabel="Learning flow & features"
        >
          <div>
            <p className="text-xs font-medium text-slate-400">Flow</p>
            <FlowSteps steps={averageFlow} accentDot="bg-cyan-400/90" />
          </div>
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-slate-400">Features</p>
            <FeatureList items={averageFeatures} icon={Gauge} iconClass="text-cyan-300/90" />
          </div>
        </LaneCard>

        <LaneCard
          borderClass="border-fuchsia-400/25"
          iconBgClass="bg-fuchsia-500/15 text-fuchsia-100 ring-1 ring-fuchsia-400/25"
          titleClass="text-fuchsia-50"
          icon={<Rocket size={24} />}
          title="Advanced / fast"
          hook="Challenges, timed drills, and interview-grade DSA."
          buttonLabel="I am advanced"
          buttonVariant="primary"
          buttonClassName={laneCtaFuchsia}
          onAction={() => pickLevel("Advanced")}
          detailsLabel="Learning flow & features"
        >
          <div>
            <p className="text-xs font-medium text-slate-400">Flow</p>
            <FlowSteps steps={advancedFlow} accentDot="bg-fuchsia-400/90" />
          </div>
          <div className="mt-5 border-t border-white/10 pt-4">
            <p className="text-xs font-medium text-slate-400">Features</p>
            <FeatureList items={advancedFeatures} icon={Trophy} iconClass="text-fuchsia-300/90" />
          </div>
        </LaneCard>
      </div>

      <Card className="mx-auto mt-10 max-w-5xl overflow-hidden border-white/15">
        <div className="border-b border-white/10 bg-gradient-to-r from-white/[0.05] to-transparent px-5 py-6 text-center lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 text-aurora">
              <HelpCircle size={22} />
              <h2 className="font-display text-lg font-bold text-white md:text-xl">Confused? Smart classification quiz</h2>
            </div>
            <Badge>10 questions · AI demo signal</Badge>
          </div>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
            If you are not sure where you sit, take the diagnostic. The tutor mesh analyzes accuracy, speed, confidence, and problem-solving approach, then places you on beginner, average / intermediate, or advanced.
          </p>
          <div className="mx-auto mt-6 flex max-w-md flex-col items-center gap-2">
            <Button className="w-full font-semibold" onClick={goClassificationQuiz}>
              Start classification
            </Button>
            <p className="text-xs text-slate-500">Saving your result unlocks the full app with a recommended lane.</p>
          </div>
        </div>
        <CardContent className="px-5 py-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Signals we combine</p>
          <div className="mx-auto mt-4 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, label: "Accuracy", body: "Right/wrong and concept gaps" },
              { icon: Timer, label: "Speed", body: "Time-to-answer heuristics" },
              { icon: Brain, label: "Confidence", body: "Self-reported certainty slider" },
              { icon: Zap, label: "Approach", body: "Pattern choices across topics" }
            ].map(({ icon: Icon, label, body }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/15 hover:bg-white/[0.06]">
                <Icon className="text-aurora" size={20} />
                <p className="mt-2 font-semibold text-white">{label}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.main>
  );
}
