import Editor from "@monaco-editor/react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  Code2,
  GraduationCap,
  Sparkles,
  Target
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ConceptSimulation } from "../components/course/ConceptSimulations";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import {
  getConceptBlock,
  PIPELINE_BY_CATEGORY,
  STEP_HEADLINE,
  toYouTubeEmbed,
  type CourseStepKind
} from "../data/courseExperience";
import { dsaModules, quizQuestions, type Category } from "../data/mockData";
import { useAppStore, useCurrentProfile } from "../store/appStore";

const pageMotion = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

function pickQuestionIndices(count: number, seed: string): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h + seed.charCodeAt(i) * (i + 17)) % quizQuestions.length;
  const idxs: number[] = [];
  for (let k = 0; k < count * 4 && idxs.length < count; k++) {
    const j = (h + k * 5) % quizQuestions.length;
    if (!idxs.includes(j)) idxs.push(j);
  }
  while (idxs.length < count) idxs.push(idxs.length % quizQuestions.length);
  return idxs.slice(0, count);
}

function Shell({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <motion.main {...pageMotion} className="mx-auto max-w-7xl px-4 py-8">
      <Badge>{eyebrow}</Badge>
      <h1 className="mt-4 font-display text-3xl font-bold md:text-4xl">{title}</h1>
      <div className="mt-8">{children}</div>
    </motion.main>
  );
}

