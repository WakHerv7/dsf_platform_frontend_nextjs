"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../components/ui/Button";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import { FinancialOverview } from "../../components/dashboard/FinancialOverview";
import { BusinessService } from "../../services/businessService";
import { BalanceSheetService } from "../../services/balanceSheetService";
import { DSFReportService } from "../../services/dsfReportService";
import { FileService } from "../../services/fileService";
import {
  Building2,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  Clock,
  Loader2,
  Upload,
} from "lucide-react";
import Link from "next/link";

interface DashboardStats {
  businesses: {
    total: number;
    active: number;
    pending: number;
  };
  balanceSheets: {
    total: number;
    processed: number;
    pending: number;
  };
  reports: {
    total: number;
    completed: number;
    processing: number;
  };
  files: {
    total: number;
    totalSize: number;
  };
}

interface RecentActivity {
  id: string;
  type: "business" | "balance_sheet" | "report" | "file";
  action: string;
  description: string;
  timestamp: string;
  status?: "success" | "pending" | "error";
}

function DashboardPage() {
  // Fetch dashboard data
  const { data: businesses, isLoading: businessesLoading } = useQuery({
    queryKey: ["businesses"],
    queryFn: async () => {
      const response = await BusinessService.getBusinesses();
      if (!response.ok) throw new Error("Failed to fetch businesses");
      const data = await response.json();
      return data.data || data;
    },
  });

  const { data: balanceSheets, isLoading: balanceSheetsLoading } = useQuery({
    queryKey: ["balanceSheets"],
    queryFn: async () => {
      const response = await BalanceSheetService.getBalanceSheets();
      if (!response.ok) throw new Error("Failed to fetch balance sheets");
      const data = await response.json();
      return data.data || data;
    },
  });

  const { data: reports, isLoading: reportsLoading } = useQuery({
    queryKey: ["dsfReports"],
    queryFn: async () => {
      const response = await DSFReportService.getDSFReports();
      if (!response.ok) throw new Error("Failed to fetch reports");
      const data = await response.json();
      return data.data || data;
    },
  });

  const { data: files, isLoading: filesLoading } = useQuery({
    queryKey: ["files"],
    queryFn: async () => {
      const response = await FileService.getFiles();
      if (!response.ok) throw new Error("Failed to fetch files");
      const data = await response.json();
      return data.data || data;
    },
  });

  // Calculate stats
  const stats: DashboardStats = {
    businesses: {
      total: businesses?.length || 0,
      active:
        businesses?.filter((b: { status?: string }) => b.status === "active")
          .length || 0,
      pending:
        businesses?.filter((b: { status?: string }) => b.status === "pending")
          .length || 0,
    },
    balanceSheets: {
      total: balanceSheets?.length || 0,
      processed:
        balanceSheets?.filter(
          (bs: { status?: string }) => bs.status === "completed"
        ).length || 0,
      pending:
        balanceSheets?.filter(
          (bs: { status?: string }) => bs.status === "draft"
        ).length || 0,
    },
    reports: {
      total: reports?.length || 0,
      completed:
        reports?.filter((r: { status?: string }) => r.status === "completed")
          .length || 0,
      processing:
        reports?.filter((r: { status?: string }) => r.status === "processing")
          .length || 0,
    },
    files: {
      total: files?.length || 0,
      totalSize:
        files?.reduce((sum: number, f: { size: number }) => sum + f.size, 0) ||
        0,
    },
  };

  // Mock recent activity data
  const recentActivities: RecentActivity[] = [
    {
      id: "1",
      type: "report",
      action: "DSF Report Generated",
      description: "Q4 2024 DSF Report for TechCorp Inc.",
      timestamp: "2024-01-15T10:30:00Z",
      status: "success",
    },
    {
      id: "2",
      type: "balance_sheet",
      action: "Balance Sheet Uploaded",
      description: "Trial balance data for FinancePlus Ltd.",
      timestamp: "2024-01-14T15:45:00Z",
      status: "success",
    },
    {
      id: "3",
      type: "business",
      action: "Business Created",
      description: "New business profile: GlobalTrade Co.",
      timestamp: "2024-01-14T09:20:00Z",
      status: "success",
    },
    {
      id: "4",
      type: "file",
      action: "File Processed",
      description: "Excel template processed successfully",
      timestamp: "2024-01-13T16:10:00Z",
      status: "success",
    },
    {
      id: "5",
      type: "report",
      action: "Report Processing",
      description: "Annual compliance report in progress",
      timestamp: "2024-01-13T11:00:00Z",
      status: "pending",
    },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "business":
        return <Building2 className="h-5 w-5 text-blue-500" />;
      case "balance_sheet":
        return <FileText className="h-5 w-5 text-green-500" />;
      case "report":
        return <BarChart3 className="h-5 w-5 text-purple-500" />;
      case "file":
        return <FileText className="h-5 w-5 text-orange-500" />;
      default:
        return <Activity className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 MB";
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(1) + " MB";
  };

  const isLoading =
    businessesLoading || balanceSheetsLoading || reportsLoading || filesLoading;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's an overview of your DSF Platform activity.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <Link href="/reports/generate">
              <BarChart3 className="h-4 w-4 mr-2" />
              Generate Report
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Businesses */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Businesses</p>
              <p className="text-2xl font-bold text-gray-900">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  stats.businesses.total
                )}
              </p>
            </div>
            <Building2 className="h-8 w-8 text-blue-500" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 font-medium">
              {stats.businesses.active} active
            </span>
            {stats.businesses.pending > 0 && (
              <>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-yellow-600 font-medium">
                  {stats.businesses.pending} pending
                </span>
              </>
            )}
          </div>
        </div>

        {/* Balance Sheets */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Balance Sheets
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  stats.balanceSheets.total
                )}
              </p>
            </div>
            <FileText className="h-8 w-8 text-green-500" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 font-medium">
              {stats.balanceSheets.processed} processed
            </span>
            {stats.balanceSheets.pending > 0 && (
              <>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-yellow-600 font-medium">
                  {stats.balanceSheets.pending} pending
                </span>
              </>
            )}
          </div>
        </div>

        {/* Reports */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">DSF Reports</p>
              <p className="text-2xl font-bold text-gray-900">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  stats.reports.total
                )}
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-purple-500" />
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 font-medium">
              {stats.reports.completed} completed
            </span>
            {stats.reports.processing > 0 && (
              <>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-blue-600 font-medium">
                  {stats.reports.processing} processing
                </span>
              </>
            )}
          </div>
        </div>

        {/* Files */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Files</p>
              <p className="text-2xl font-bold text-gray-900">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  stats.files.total
                )}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-500" />
          </div>
          <div className="mt-4 text-sm text-gray-600">
            {formatFileSize(stats.files.totalSize)} total storage
          </div>
        </div>
      </div>

      {/* Financial Overview with Charts */}
      <FinancialOverview />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Button className="w-full justify-start" asChild>
              <Link href="/businesses/create">
                <Building2 className="h-4 w-4 mr-2" />
                Add New Business
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/balance-sheets/upload">
                <Upload className="h-4 w-4 mr-2" />
                Upload Balance Sheet
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/reports/generate">
                <BarChart3 className="h-4 w-4 mr-2" />
                Generate DSF Report
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/files">
                <FileText className="h-4 w-4 mr-2" />
                View Files
              </Link>
            </Button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action}
                    </p>
                    {getStatusIcon(activity.status)}
                  </div>
                  <p className="text-sm text-gray-600">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(activity.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/activity">View All Activity</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Business Status Distribution */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Business Status Distribution
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">Active Businesses</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.businesses.active}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">
                  Pending Businesses
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.businesses.pending}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">
                  Inactive Businesses
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.businesses.total -
                  stats.businesses.active -
                  stats.businesses.pending}
              </span>
            </div>
          </div>
        </div>

        {/* Processing Status */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Processing Status
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">Completed Reports</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.reports.completed}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">
                  Processing Reports
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.reports.processing}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-sm text-gray-600">
                  Processed Balance Sheets
                </span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {stats.balanceSheets.processed}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      {stats.businesses.total === 0 && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">
              Welcome to DSF Platform!
            </h3>
            <p className="text-blue-100 mb-6">
              Get started by creating your first business profile and uploading
              balance sheet data to generate compliant DSF reports.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" asChild>
                <Link href="/businesses/create">
                  <Building2 className="h-4 w-4 mr-2" />
                  Create Business
                </Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/balance-sheets/upload">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Data
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DashboardWrapper() {
  return (
    <ProtectedRoute>
      <DashboardPage />
    </ProtectedRoute>
  );
}
