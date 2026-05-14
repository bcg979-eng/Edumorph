import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Category } from "../data/mockData";

type Theme = "dark" | "light";
type MentorTone = "Friendly" | "Strict" | "Interview Coach";

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  category: Category | null;
  progress: number;
  weakTopics: string[];
  sustainabilityScore: number;
  revisionStreak: number;
  codingPerformance: number;
  aiInsights: string[];
  learningDna: {
    style: string | null;
    strengths: string[];
    weaknesses: string[];
  };
  learningTimeMinutes: number;
  focusScore: number;
  quizAccuracy: number | null;
  revisionEfficiency: number;
  courseStepsCompleted: number;
  codingRuns: number;
  paperPagesSaved: number;
  accessibleLessonsCompleted: number;
  analyticsSeries: Array<{ day: string; focus: number; quiz: number; coding: number; retention: number }>;
  conceptMastery: Record<string, number>;
  revisionSchedule: Array<{ concept: string; retention: number; due: string; priority: "Low" | "Medium" | "High" }>;
  /** When false, student must complete learner lane selection (or diagnostic quiz). */
  learnerOnboardingComplete?: boolean;
}

interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  profile: StudentProfile;
}

interface AppState {
  authed: boolean;
  currentPage: string;
  theme: Theme;
  category: Category;
  mentorTone: MentorTone;
  users: StoredUser[];
  currentUserId: string | null;
  authError: string | null;
  register: (input: { name: string; email: string; password: string; confirmPassword: string }) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  setPage: (page: string) => void;
  setTheme: (theme: Theme) => void;
  setCategory: (category: Category) => void;
  setMentorTone: (tone: MentorTone) => void;
  recordCourseStep: (concept: string) => void;
  recordQuizResult: (input: { accuracy: number; category: Category; weakTopics: string[]; confidence: number }) => void;
  recordCodingRun: () => void;
  completeRevision: (concept: string) => void;
  updateProfile: (updates: Partial<Pick<StudentProfile, "name" | "category">> & { style?: string }) => void;
  completeLearnerOnboarding: (category: Category) => void;
}

const dayLabel = () => new Intl.DateTimeFormat("en", { weekday: "short" }).format(new Date());

function createEmptyProfile(name: string, email: string): StudentProfile {
  return {
    id: crypto.randomUUID(),
    name,
    email,
    category: null,
    progress: 0,
    weakTopics: [],
    sustainabilityScore: 0,
    revisionStreak: 0,
    codingPerformance: 0,
    aiInsights: [],
    learningDna: {
      style: null,
      strengths: [],
      weaknesses: []
    },
    learningTimeMinutes: 0,
    focusScore: 0,
    quizAccuracy: null,
    revisionEfficiency: 0,
    courseStepsCompleted: 0,
    codingRuns: 0,
    paperPagesSaved: 0,
    accessibleLessonsCompleted: 0,
    analyticsSeries: [],
    conceptMastery: {},
    revisionSchedule: [],
    learnerOnboardingComplete: false
  };
}

export function needsLearnerOnboarding(profile: StudentProfile | null | undefined): boolean {
  if (!profile) return false;
  if (profile.learnerOnboardingComplete === true) return false;
  if (profile.learnerOnboardingComplete === undefined && profile.category != null) return false;
  return true;
}

function updateCurrentProfile(state: AppState, updater: (profile: StudentProfile) => StudentProfile) {
  if (!state.currentUserId) return state.users;
  return state.users.map((user) => (user.id === state.currentUserId ? { ...user, profile: updater(user.profile) } : user));
}