export function CoursePage() {
  const profile = useCurrentProfile();
  const { category, setCategory, recordCourseStep, recordCodingRun } = useAppStore();
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [codingDone, setCodingDone] = useState(false);
  const [moduleDone, setModuleDone] = useState(false);
  const [wrongTopics, setWrongTopics] = useState<string[]>([]);
  const [lastAccuracy, setLastAccuracy] = useState<number | null>(null);
  const [codeDraft, setCodeDraft] = useState("");
  const [videoLessonIndex, setVideoLessonIndex] = useState(0);
  const [videoPlaybackOk, setVideoPlaybackOk] = useState(false);
  const [videoManualSkip, setVideoManualSkip] = useState(false);

  const pipeline = PIPELINE_BY_CATEGORY[category];
  const currentKind: CourseStepKind | undefined = pipeline[stepIndex];
  const block = useMemo(() => (selectedConcept ? getConceptBlock(selectedConcept) : null), [selectedConcept]);

  const quizIndices = useMemo(() => {
    if (!selectedConcept || !currentKind) return [];
    if (currentKind === "miniQuiz") return pickQuestionIndices(2, `${selectedConcept}-mini`);
    if (currentKind === "quiz") return pickQuestionIndices(4, `${selectedConcept}-mid`);
    if (currentKind === "finalQuiz") return pickQuestionIndices(5, `${selectedConcept}-fin`);
    return [];
  }, [selectedConcept, currentKind]);

  useEffect(() => {
    setQuizAnswers([]);
    setQuizSubmitted(false);
    setCodingDone(false);
  }, [stepIndex, selectedConcept, currentKind]);

  useEffect(() => {
    if (currentKind === "video") {
      setVideoLessonIndex(0);
      setVideoPlaybackOk(false);
      setVideoManualSkip(false);
    }
  }, [currentKind, stepIndex, selectedConcept]);

  useEffect(() => {
    if (!selectedConcept) return;
    setStepIndex(0);
    setModuleDone(false);
    setWrongTopics([]);
    setLastAccuracy(null);
  }, [selectedConcept]);

  useEffect(() => {
    setStepIndex(0);
    setModuleDone(false);
    setLastAccuracy(null);
    setWrongTopics([]);
  }, [category]);

  useEffect(() => {
    if (block?.coding.starter) setCodeDraft(block.coding.starter);
  }, [selectedConcept, block?.coding.starter]);

  const finishQuizStep = useCallback(() => {
    const wrong: string[] = [];
    let correct = 0;
    quizIndices.forEach((qi, i) => {
      const q = quizQuestions[qi];
      if (quizAnswers[i] === q.answer) correct += 1;
      else wrong.push(q.prompt.replace(/\?$/, ""));
    });
    const acc = quizIndices.length ? (correct / quizIndices.length) * 100 : 0;
    setWrongTopics(wrong);
    setLastAccuracy(acc);
    setQuizSubmitted(true);
  }, [quizAnswers, quizIndices]);

  const advance = () => {
    if (stepIndex < pipeline.length - 1) setStepIndex((s) => s + 1);
    else {
      recordCourseStep(selectedConcept!);
      setModuleDone(true);
    }
  };

  const goReviseFromStart = () => {
    setStepIndex(0);
    setModuleDone(false);
    setWrongTopics([]);
    setLastAccuracy(null);
  };

  const goToStep = (idx: number) => {
    setStepIndex(idx);
    setModuleDone(false);
  };

  if (!profile) {
    return (
      <Shell title="DSA Adaptive Course" eyebrow="One complete DSA module">
        <p className="text-slate-400">Sign in to track concept mastery.</p>
      </Shell>
    );
  }

  if (!selectedConcept) {
    return (
      <Shell title="DSA Adaptive Course" eyebrow="One complete DSA module">
        <p className="max-w-2xl text-slate-400">
          Your lane is <span className="font-semibold text-aurora">{category}</span>. First, pick which concept you want to study — materials and steps adapt to beginner, intermediate, or advanced paths.
        </p>
        <div className="mb-6 mt-6 flex flex-wrap gap-2">
          {(["Beginner", "Intermediate", "Advanced"] as Category[]).map((item) => (
            <Button key={item} variant={category === item ? "primary" : "secondary"} onClick={() => setCategory(item)}>
              {item}
            </Button>
          ))}
        </div>
        <h2 className="font-display text-xl font-semibold text-white">Which concept are you studying?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dsaModules.map((mod) => {
            const mastery = profile.conceptMastery[mod.title] ?? 0;
            return (
              <button
                key={mod.title}
                type="button"
                onClick={() => setSelectedConcept(mod.title)}
                className="rounded-xl border border-white/12 bg-white/[0.06] p-5 text-left transition hover:border-aurora/40 hover:bg-white/[0.09]"
              >
                <p className="font-semibold text-white">{mod.title}</p>
                <p className="mt-2 text-xs text-slate-400">{mastery ? mod.stage : "Not started"}</p>
                <div className="mt-3 h-2 rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-aurora to-solar" style={{ width: `${mastery}%` }} />
                </div>
                <p className="mt-2 text-sm text-aurora">{mastery}%</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm text-slate-300">
                  Start <ChevronRight size={16} />
                </span>
              </button>
            );
          })}
        </div>
      </Shell>
    );
  }

  if (moduleDone) {
    return (
      <Shell title="DSA Adaptive Course" eyebrow="One complete DSA module">
        <Card className="max-w-xl border-emerald-400/20">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-center gap-2 text-emerald-200">
              <CheckCircle2 size={28} />
              <h2 className="font-display text-xl font-bold">Module stretch complete</h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Progress for <span className="text-white">{selectedConcept}</span> was saved. Pick another concept or revisit weak steps any time.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => { setSelectedConcept(null); setModuleDone(false); }}>Choose another concept</Button>
              <Button variant="secondary" onClick={() => { setModuleDone(false); setStepIndex(0); }}>
                Study same concept again
              </Button>
            </div>
          </CardContent>
        </Card>
      </Shell>
    );
  }

  const stepTitle = currentKind ? STEP_HEADLINE[currentKind] : "";

  return (
    <Shell title="DSA Adaptive Course" eyebrow="One complete DSA module">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Button variant="ghost" className="gap-2 px-2 text-slate-300" onClick={() => setSelectedConcept(null)}>
          <ArrowLeft size={18} /> Concepts
        </Button>
        <span className="text-slate-500">/</span>
        <span className="font-medium text-white">{selectedConcept}</span>
        <Badge>{category} path</Badge>
      </div>
      <div className="mb-5 flex flex-wrap gap-2">
        {(["Beginner", "Intermediate", "Advanced"] as Category[]).map((item) => (
          <Button key={item} variant={category === item ? "primary" : "secondary"} onClick={() => setCategory(item)}>
            {item}
          </Button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(260px,0.85fr)_1.15fr]">
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Knowledge graph</h2>
            <p className="text-xs text-slate-400">Switch concept anytime.</p>
          </CardHeader>
          <CardContent className="space-y-2">
            {dsaModules.map((mod) => {
              const mastery = profile.conceptMastery[mod.title] ?? 0;
              const active = mod.title === selectedConcept;
              return (
                <button
                  key={mod.title}
                  type="button"
                  onClick={() => setSelectedConcept(mod.title)}
                  className={`w-full rounded-lg border p-4 text-left transition ${active ? "border-aurora/50 bg-aurora/10" : "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-white">{mod.title}</p>
                    <span className="text-sm text-aurora">{mastery}%</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{mastery ? mod.stage : "Not started"}</p>
                  <div className="mt-2 h-1.5 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-aurora/80" style={{ width: `${mastery}%` }} />
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold">
                {stepTitle} <span className="text-slate-500">·</span> <span className="text-aurora">Step {stepIndex + 1}</span> / {pipeline.length}
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {pipeline.map((kind, i) => (
                <span
                  key={`${kind}-${i}`}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium ${i === stepIndex ? "bg-aurora/20 text-aurora" : i < stepIndex ? "bg-white/10 text-slate-400" : "bg-white/5 text-slate-500"}`}
                >
                  {STEP_HEADLINE[kind]}
                </span>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {block && currentKind === "video" ? (
              <>
                {(() => {
                  const lessons = block.videos;
                  const lesson = lessons[videoLessonIndex];
                  const last = videoLessonIndex >= lessons.length - 1;
                  const canAdvanceLesson = videoPlaybackOk || videoManualSkip;
                  return (
                    <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-wide text-slate-500">Video track</p>
                          <p className="mt-1 text-sm text-aurora">
                            Lesson {videoLessonIndex + 1} of {lessons.length}
                          </p>
                          <h3 className="mt-2 font-display text-lg font-bold text-white">{lesson.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-400">{lesson.summary}</p>
                        </div>
                        <span className="rounded-lg bg-white/10 px-3 py-1 text-xs text-slate-300">{lesson.duration}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {lessons.map((lv, i) => (
                          <button
                            key={lv.id}
                            type="button"
                            onClick={() => {
                              setVideoLessonIndex(i);
                              setVideoPlaybackOk(false);
                              setVideoManualSkip(false);
                            }}
                            className={`rounded-full px-3 py-1 text-xs font-medium transition ${i === videoLessonIndex ? "bg-aurora text-slate-950" : i < videoLessonIndex ? "bg-emerald-500/20 text-emerald-200" : "bg-white/10 text-slate-400 hover:bg-white/15"}`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>

                      <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950 shadow-inner">
                        <iframe
                          key={lesson.youtubeUrl}
                          className="aspect-video w-full"
                          src={toYouTubeEmbed(lesson.youtubeUrl)}
                          title={lesson.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          onLoad={() => setVideoPlaybackOk(true)}
                        />
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-500">
                        Video hosted on YouTube — click play to watch inside the course player.
                      </p>

                      <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-slate-400">
                        <input
                          type="checkbox"
                          className="rounded border-white/20 bg-white/10 accent-aurora"
                          checked={videoManualSkip}
                          onChange={(e) => setVideoManualSkip(e.target.checked)}
                        />
                        I watched this lesson offline / cannot stream — allow next
                      </label>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <Button variant="secondary" disabled={videoLessonIndex === 0} onClick={() => { setVideoLessonIndex((i) => i - 1); setVideoPlaybackOk(false); setVideoManualSkip(false); }}>
                          Previous lesson
                        </Button>
                        {!last ? (
                          <Button disabled={!canAdvanceLesson} onClick={() => { setVideoLessonIndex((i) => i + 1); setVideoPlaybackOk(false); setVideoManualSkip(false); }}>
                            Next lesson
                          </Button>
                        ) : (
                          <Button disabled={!canAdvanceLesson} onClick={advance}>
                            Finish videos — go to simulation
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </>
            ) : null}

            {block && currentKind === "simulation" ? (
              <>
                <div className="rounded-xl border border-cyan-400/25 bg-gradient-to-b from-cyan-950/30 to-slate-950/90 p-5 shadow-[0_0_0_1px_rgba(34,211,238,0.08)]">
                  <ConceptSimulation
                    variant={block.simulation.variant}
                    title={block.simulation.title}
                    graphCaption={block.simulation.graphCaption}
                    steps={block.simulation.steps}
                    narrative={block.simulation.narrative}
                  />
                </div>
                <Button onClick={advance}>Simulation complete — continue to notes</Button>
              </>
            ) : null}

            {block && currentKind === "notes" ? (
              <>
                <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-center gap-2 text-aurora">
                    <BookOpen size={20} />
                    <h3 className="font-semibold">Smart notes</h3>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {block.notes.map((line) => (
                      <li key={line} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                        <Circle size={8} className="mt-1.5 shrink-0 fill-aurora/80 text-transparent" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button onClick={advance}>Notes reviewed — continue</Button>
              </>
            ) : null}

            {block && (currentKind === "miniQuiz" || currentKind === "quiz" || currentKind === "finalQuiz") ? (
              <>
                <div className="space-y-4">
                  {quizIndices.map((qi, i) => {
                    const q = quizQuestions[qi];
                    return (
                      <div key={qi} className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
                        <p className="font-medium text-white">
                          {i + 1}. {q.prompt}
                        </p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {q.options.map((opt, oi) => (
                            <button
                              key={opt}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers((prev) => { const n = [...prev]; n[i] = oi; return n; })}
                              className={`rounded-lg border p-3 text-left text-sm transition ${quizAnswers[i] === oi ? "border-aurora bg-aurora/15" : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]"}`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {!quizSubmitted ? (
                  <Button
                    disabled={
                      quizIndices.length === 0 ||
                      quizIndices.some((_, i) => quizAnswers[i] === undefined)
                    }
                    onClick={finishQuizStep}
                  >
                    Submit answers
                  </Button>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-lg border border-white/10 bg-white/[0.06] p-4 text-sm">
                      <p className="font-semibold text-white">Score: {lastAccuracy !== null ? `${Math.round(lastAccuracy)}%` : "—"}</p>
                      {wrongTopics.length ? (
                        <p className="mt-2 text-slate-400">
                          Gaps: {wrongTopics.join(" · ")} — the next step will target these.
                        </p>
                      ) : (
                        <p className="mt-2 text-emerald-200/90">Clean run — you can move forward confidently.</p>
                      )}
                    </div>
                    <Button onClick={advance}>Continue</Button>
                  </div>
                )}
              </>
            ) : null}

            {block && currentKind === "coding" ? (
              <>
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center gap-2 text-aurora">
                    <Code2 size={20} />
                    <h3 className="font-semibold">{block.coding.challenge}</h3>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">{block.coding.testsHint}</p>
                </div>
                <div className="h-[280px] overflow-hidden rounded-lg border border-white/10">
                  <Editor
                    key={`${selectedConcept}-coding`}
                    height="100%"
                    defaultLanguage="javascript"
                    theme="vs-dark"
                    value={codeDraft}
                    onChange={(v) => setCodeDraft(v ?? "")}
                    options={{ minimap: { enabled: false }, fontSize: 13, padding: { top: 12 }, scrollBeyondLastLine: false }}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={() => {
                      recordCodingRun();
                      setCodingDone(true);
                    }}
                  >
                    Run checks (demo)
                  </Button>
                  {codingDone ? (
                    <Button variant="secondary" onClick={advance}>
                      Continue
                    </Button>
                  ) : null}
                </div>
              </>
            ) : null}

            {block && currentKind === "weakReview" ? (
              <>
                <div className="rounded-xl border border-amber-300/25 bg-amber-400/10 p-5">
                  <div className="flex items-center gap-2 text-amber-100">
                    <Target size={22} />
                    <h3 className="font-semibold">AI weak-concept recovery</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {lastAccuracy !== null && lastAccuracy < 70
                      ? "Performance signals gaps. Use a targeted re-explanation, then jump back to the right step, or mark progress when you feel ready."
                      : "Solid attempt — skim the reinforcement bullets anyway, then continue or deepen in the playground."}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {block.reexplain.map((line) => (
                      <li key={line} className="flex gap-2 text-sm text-slate-200">
                        <Sparkles size={16} className="mt-0.5 shrink-0 text-amber-200/90" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Revision shortcuts</p>
                  <div className="flex flex-wrap gap-2">
                    {category === "Beginner" ? (
                      <>
                        <Button variant="secondary" onClick={() => goToStep(0)}>
                          Back to video
                        </Button>
                        <Button variant="secondary" onClick={() => goToStep(1)}>
                          Replay simulation
                        </Button>
                        <Button variant="secondary" onClick={() => goToStep(pipeline.indexOf("miniQuiz"))}>
                          Retry mini quiz
                        </Button>
                      </>
                    ) : null}
                    {category === "Intermediate" ? (
                      <>
                        <Button variant="secondary" onClick={() => goToStep(0)}>
                          Re-open notes
                        </Button>
                        <Button variant="secondary" onClick={() => goToStep(1)}>
                          Coding box again
                        </Button>
                        <Button variant="secondary" onClick={() => goToStep(2)}>
                          Retry quiz
                        </Button>
                      </>
                    ) : null}
                    {category === "Advanced" ? (
                      <>
                        <Button variant="secondary" onClick={() => goToStep(0)}>
                          Coding box again
                        </Button>
                        <Button variant="secondary" onClick={() => goToStep(1)}>
                          Retry quiz
                        </Button>
                      </>
                    ) : null}
                    <Button variant="ghost" onClick={goReviseFromStart}>
                      Restart entire path
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={() => {
                    recordCourseStep(selectedConcept!);
                    setModuleDone(true);
                  }}
                >
                  Mark module progress & finish
                </Button>
              </>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-white/10">
        <CardContent className="flex flex-wrap items-center gap-4 p-4 text-sm text-slate-400">
          <GraduationCap className="text-aurora" size={22} />
          <p>
            <span className="font-medium text-slate-200">Beginner:</span> video → simulation → notes → mini quiz → coding → final quiz → recovery.
            <span className="mx-2 text-slate-600">|</span>
            <span className="font-medium text-slate-200">Intermediate:</span> notes → coding → quiz → recovery.
            <span className="mx-2 text-slate-600">|</span>
            <span className="font-medium text-slate-200">Advanced:</span> coding → quiz → recovery.
          </p>
        </CardContent>
      </Card>
    </Shell>
  );
}
