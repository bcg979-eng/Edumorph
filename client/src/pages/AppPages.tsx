import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";
import { Activity, Bot, Brain, CalendarClock, CheckCircle2, Code2, Gauge, GraduationCap, Leaf, LineChart as LineChartIcon, Play, Settings, ShieldCheck, Target, Timer, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { MetricCard } from "../components/MetricCard";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { agents, dsaModules, quizQuestions, type Category } from "../data/mockData";
import { percent } from "../lib/utils";
import { useAppStore, useCurrentProfile, needsLearnerOnboarding } from "../store/appStore";

export { CoursePage } from "./CoursePage";

const pageMotion = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

function Shell({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <motion.main {...pageMotion} className="mx-auto max-w-7xl px-4 py-8">
      <Badge>{eyebrow}</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">{title}</h1>
      <div className="mt-8">{children}</div>
    </motion.main>
  );
}

function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-dashed border-white/15 bg-white/[0.035] p-6 text-center">
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
    </div>
  );
}

const emptyChart = [{ day: "Start", focus: 0, quiz: 0, coding: 0, retention: 0 }];

export function StudentDashboard() {
  const profile = useCurrentProfile();
  if (!profile) return <Shell title="Create an account to begin" eyebrow="Student cockpit"><EmptyState title="No active profile" body="Signup first, then your activity will create the learning profile." /></Shell>;
  const chartData = profile.analyticsSeries.length ? profile.analyticsSeries : emptyChart;

  return (
    <Shell title={`Welcome back, ${profile.name}`} eyebrow="Student cockpit">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Learning progress" value={percent(profile.progress)} icon={Gauge} detail={profile.category ? `${profile.category} DSA path` : "Not categorized yet"} />
        <MetricCard label="Revision streak" value={`${profile.revisionStreak} days`} icon={CalendarClock} detail="Starts after revision activity" />
        <MetricCard label="Coding performance" value={percent(profile.codingPerformance)} icon={Code2} detail={`${profile.codingRuns} code runs`} />
        <MetricCard label="Sustainability score" value={percent(profile.sustainabilityScore)} icon={Leaf} detail={`${profile.paperPagesSaved} paper pages saved`} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader><h2 className="font-semibold">Concept mastery graph</h2></CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs><linearGradient id="retention" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#4df2d7" stopOpacity={0.55} /><stop offset="95%" stopColor="#4df2d7" stopOpacity={0.02} /></linearGradient></defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="day" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.15)" }} />
                <Area type="monotone" dataKey="retention" stroke="#4df2d7" fill="url(#retention)" />
                <Line type="monotone" dataKey="coding" stroke="#f8d66d" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><h2 className="font-semibold">AI learning insights</h2></CardHeader>
          <CardContent className="space-y-3">
            {profile.aiInsights.length ? profile.aiInsights.map((insight) => (
              <div key={insight} className="rounded-lg bg-white/[0.06] p-4 text-sm leading-6 text-slate-300">{insight}</div>
            )) : <EmptyState title="No AI insights yet" body="Complete a quiz, course step, coding run, or revision to generate personalized insights." />}
          </CardContent>
        </Card>
      </div>
    </Shell>
  );
}

