"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Select } from "../ui/Select";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  FileText,
  Calculator,
  Building2,
  Calendar,
} from "lucide-react";
import BaseMethods from "../../services/baseMethods";

interface FinancialOverviewProps {
  companyId?: string;
}

interface DashboardData {
  summary: {
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    profitMargin: number;
    revenueGrowth: number;
    activeBusinesses: number;
    pendingTaxes: number;
    completedReports: number;
  };
  monthlyRevenue: Array<{
    month: string;
    revenue: number;
    expenses: number;
    profit: number;
  }>;
  expenseBreakdown: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
  taxOverview: Array<{
    type: string;
    amount: number;
    status: "paid" | "pending" | "overdue";
  }>;
  recentActivities: Array<{
    id: string;
    type: string;
    description: string;
    amount?: number;
    date: string;
    status: string;
  }>;
}

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

export function FinancialOverview({ companyId }: FinancialOverviewProps) {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">(
    "30d"
  );

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ["dashboard-overview", companyId, timeRange],
    queryFn: async (): Promise<DashboardData> => {
      const response = await BaseMethods.getRequest(
        `/api/dashboard/overview?companyId=${
          companyId || ""
        }&range=${timeRange}`,
        true
      );

      if (!response.ok) {
        // Return mock data for development
        return {
          summary: {
            totalRevenue: 15750000,
            totalExpenses: 12300000,
            netProfit: 3450000,
            profitMargin: 21.9,
            revenueGrowth: 12.5,
            activeBusinesses: 3,
            pendingTaxes: 2,
            completedReports: 8,
          },
          monthlyRevenue: [
            {
              month: "Jan",
              revenue: 1200000,
              expenses: 950000,
              profit: 250000,
            },
            {
              month: "Fév",
              revenue: 1350000,
              expenses: 1020000,
              profit: 330000,
            },
            {
              month: "Mar",
              revenue: 1180000,
              expenses: 890000,
              profit: 290000,
            },
            {
              month: "Avr",
              revenue: 1420000,
              expenses: 1100000,
              profit: 320000,
            },
            {
              month: "Mai",
              revenue: 1580000,
              expenses: 1200000,
              profit: 380000,
            },
            {
              month: "Jun",
              revenue: 1650000,
              expenses: 1250000,
              profit: 400000,
            },
          ],
          expenseBreakdown: [
            { category: "Salaires", amount: 5200000, percentage: 42.3 },
            { category: "Loyers", amount: 2400000, percentage: 19.5 },
            { category: "Utilities", amount: 1800000, percentage: 14.6 },
            { category: "Marketing", amount: 1500000, percentage: 12.2 },
            { category: "Autres", amount: 1400000, percentage: 11.4 },
          ],
          taxOverview: [
            { type: "TVA", amount: 285000, status: "pending" },
            { type: "IS", amount: 1200000, status: "paid" },
            { type: "Retenue", amount: 150000, status: "overdue" },
          ],
          recentActivities: [
            {
              id: "1",
              type: "balance_sheet",
              description: "Bilan généré pour Décembre 2024",
              date: "2024-01-15",
              status: "completed",
            },
            {
              id: "2",
              type: "tax_calculation",
              description: "Calcul TVA Janvier 2024",
              amount: 285000,
              date: "2024-01-14",
              status: "pending",
            },
            {
              id: "3",
              type: "income_statement",
              description: "Compte de résultat Q4 2024",
              date: "2024-01-13",
              status: "completed",
            },
          ],
        };
      }

      const data = await response.json();
      return data.data || data;
    },
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`;
  };

  if (isLoading || !dashboardData) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Aperçu Financier</h2>
          <p className="text-gray-600">
            Vue d'ensemble de vos performances financières
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <Select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">90 derniers jours</option>
            <option value="1y">1 année</option>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Chiffre d'Affaires
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(dashboardData.summary.totalRevenue)}
                </p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {formatPercentage(dashboardData.summary.revenueGrowth)}
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Bénéfice Net
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(dashboardData.summary.netProfit)}
                </p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {formatPercentage(dashboardData.summary.profitMargin)}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Entreprises Actives
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.summary.activeBusinesses}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {dashboardData.summary.completedReports} rapports générés
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Building2 className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Impôts en Attente
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.summary.pendingTaxes}
                </p>
                <p className="text-sm text-orange-600 flex items-center mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  Action requise
                </p>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Calculator className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Évolution du Chiffre d'Affaires</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dashboardData.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value) => `${value / 1000}K`} />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), ""]}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stackId="1"
                  stroke="#8884d8"
                  fill="#8884d8"
                  name="Revenus"
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stackId="2"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  name="Charges"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Répartition des Charges</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dashboardData.expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) =>
                    `${category} ${percentage}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {dashboardData.expenseBreakdown.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tax Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Aperçu Fiscal</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.taxOverview.map((tax, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{tax.type}</p>
                    <p className="text-sm text-gray-500">
                      {formatCurrency(tax.amount)}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      tax.status === "paid"
                        ? "bg-green-100 text-green-800"
                        : tax.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {tax.status === "paid"
                      ? "Payé"
                      : tax.status === "pending"
                      ? "En attente"
                      : "En retard"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Activités Récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4">
                  <div
                    className={`p-2 rounded-full ${
                      activity.type === "balance_sheet"
                        ? "bg-blue-100"
                        : activity.type === "tax_calculation"
                        ? "bg-orange-100"
                        : "bg-green-100"
                    }`}
                  >
                    {activity.type === "balance_sheet" ? (
                      <FileText className="h-4 w-4 text-blue-600" />
                    ) : activity.type === "tax_calculation" ? (
                      <Calculator className="h-4 w-4 text-orange-600" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(activity.date).toLocaleDateString("fr-FR")}
                      {activity.amount &&
                        ` • ${formatCurrency(activity.amount)}`}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : activity.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {activity.status === "completed"
                      ? "Terminé"
                      : activity.status === "pending"
                      ? "En cours"
                      : "Brouillon"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
