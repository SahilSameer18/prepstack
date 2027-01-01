import { createBrowserRouter, Navigate } from "react-router-dom";
import { lazy } from "react";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RouteSeo from "./seo/Seo";

// Lazy Loaded Routes
const Sheets = lazy(() => import("./pages/DsaSheets/Sheets"));
const SheetsDetail = lazy(() => import("./pages/DsaSheets/SheetsDetail"));
const Notes = lazy(() => import("./pages/csNotes/Notes"));
const NotesDetail = lazy(() => import("./pages/csNotes/NotesDetail"));
const Roadmap = lazy(() => import("./pages/roadmaps/Roadmap"));
const RoadmapDetail = lazy(() => import("./pages/roadmaps/RoadmapDetail"));
// Legacy preview links redirect to the public canonical roadmap pages.
const RoadmapPreviewDetail = lazy(
  () => import("./pages/roadmaps/RoadmapPreviewDetail"),
);
const AIProjectIdeas = lazy(() => import("./pages/project/AIProjectIdeas"));
const Analyzer = lazy(() => import("./pages/analyzer/Analyzer"));
const AnalyzerReport = lazy(() => import("./pages/analyzer/AnalyzerReport"));
const Resume = lazy(() => import("./pages/Resume"));
const Behavioral = lazy(() => import("./pages/Behavioral"));
const UnifiedDashboard = lazy(
  () => import("./pages/Dashboard/UnifiedDashboard"),
);
const Profile = lazy(() => import("./pages/Profile/Profile"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsOfUse = lazy(() => import("./pages/legal/TermsOfUse"));
const MyPlan = lazy(() => import("./pages/MyPlan"));
const MyPlanStudy = lazy(() => import("./pages/MyPlanStudy"));

// Published reading and manual practice require no account. Saving remains separate.
const ThinkingLayout = lazy(() => import("./pages/dsaThinking/ThinkingLayout"));
const ThinkingIndex = lazy(() => import("./pages/dsaThinking/ThinkingIndex"));
const ThinkingGuide = lazy(() => import("./pages/dsaThinking/ThinkingGuide"));
const ThinkingPractice = lazy(
  () => import("./pages/dsaThinking/ThinkingPractice"),
);
const ThinkingPracticeSets = lazy(
  () => import("./pages/dsaThinking/ThinkingPracticeSets"),
);
const ThinkingStart = lazy(() => import('./pages/dsaThinking/ThinkingStart'));
const ThinkingProgress = lazy(() => import('./pages/dsaThinking/ThinkingProgress'));
const thinkingRoutes = [
  {
    element: <ThinkingLayout />,
    children: [
      { path: "/dsa/thinking", element: <ThinkingIndex /> },
      { path: "/dsa/thinking/start", element: <ThinkingStart /> },
      { path: "/dsa/thinking/progress", element: <ThinkingProgress /> },
      { path: "/dsa/thinking/:patternId", element: <ThinkingGuide /> },
      { path: "/dsa/practice/:taskId", element: <ThinkingPractice /> },
      { path: "/dsa/practice", element: <ThinkingPracticeSets /> },
    ],
  },
];

const LldLayout = lazy(() => import("./pages/lld/LldLayout"));
const LldOverview = lazy(() => import("./pages/lld/LldOverview"));
const LldCatalog = lazy(() => import("./pages/lld/LldCatalog"));
const LldGuide = lazy(() => import("./pages/lld/LldGuide"));
const LldParkingSample = lazy(() => import("./pages/lld/LldParkingSample"));
const LldCase = lazy(() => import("./pages/lld/LldCase"));
const LldAssignment = lazy(() => import("./pages/lld/LldAssignment"));
const lldRoutes = [
  {
    element: <LldLayout />,
    children: [
      { path: "/lld", element: <LldOverview /> },
      {
        path: "/lld/guides",
        element: <LldCatalog key="guides" kind="guides" />,
      },
      { path: "/lld/guides/:slug", element: <LldGuide /> },
      { path: "/lld/cases", element: <LldCatalog key="cases" kind="cases" /> },
      { path: "/lld/cases/parking-lot/sample", element: <LldParkingSample /> },
      { path: "/lld/cases/:slug", element: <LldCase /> },
      {
        path: "/lld/practice",
        element: <LldCatalog key="assignments" kind="assignments" />,
      },
      { path: "/lld/practice/:slug", element: <LldAssignment /> },
    ],
  },
];

const SqlLayout = lazy(() => import("./pages/sql/SqlLayout"));
const SqlOverview = lazy(() => import("./pages/sql/SqlOverview"));
const SqlLearn = lazy(() => import("./pages/sql/SqlLearn"));
const SqlLesson = lazy(() => import("./pages/sql/SqlLesson"));
const SqlPractice = lazy(() => import("./pages/sql/SqlPractice"));
const SqlExercise = lazy(() => import("./pages/sql/SqlExercise"));
const sqlRoutes = [
  {
    element: <SqlLayout />,
    children: [
      { path: "/sql", element: <SqlOverview /> },
      { path: "/sql/learn", element: <SqlLearn /> },
      { path: "/sql/learn/:slug", element: <SqlLesson /> },
      { path: "/sql/practice", element: <SqlPractice /> },
      { path: "/sql/practice/:slug", element: <SqlExercise /> },
    ],
  },
];

const BackendLayout = lazy(() => import("./pages/backend/BackendLayout"));
const BackendOverview = lazy(() => import("./pages/backend/BackendOverview"));
const BackendCurriculum = lazy(
  () => import("./pages/backend/BackendCurriculum"),
);
const BackendLessonLayout = lazy(() => import("./pages/backend/BackendReaderLayout"));
const BackendLesson = lazy(() => import("./pages/backend/BackendTopic"));
const BackendPractice = lazy(() => import("./pages/backend/BackendPractice"));
const BackendSources = lazy(() => import("./pages/backend/BackendSources"));
const BackendCases = lazy(() => import('./pages/backend/BackendCases'));
const BackendServiceCase = lazy(() => import('./pages/backend/BackendCases').then(module => ({ default: module.BackendServiceCase })));
const backendRoutes = [
  {
    path: "/backend",
    element: <BackendLayout />,
    children: [
      { index: true, element: <BackendOverview /> },
      { path: "curriculum", element: <BackendCurriculum /> },
      { path: 'practice', element: <BackendCases /> },
      { path: 'practice/:slug', element: <BackendServiceCase /> },
      {
        path: "lessons/:slug",
        element: <BackendLessonLayout />,
        children: [
          { index: true, element: <BackendLesson /> },
          { path: "practice", element: <BackendPractice /> },
          { path: "sources", element: <BackendSources /> },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      ...thinkingRoutes,
      ...lldRoutes,
      ...sqlRoutes,
      ...backendRoutes,

      { path: "/", element: <Home /> },
      { path: "/my-plan", element: <MyPlan /> },
      {
        path: "/my-plan/study",
        element: (
          <ProtectedRoute>
            <MyPlanStudy />
          </ProtectedRoute>
        ),
      },

      {
        path: "/dsa",
        element: <Sheets />,
      },
      // Reading is open to everyone; only saving progress needs an account (the pages ask when someone tries to save).
      {
        path: "/dsa/:slug",
        element: <SheetsDetail />,
      },
      {
        path: "/notes",
        element: <Notes />,
      },
      {
        path: "/notes/:subject",
        element: <NotesDetail />,
      },
      {
        path: "/notes/:subject/:sectionId",
        element: <NotesDetail />,
      },

      {
        path: "/roadmaps",
        element: <Roadmap />,
      },
      {
        path: "/roadmaps/preview",
        element: <Navigate to="/roadmaps" replace />,
      },
      {
        path: "/roadmaps/preview/:slug",
        element: <RoadmapPreviewDetail />,
      },
      {
        path: "/roadmaps/:slug",
        element: <RoadmapDetail />,
      },
      {
        path: "/ai-projects",
        element: (
          <ProtectedRoute>
            <AIProjectIdeas />
          </ProtectedRoute>
        ),
      },
      {
        path: "/ai-projects/:projectId",
        element: (
          <ProtectedRoute>
            <AIProjectIdeas />
          </ProtectedRoute>
        ),
      },
      {
        path: "/analyzer",
        element: (
          <ProtectedRoute>
            <Analyzer />
          </ProtectedRoute>
        ),
      },
      {
        path: "/analyzer/:id",
        element: (
          <ProtectedRoute>
            <AnalyzerReport />
          </ProtectedRoute>
        ),
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <UnifiedDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/resume",
        element: (
          <ProtectedRoute>
            <Resume />
          </ProtectedRoute>
        ),
      },
      {
        path: "/behavioral",
        element: <Behavioral />,
      },
      {
        path: "/privacy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/terms",
        element: <TermsOfUse />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/login",
    element: (
      <>
        <RouteSeo />
        <Login />
      </>
    ),
  },
  {
    path: "/register",
    element: (
      <>
        <RouteSeo />
        <Register />
      </>
    ),
  },
  {
    path: "/forgot-password",
    element: (
      <>
        <RouteSeo />
        <ForgotPassword />
      </>
    ),
  },
  {
    path: "/reset-password",
    element: (
      <>
        <RouteSeo />
        <ResetPassword />
      </>
    ),
  },
]);