function pushActivity(profile: StudentProfile, patch: Partial<StudentProfile>): StudentProfile {
  const next = { ...profile, ...patch };
  const point = {
    day: dayLabel(),
    focus: next.focusScore,
    quiz: next.quizAccuracy ?? 0,
    coding: next.codingPerformance,
    retention: next.revisionEfficiency
  };
  return {
    ...next,
    analyticsSeries: [...next.analyticsSeries.slice(-5), point]
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      authed: false,
      currentPage: "landing",
      theme: "dark",
      category: "Beginner",
      mentorTone: "Friendly",
      users: [],
      currentUserId: null,
      authError: null,
      register: ({ name, email, password, confirmPassword }) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (!name.trim() || !normalizedEmail || !password) {
          set({ authError: "Name, email, and password are required." });
          return false;
        }
        if (password.length < 6) {
          set({ authError: "Password must be at least 6 characters." });
          return false;
        }
        if (password !== confirmPassword) {
          set({ authError: "Passwords do not match." });
          return false;
        }
        if (get().users.some((user) => user.email === normalizedEmail)) {
          set({ authError: "An account with this email already exists. Please login." });
          return false;
        }
        const profile = createEmptyProfile(name.trim(), normalizedEmail);
        const user: StoredUser = {
          id: profile.id,
          name: profile.name,
          email: normalizedEmail,
          password,
          profile
        };
        set((state) => ({
          users: [...state.users, user],
          currentUserId: user.id,
          authed: true,
          currentPage: "learner-setup",
          category: "Beginner",
          authError: null
        }));
        return true;
      },
      login: (email, password) => {
        const user = get().users.find((candidate) => candidate.email === email.trim().toLowerCase());
        if (!user || user.password !== password) {
          set({ authError: "No signed-up account found for those credentials." });
          return false;
        }
        set({
          authed: true,
          currentUserId: user.id,
          currentPage: needsLearnerOnboarding(user.profile) ? "learner-setup" : "dashboard",
          category: user.profile.category ?? "Beginner",
          authError: null
        });
        return true;
      },
      logout: () => set({ authed: false, currentUserId: null, currentPage: "landing", authError: null }),
      setPage: (currentPage) => set({ currentPage, authError: null }),
      setTheme: (theme) => set({ theme }),
      setCategory: (category) => {
        set((state) => ({
          category,
          users: updateCurrentProfile(state, (profile) => ({ ...profile, category }))
        }));
      },
      setMentorTone: (mentorTone) => set({ mentorTone }),
      recordCourseStep: (concept) => {
        set((state) => ({
          users: updateCurrentProfile(state, (profile) => {
            const mastery = Math.min(100, (profile.conceptMastery[concept] ?? 0) + 12);
            return pushActivity(profile, {
              progress: Math.min(100, profile.progress + 5),
              learningTimeMinutes: profile.learningTimeMinutes + 12,
              focusScore: Math.min(100, profile.focusScore + 8),
              sustainabilityScore: Math.min(100, profile.sustainabilityScore + 4),
              paperPagesSaved: profile.paperPagesSaved + 6,
              accessibleLessonsCompleted: profile.accessibleLessonsCompleted + 1,
              courseStepsCompleted: profile.courseStepsCompleted + 1,
              conceptMastery: { ...profile.conceptMastery, [concept]: mastery },
              aiInsights: [`Completed ${concept}; mastery moved to ${mastery}%.`, ...profile.aiInsights].slice(0, 5)
            });
          })
        }));
      },
      recordQuizResult: ({ accuracy, category, weakTopics, confidence }) => {
        set((state) => ({
          category,
          users: updateCurrentProfile(state, (profile) => {
            const cleanWeakTopics = [...new Set(weakTopics)];
            return pushActivity(profile, {
              learnerOnboardingComplete: true,
              category,
              quizAccuracy: Math.round(accuracy),
              focusScore: Math.min(100, Math.round((profile.focusScore + confidence) / 2)),
              progress: Math.min(100, profile.progress + Math.round(accuracy / 10)),
              weakTopics: cleanWeakTopics,
              learningDna: {
                style: accuracy >= 70 ? "Challenge-led" : "Visual + recovery-first",
                strengths: accuracy >= 70 ? ["Diagnostic recall"] : profile.learningDna.strengths,
                weaknesses: cleanWeakTopics
              },
              revisionSchedule: cleanWeakTopics.map((concept) => ({ concept, retention: Math.max(25, Math.round(accuracy - 20)), due: "Today", priority: "High" as const })),
              aiInsights: [`Diagnostic completed: ${category} path recommended at ${Math.round(accuracy)}% accuracy.`, ...profile.aiInsights].slice(0, 5)
            });
          })
        }));
      },
      recordCodingRun: () => {
        set((state) => ({
          users: updateCurrentProfile(state, (profile) => {
            const performance = Math.min(100, profile.codingPerformance + 18);
            return pushActivity(profile, {
              codingRuns: profile.codingRuns + 1,
              codingPerformance: performance,
              progress: Math.min(100, profile.progress + 6),
              learningTimeMinutes: profile.learningTimeMinutes + 18,
              sustainabilityScore: Math.min(100, profile.sustainabilityScore + 3),
              aiInsights: [`Coding run ${profile.codingRuns + 1}: tests executed and performance moved to ${performance}%.`, ...profile.aiInsights].slice(0, 5)
            });
          })
        }));
      },
      completeRevision: (concept) => {
        set((state) => ({
          users: updateCurrentProfile(state, (profile) => pushActivity(profile, {
            revisionStreak: profile.revisionStreak + 1,
            revisionEfficiency: Math.min(100, profile.revisionEfficiency + 16),
            progress: Math.min(100, profile.progress + 4),
            revisionSchedule: profile.revisionSchedule.filter((item) => item.concept !== concept),
            aiInsights: [`Revision completed for ${concept}; next review will be spaced later.`, ...profile.aiInsights].slice(0, 5)
          }))
        }));
      },
      updateProfile: (updates) => {
        set((state) => ({
          users: updateCurrentProfile(state, (profile) => ({
            ...profile,
            name: updates.name ?? profile.name,
            category: updates.category ?? profile.category,
            learningDna: { ...profile.learningDna, style: updates.style ?? profile.learningDna.style }
          }))
        }));
      },
      completeLearnerOnboarding: (category) => {
        set((state) => ({
          category,
          currentPage: "dashboard",
          users: updateCurrentProfile(state, (profile) => ({
            ...profile,
            category,
            learnerOnboardingComplete: true,
            aiInsights: [`Learning lane: ${category} — adaptive flow is now tuned to your level.`, ...profile.aiInsights].slice(0, 5)
          }))
        }));
      }
    }),
    {
      name: "edumorph-ai-auth"
    }
  )
);

export function useCurrentProfile() {
  return useAppStore((state) => state.users.find((user) => user.id === state.currentUserId)?.profile ?? null);
}
