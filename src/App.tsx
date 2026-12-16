import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner"; 
import PageNotFound from "@/notFound";
import { useAuth } from "@/context/AuthContext";

const AuthPage = lazy(() => import("@/pages/AuthPage"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const DashboardLayout = lazy(() => import("@/components/layout/DashboardLayout"));

const Projects = lazy(() => import("@/pages/dashboard/Projects"));
const DrawingProjects = lazy(() => import("@/pages/dashboard/drawingProjects"));
const Drawings = lazy(() => import("@/pages/dashboard/Drawings"));
const BillOfQuantity = lazy(() => import("@/pages/dashboard/BillOfQuantity"));
const DimensionSheets = lazy(() => import("@/pages/dashboard/DimensionSheets"));
const EquipmentCosts = lazy(() => import("@/pages/dashboard/EquipmentCosts"));
const LaborProductivity = lazy(() => import("@/pages/dashboard/LaborProductivity"));
const MaterialTakeOff = lazy(() => import("@/pages/dashboard/MaterialTakeOff"));
const RateAnalysis = lazy(() => import("@/pages/dashboard/RateAnalysis"));
const Reports = lazy(() => import("@/pages/dashboard/Reports"));
const Teams = lazy(() => import("@/pages/dashboard/Teams"));
const SpecificationRegister = lazy(() => import("@/pages/dashboard/SpecificationRegister"));
const Settings = lazy(() => import("@/pages/dashboard/Settings"));
const InvitePage = lazy(() => import("@/pages/InvitePage"));

const App: React.FC = () => {
  const { initialLoading, token } = useAuth();
  const hasToken = token || localStorage.getItem("authToken");

  if (initialLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Suspense fallback={null}>
      <Toaster position="top-right" richColors /> 

      <Routes>
        <Route path="/" element={hasToken ? <Navigate to="/dashboard" replace /> : <Navigate to="/auth" replace />} />

        <Route path="/auth" element={hasToken ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
        <Route path="/invite" element={<InvitePage />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />

          <Route path="drawings" element={<DrawingProjects />} />
          <Route path="drawings/:projectId" element={<Drawings />} />

          <Route path="boq" element={<BillOfQuantity />} />
          <Route path="dimension-sheets" element={<DimensionSheets />} />
          <Route path="equipment-costs" element={<EquipmentCosts />} />
          <Route path="labor-productivity" element={<LaborProductivity />} />
          <Route path="material-takeoff" element={<MaterialTakeOff />} />
          <Route path="rate-analysis" element={<RateAnalysis />} />
          <Route path="reports" element={<Reports />} />
          <Route path="teams/:teamId" element={<Teams />} />
          <Route path="teams" element={<Teams />} />
          <Route path="specification-register" element={<SpecificationRegister />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
};

export default App;