export function QuizPage() {
  const profile = useCurrentProfile();
  const recordQuizResult = useAppStore((state) => state.recordQuizResult);
  const setPage = useAppStore((state) => state.setPage);
  const wasOnboarding = needsLearnerOnboarding(profile);
  const [answers, setAnswers] = useState<number[]>([]);
  const [confidence, setConfidence] = useState(0);
  const answeredCount = quizQuestions.filter((_, index) => answers[index] !== undefined).length;
  const correctCount = quizQuestions.filter((question, index) => answers[index] === question.answer).length;
  const allAnswered = answeredCount === quizQuestions.length;
  const runningAccuracy = answeredCount ? correctCount / answeredCount : 0;
  const finalAccuracyRatio = correctCount / quizQuestions.length;
  const category: Category =
    !allAnswered
      ? "Beginner"
      : finalAccuracyRatio > 0.78 && confidence > 70
        ? "Advanced"
        : finalAccuracyRatio > 0.46
          ? "Intermediate"
          : "Beginner";
  const weakTopics = quizQuestions.map((question, index) => (answers[index] !== undefined && answers[index] !== question.answer ? question.prompt.replace("?", "") : null)).filter(Boolean) as string[];

  return (
    <Shell title="10-Question Smart Classification Quiz" eyebrow="Confused students · AI diagnostic">
      <div className="grid gap-4 lg:grid-cols-[1fr_0.75fr]">
        <Card>
          <CardContent className="space-y-5">
            {quizQuestions.map((question, index) => (
              <div key={question.prompt} className="rounded-lg bg-white/[0.055] p-4">
                <p className="font-semibold">{index + 1}. {question.prompt}</p>
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <button key={option} onClick={() => setAnswers((current) => { const next = [...current]; next[index] = optionIndex; return next; })} className={`rounded-lg border p-3 text-left text-sm transition ${answers[index] === optionIndex ? "border-aurora bg-aurora/15" : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"}`}>{option}</button>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><h2 className="font-semibold">AI categorization</h2></CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-slate-400">
              The mesh scores accuracy, response coverage, your confidence slider, and option patterns to recommend beginner, intermediate, or advanced—ideal for live demos.
            </p>
            <label className="mt-4 block text-sm text-slate-300">Confidence level: {confidence}%</label>
            <input className="mt-3 w-full accent-cyan-300" min="0" max="100" value={confidence} onChange={(event) => setConfidence(Number(event.target.value))} type="range" />
            <div className="mt-6 grid gap-3">
              <MetricCard label="Accuracy" value={answeredCount ? percent(runningAccuracy * 100) : "Null"} icon={Target} />
              <MetricCard label="Speed analysis" value={allAnswered ? "Complete" : answeredCount ? "In progress" : "Null"} icon={Timer} />
              <MetricCard label="Recommended level" value={allAnswered ? category : "Null"} icon={Brain} />
            </div>
            <Button
              className="mt-5 w-full"
              disabled={!allAnswered}
              onClick={() => {
                recordQuizResult({ accuracy: finalAccuracyRatio * 100, category, weakTopics, confidence });
                if (wasOnboarding) setPage("dashboard");
              }}
            >
              Save diagnostic result
            </Button>
          </CardContent>
        </Card>
      </div>
    </Shell>
  );
}

export function CodingPlayground() {
  const profile = useCurrentProfile();
  const recordCodingRun = useAppStore((state) => state.recordCodingRun);
  const [code, setCode] = useState("function twoSum(nums, target) {\n  // Write your solution here\n  return [];\n}");
  const hints = useMemo(() => profile?.codingRuns ? ["Time complexity: O(n), space complexity: O(n).", "AI hint: explain your hash-map invariant before coding.", "Optimization: compare with a two-pointer variant for sorted input."] : [], [profile?.codingRuns]);

  return (
    <Shell title="AI Coding Playground" eyebrow="Monaco editor and AI feedback">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <CardHeader><div className="flex items-center justify-between gap-3"><h2 className="font-semibold">Two Sum Challenge</h2><Button icon={<Play size={17} />} onClick={recordCodingRun}>Run tests</Button></div></CardHeader>
          <CardContent className="h-[520px] p-0"><Editor height="100%" defaultLanguage="javascript" theme="vs-dark" value={code} onChange={(value) => setCode(value ?? "")} options={{ minimap: { enabled: false }, fontSize: 14, padding: { top: 18 }, scrollBeyondLastLine: false }} /></CardContent>
        </Card>
        <Card>
          <CardHeader><h2 className="font-semibold">AI debugging and tests</h2></CardHeader>
          <CardContent className="space-y-3">
            {(profile?.codingRuns ? ["[2,7,11,15], 9 -> pending", "[3,2,4], 6 -> pending", "[3,3], 6 -> pending"] : []).map((test) => <div key={test} className="flex items-center gap-3 rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-100"><CheckCircle2 size={17} /> {test}</div>)}
            {hints.map((hint) => <div key={hint} className="rounded-lg bg-white/[0.06] p-4 text-sm leading-6 text-slate-300">{hint}</div>)}
            {!profile?.codingRuns ? <EmptyState title="No code runs yet" body="Click Run tests to create your first coding-performance record." /> : null}
          </CardContent>
        </Card>
      </div>
    </Shell>
  );
}

export function RevisionPlanner() {
  const profile = useCurrentProfile();
  const completeRevision = useAppStore((state) => state.completeRevision);
  const schedule = profile?.revisionSchedule ?? [];
  return (
    <Shell title="Forgetting Curve Revision Planner" eyebrow="Retention intelligence">
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <Card>
          <CardHeader><h2 className="font-semibold">Revision queue</h2></CardHeader>
          <CardContent className="space-y-3">
            {schedule.length ? schedule.map((item) => (
              <div key={item.concept} className="grid gap-3 rounded-lg bg-white/[0.055] p-4 md:grid-cols-[1fr_auto] md:items-center">
                <div><p className="font-semibold">{item.concept}</p><p className="text-sm text-slate-400">Due {item.due} - {item.priority} priority</p><Button className="mt-3" variant="secondary" onClick={() => completeRevision(item.concept)}>Mark revised</Button></div>
                <div className="w-full md:w-40"><p className="text-right text-sm text-aurora">{item.retention}% retained</p><div className="mt-2 h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-aurora" style={{ width: `${item.retention}%` }} /></div></div>
              </div>
            )) : <EmptyState title="No revision items yet" body="Take the diagnostic quiz or miss concepts to generate personalized spaced-repetition reminders." />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><h2 className="font-semibold">Smart recommendation</h2></CardHeader>
          <CardContent className="space-y-4 text-sm leading-6 text-slate-300">{schedule.length ? <><p>Start with {schedule[0].concept}; it has the most urgent retention signal in your queue.</p><p>Completing revisions updates streak, retention efficiency, progress, and AI insights immediately.</p></> : <p>No recommendation yet. Your forgetting-curve model starts once quiz or course activity creates weak-topic evidence.</p>}</CardContent>
        </Card>
      </div>
    </Shell>
  );
}

export function AnalyticsDashboard() {
  const profile = useCurrentProfile();
  const chartData = profile?.analyticsSeries.length ? profile.analyticsSeries : emptyChart;
  const masteryData = dsaModules.map((module) => ({ title: module.title, mastery: profile?.conceptMastery[module.title] ?? 0 }));
  return (
    <Shell title="Learning Behavior Dashboard" eyebrow="Professional analytics">
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Learning time" value={`${Math.round((profile?.learningTimeMinutes ?? 0) / 60)}h`} icon={Activity} />
        <MetricCard label="Focus score" value={percent(profile?.focusScore ?? 0)} icon={Gauge} />
        <MetricCard label="Quiz accuracy" value={profile?.quizAccuracy === null || !profile ? "Null" : percent(profile.quizAccuracy)} icon={Target} />
        <MetricCard label="Revision efficiency" value={percent(profile?.revisionEfficiency ?? 0)} icon={LineChartIcon} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card><CardContent className="h-80"><ResponsiveContainer><LineChart data={chartData}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="day" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.15)" }} /><Line dataKey="focus" stroke="#4df2d7" strokeWidth={3} /><Line dataKey="quiz" stroke="#f8d66d" strokeWidth={3} /><Line dataKey="coding" stroke="#f45bff" strokeWidth={3} /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><CardContent className="h-80"><ResponsiveContainer><BarChart data={masteryData}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="title" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.15)" }} /><Bar dataKey="mastery" fill="#4df2d7" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
    </Shell>
  );
}

export function SDGDashboard() {
  const profile = useCurrentProfile();
  return (
    <Shell title="SDG 4 Contribution Dashboard" eyebrow="Quality Education for All">
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Paper saved" value={`${profile?.paperPagesSaved ?? 0} pages`} icon={Leaf} />
        <MetricCard label="Accessible lessons" value={`${profile?.accessibleLessonsCompleted ?? 0}`} icon={Users} />
        <MetricCard label="Efficiency gain" value={percent(profile?.sustainabilityScore ?? 0)} icon={Activity} />
        <MetricCard label="Inclusive progress" value={profile?.courseStepsCompleted ? "Active" : "Null"} icon={GraduationCap} />
      </div>
      <Card className="mt-4"><CardContent className="grid gap-4 md:grid-cols-3">{["Inclusive education indicators", "Digital paper-saving tracker", "Learning efficiency metrics"].map((item) => <div key={item} className="rounded-lg bg-white/[0.06] p-5"><Leaf className="text-aurora" /><p className="mt-4 font-semibold">{item}</p><p className="mt-2 text-sm leading-6 text-slate-400">Updated from your own learning activity.</p></div>)}</CardContent></Card>
    </Shell>
  );
}

export function MentorPage() {
  const { mentorTone, setMentorTone } = useAppStore();
  return (
    <Shell title="AI Mentor Personalities" eyebrow="Adaptive coaching">
      <div className="mb-5 flex flex-wrap gap-2">{(["Friendly", "Strict", "Interview Coach"] as const).map((tone) => <Button key={tone} variant={mentorTone === tone ? "primary" : "secondary"} onClick={() => setMentorTone(tone)}>{tone}</Button>)}</div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{agents.map((agent) => <Card key={agent.name}><CardContent><Bot className="text-aurora" /><h3 className="mt-4 font-semibold">{agent.name}</h3><p className="mt-2 text-sm text-slate-400">{mentorTone} mode - {agent.tone}</p></CardContent></Card>)}</div>
    </Shell>
  );
}

export function ProfileSettings() {
  const profile = useCurrentProfile();
  const updateProfile = useAppStore((state) => state.updateProfile);
  if (!profile) return <Shell title="Profile Settings" eyebrow="Secure student profile"><EmptyState title="No profile" body="Signup to create an editable profile." /></Shell>;
  return (
    <Shell title="Profile Settings" eyebrow="Secure student profile">
      <Card>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <label className="block"><span className="text-sm text-slate-400">Name</span><input className="mt-2 w-full rounded-lg border border-white/12 bg-white/[0.07] px-3 py-3 outline-none focus:border-aurora" value={profile.name} onChange={(event) => updateProfile({ name: event.target.value })} /></label>
          <label className="block"><span className="text-sm text-slate-400">Learning style</span><input className="mt-2 w-full rounded-lg border border-white/12 bg-white/[0.07] px-3 py-3 outline-none focus:border-aurora" value={profile.learningDna.style ?? ""} onChange={(event) => updateProfile({ style: event.target.value })} placeholder="Null until known" /></label>
          {[["Email", profile.email], ["Learning category", profile.category ?? "Null"], ["Weak topics", profile.weakTopics.join(", ") || "Null"], ["Sustainability score", percent(profile.sustainabilityScore)], ["Coding performance", percent(profile.codingPerformance)]].map(([label, value]) => <label key={label} className="block"><span className="text-sm text-slate-400">{label}</span><input className="mt-2 w-full rounded-lg border border-white/12 bg-white/[0.07] px-3 py-3 outline-none" value={value} readOnly /></label>)}
        </CardContent>
      </Card>
    </Shell>
  );
}

export function AdminDashboard() {
  const users = useAppStore((state) => state.users);
  const active = users.length;
  const avgProgress = active ? Math.round(users.reduce((sum, user) => sum + user.profile.progress, 0) / active) : 0;
  const aiInsights = users.reduce((sum, user) => sum + user.profile.aiInsights.length, 0);
  const pagesSaved = users.reduce((sum, user) => sum + user.profile.paperPagesSaved, 0);
  return (
    <Shell title="Admin Command Center" eyebrow="Institution analytics">
      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Signed-up students" value={active} icon={Users} />
        <MetricCard label="Average progress" value={percent(avgProgress)} icon={GraduationCap} />
        <MetricCard label="AI insight events" value={aiInsights} icon={ShieldCheck} />
        <MetricCard label="Paper pages saved" value={pagesSaved} icon={Leaf} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">{["Student analytics", "Course management", "AI performance reports"].map((item) => <Card key={item}><CardContent><Settings className="text-aurora" /><h3 className="mt-4 font-semibold">{item}</h3><p className="mt-2 text-sm leading-6 text-slate-400">Live admin values are calculated from signed-up user activity.</p></CardContent></Card>)}</div>
    </Shell>
  );
}
