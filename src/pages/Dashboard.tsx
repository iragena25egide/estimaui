import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { DollarSign, FileText, Users, Briefcase, Plus, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashboardCard from "@/components/dashboard/DashboardCard";
import RecentProjects from "@/components/dashboard/RecentProjects";
import ProjectService from "@/services/projectService";
import CostBreakdownChart from "@/components/dashboard/CostBreakdownChart";

interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  totalEstimations: number;
  reportsGenerated: number;
  teamMembers: number;
  totalProjectValue: number;
  costBreakdown: { label: string; value: number }[];
  recentProjects: any[];
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    totalEstimations: 0,
    reportsGenerated: 0,
    teamMembers: 0,
    totalProjectValue: 0,
    costBreakdown: [],
    recentProjects: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [projectStats, recentProjects] = await Promise.all([
        ProjectService.countProjects(),
        ProjectService.getRecentProjects(),
      ]);

      setStats({
        totalProjects: projectStats.totalProjects || 0,
        activeProjects: projectStats.activeProjects || 0,
        totalEstimations: projectStats.totalEstimations || 0,
        reportsGenerated: projectStats.reportsGenerated || 0,
        teamMembers: projectStats.teamMembers || 0,
        totalProjectValue: projectStats.totalProjectValue || 0,
        costBreakdown: projectStats.costBreakdown || [],
        recentProjects: recentProjects || [],
      });
    } catch (error) {
      console.error("Dashboard load error:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (n: number) =>
    n.toLocaleString(undefined, {
      style: "currency",
      currency: "RWF",
      maximumFractionDigits: 0,
    });

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
     
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hello, {user?.firstName || "System Admin"} 👋</h1>
          <p className="text-sm text-slate-500 mt-1">
            Your projects today
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/dashboard/reports")}
            className="border-slate-200 rounded-xl hover:bg-slate-100"
          >
            <FileText className="w-4 h-4 mr-2" />
            Reports
          </Button>
          <Button
            onClick={() => navigate("/dashboard/projects")}
            className="bg-[#c25e00] hover:bg-[#a04c00] text-white rounded-xl shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" />
            New project
          </Button>
        </div>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total projects"
          value={stats.totalProjects}
          icon={<Briefcase className="w-5 h-5" />}
          loading={loading}
          color="blue"
          change="+12%"
        />
        <DashboardCard
          title="Active projects"
          value={stats.activeProjects}
          icon={<Activity className="w-5 h-5" />}
          loading={loading}
          color="green"
          change="+5%"
        />
        <DashboardCard
          title="Estimations"
          value={stats.totalEstimations}
          icon={<FileText className="w-5 h-5" />}
          loading={loading}
          color="amber"
          change="+8%"
        />
        <DashboardCard
          title="Project value"
          value={formatCurrency(stats.totalProjectValue)}
          icon={<DollarSign className="w-5 h-5" />}
          loading={loading}
          color="terracotta"
          change="+15%"
        />
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentProjects />
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Cost breakdown
            </h3>
            <div className="flex items-center justify-center p-2 min-h-[220px]">
              {loading ? (
                <div className="w-10 h-10 rounded-full border-4 border-slate-100 border-t-[#c25e00] animate-spin" />
              ) : stats.costBreakdown && stats.costBreakdown.length > 0 && stats.costBreakdown.some(c => c.value > 0) ? (
                <div className="w-full max-w-[220px]">
                  <CostBreakdownChart data={stats.costBreakdown} />
                </div>
              ) : (
                <div className="text-center text-slate-500 py-8 text-sm">
                  No estimation data available. Add items to a project BOQ to populate breakdown.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Team members
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {loading ? (
              <div className="h-8 w-16 bg-slate-200 animate-pulse rounded" />
            ) : (
              stats.teamMembers
            )}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Reports generated
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {loading ? (
              <div className="h-8 w-16 bg-slate-200 animate-pulse rounded" />
            ) : (
              stats.reportsGenerated
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
