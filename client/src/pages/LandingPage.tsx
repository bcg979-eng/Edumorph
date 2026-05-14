import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, CheckCircle2, PlayCircle } from "lucide-react";
import { AIParticles } from "../components/AIParticles";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { agents, features, stats } from "../data/mockData";
import { useAppStore } from "../store/appStore";

export function LandingPage() {
  const setPage = useAppStore((state) => state.setPage);

  return (
    <main>
      <section className="relative min-h-[86vh] overflow-hidden bg-radial-grid">
        <AIParticles />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Badge>SDG 4 Quality Education for All</Badge>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-bold leading-tight md:text-7xl">
              EduMorph AI
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              A multi-agent adaptive learning platform that reshapes DSA education around each student's pace, confidence, focus, and retention.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button icon={<ArrowRight size={18} />} onClick={() => setPage("signup")}>Create profile</Button>
              <Button variant="secondary" icon={<PlayCircle size={18} />} onClick={() => setPage("agents")}>Explore agents</Button>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="glass rounded-lg p-4">
                  <p className="text-2xl font-bold text-white">{item.value}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="glass rounded-lg p-4">
            <div className="rounded-lg border border-white/10 bg-ink/60 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Adaptive signal</p>
                  <p className="mt-1 text-3xl font-bold gradient-text">Morphing Path</p>
                </div>
                <BrainCircuit className="text-aurora" size={34} />
              </div>
              <div className="mt-8 space-y-4">
                {["Diagnose capability", "Route to DSA flow", "Repair weak concepts", "Schedule retention"].map((step, index) => (
                  <div key={step} className="flex items-center gap-3 rounded-lg bg-white/[0.06] p-4">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-aurora/18 text-sm font-bold text-aurora">{index + 1}</span>
                    <div className="flex-1">
                      <p className="font-semibold">{step}</p>
                      <div className="mt-2 h-2 rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-aurora via-solar to-plasma" style={{ width: `${72 + index * 6}%` }} />
                      </div>
                    </div>
                    <CheckCircle2 className="text-emerald-300" size={18} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge>Platform engine</Badge>
            <h2 className="mt-3 font-display text-3xl font-bold">Personalized learning that behaves like a product team for every student</h2>
          </div>
          <p className="max-w-xl text-slate-400">Every experience is measurable: mastery, retention, sustainability, focus, and code quality.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="transition hover:-translate-y-1 hover:border-aurora/40">
              <CardContent>
                <feature.icon className="text-aurora" size={28} />
                <h3 className="mt-5 font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="agents" className="border-y border-white/10 bg-white/[0.035] py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Badge>Multi-agent AI showcase</Badge>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <Card key={agent.name}>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-aurora">
                      <agent.icon size={20} />
                    </span>
                    <div>
                      <h3 className="font-semibold">{agent.name}</h3>
                      <p className="text-xs text-slate-400">{agent.tone}</p>
                    </div>
                  </div>
                  <div className="mt-5 h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-aurora" style={{ width: `${agent.signal}%` }} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="sdg" className="mx-auto max-w-7xl px-4 py-16">
        <div className="glass rounded-lg p-8">
          <Badge>SDG 4 contribution</Badge>
          <h2 className="mt-4 font-display text-3xl font-bold">Quality Education for All, tracked in real time</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            EduMorph AI measures accessible learning coverage, digital paper savings, inclusive progress, and learning efficiency so institutions can connect personalization with sustainability impact.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["Adaptive access for mixed skill levels", "Lower paper dependency through digital revision", "Early intervention for weak concepts"].map((item) => (
              <div key={item} className="rounded-lg bg-ink/55 p-4 text-sm text-slate-200">{item}</div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
