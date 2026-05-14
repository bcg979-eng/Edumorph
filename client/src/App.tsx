import { Nav } from "./components/Nav";
import { LoginPage, SignupPage } from "./pages/AuthPage";
import {
  AdminDashboard,
  AnalyticsDashboard,
  CodingPlayground,
  CoursePage,
  MentorPage,
  ProfileSettings,
  QuizPage,
  RevisionPlanner,
  SDGDashboard,
  StudentDashboard
} from "./pages/AppPages";
import { LandingPage } from "./pages/LandingPage";
import { LearnerSetupPage } from "./pages/LearnerSetupPage";
import { useAppStore, needsLearnerOnboarding } from "./store/appStore";

const pageMap = {
  dashboard: <StudentDashboard />,
  course: <CoursePage />,
  playground: <CodingPlayground />,
  quiz: <QuizPage />,
  revision: <RevisionPlanner />,
  analytics: <AnalyticsDashboard />,
  "sdg-dashboard": <SDGDashboard />,
  mentor: <MentorPage />,
  profile: <ProfileSettings />,
  admin: <AdminDashboard />,
  login: <LoginPage />,
  signup: <SignupPage />,
  features: <LandingPage />,
  agents: <LandingPage />,
  sdg: <LandingPage />,
  landing: <LandingPage />,
  "learner-setup": <LearnerSetupPage />
};

export default function App() {
  const { currentPage, theme, authed, users, currentUserId } = useAppStore();
  const profile = users.find((user) => user.id === currentUserId)?.profile ?? null;
  const protectedPages = [
    "dashboard",
    "course",
    "playground",
    "quiz",
    "revision",
    "analytics",
    "sdg-dashboard",
    "mentor",
    "profile",
    "admin",
    "learner-setup"
  ];
  const onboarding = authed && needsLearnerOnboarding(profile);
  const allowedDuringOnboarding = ["learner-setup", "quiz"];

  let page = currentPage;
  if (!authed && protectedPages.includes(page)) page = "login";
  if (authed && onboarding && !allowedDuringOnboarding.includes(page)) page = "learner-setup";

  return (
    <div className={`${theme} min-h-screen bg-ink text-slate-50`}>
      <div className="fixed inset-0 -z-10 bg-radial-grid" />
      <Nav />
      {pageMap[page as keyof typeof pageMap] ?? <LandingPage />}
    </div>
  );
}
