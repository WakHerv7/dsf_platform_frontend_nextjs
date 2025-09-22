"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import {
  Calculator,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Calendar,
  Download,
  Eye,
  Plus,
  Filter,
  Search,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react";
import Link from "next/link";

interface TaxCalculation {
  id: string;
  businessId: string;
  businessName: string;
  period: string;
  taxType: "corporate_income" | "vat" | "withholding" | "other";
  status: "draft" | "calculated" | "reviewed" | "filed" | "paid";
  taxableIncome: number;
  taxAmount: number;
  dueDate: string;
  filingDate?: string;
  paymentDate?: string;
  createdAt: string;
}

interface TaxStats {
  totalCalculations: number;
  pendingFilings: number;
  overduePayments: number;
  totalTaxLiability: number;
  complianceRate: number;
}

function TaxManagementPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Mock tax calculations data
  const taxCalculations: TaxCalculation[] = [
    {
      id: "1",
      businessId: "1",
      businessName: "TechCorp Inc.",
      period: "2024-Q4",
      taxType: "corporate_income",
      status: "calculated",
      taxableIncome: 2500000,
      taxAmount: 625000,
      dueDate: "2025-03-31",
      createdAt: "2024-12-15T10:00:00Z",
    },
    {
      id: "2",
      businessId: "2",
      businessName: "FinancePlus Ltd.",
      period: "2024-Q4",
      taxType: "vat",
      status: "filed",
      taxableIncome: 1800000,
      taxAmount: 270000,
      dueDate: "2025-01-31",
      filingDate: "2025-01-15",
      createdAt: "2024-12-10T14:30:00Z",
    },
    {
      id: "3",
      businessId: "1",
      businessName: "TechCorp Inc.",
      period: "2024-Q3",
      taxType: "corporate_income",
      status: "paid",
      taxableIncome: 2200000,
      taxAmount: 550000,
      dueDate: "2024-12-31",
      filingDate: "2024-12-15",
      paymentDate: "2024-12-20",
      createdAt: "2024-11-15T09:15:00Z",
    },
  ];

  // Mock businesses data
  const businesses = [
    { id: "1", name: "TechCorp Inc." },
    { id: "2", name: "FinancePlus Ltd." },
    { id: "3", name: "GlobalTrade Co." },
  ];

  // Calculate stats
  const stats: TaxStats = {
    totalCalculations: taxCalculations.length,
    pendingFilings: taxCalculations.filter(
      (tc) => tc.status === "calculated" || tc.status === "reviewed"
    ).length,
    overduePayments: taxCalculations.filter((tc) => {
      const dueDate = new Date(tc.dueDate);
      const today = new Date();
      return dueDate < today && tc.status !== "paid";
    }).length,
    totalTaxLiability: taxCalculations.reduce(
      (sum, tc) => sum + tc.taxAmount,
      0
    ),
    complianceRate: 95.2, // Mock compliance rate
  };

  // Filter tax calculations
  const filteredCalculations = taxCalculations.filter((calc) => {
    const matchesPeriod = !selectedPeriod || calc.period === selectedPeriod;
    const matchesBusiness =
      !selectedBusiness || calc.businessId === selectedBusiness;
    const matchesStatus = !selectedStatus || calc.status === selectedStatus;
    return matchesPeriod && matchesBusiness && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-gray-100 text-gray-800";
      case "calculated":
        return "bg-blue-100 text-blue-800";
      case "reviewed":
        return "bg-yellow-100 text-yellow-800";
      case "filed":
        return "bg-green-100 text-green-800";
      case "paid":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "draft":
        return <FileText className="h-4 w-4" />;
      case "calculated":
        return <Calculator className="h-4 w-4" />;
      case "reviewed":
        return <Eye className="h-4 w-4" />;
      case "filed":
        return <CheckCircle className="h-4 w-4" />;
      case "paid":
        return <DollarSign className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getTaxTypeLabel = (type: string) => {
    switch (type) {
      case "corporate_income":
        return "Corporate Income Tax";
      case "vat":
        return "VAT";
      case "withholding":
        return "Withholding Tax";
      default:
        return "Other Tax";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "XAF",
    }).format(amount);
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status === "paid") return false;
    const due = new Date(dueDate);
    const today = new Date();
    return due < today;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tax Management</h1>
          <p className="text-gray-600 mt-1">
            Calculate, review, and manage tax obligations for your businesses.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <Link href="/tax/calculate">
              <Calculator className="h-4 w-4 mr-2" />
              New Calculation
            </Link>
          </Button>
          <Button asChild>
            <Link href="/tax/reports">
              <FileText className="h-4 w-4 mr-2" />
              Tax Reports
            </Link>
          </Button>
        </div>
      </div>

      {/* Tax Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Calculations
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalCalculations}
              </p>
            </div>
            <Calculator className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Pending Filings
              </p>
              <p className="text-2xl font-bold text-yellow-600">
                {stats.pendingFilings}
              </p>
            </div>
            <Clock className="h-8 w-8 text-yellow-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Overdue Payments
              </p>
              <p className="text-2xl font-bold text-red-600">
                {stats.overduePayments}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Liability
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.totalTaxLiability)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Compliance Overview
          </h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Compliance Rate:</span>
            <span className="text-lg font-bold text-green-600">
              {stats.complianceRate}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">
              {taxCalculations.filter((tc) => tc.status === "paid").length}
            </p>
            <p className="text-sm text-gray-600">Paid on Time</p>
          </div>

          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-yellow-600">
              {stats.pendingFilings}
            </p>
            <p className="text-sm text-gray-600">Pending Filing</p>
          </div>

          <div className="text-center p-4 bg-red-50 rounded-lg">
            <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-red-600">
              {stats.overduePayments}
            </p>
            <p className="text-sm text-gray-600">Overdue</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search tax calculations..."
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Select
              value={selectedBusiness}
              onChange={(e) => setSelectedBusiness(e.target.value)}
            >
              <option value="">All Businesses</option>
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </Select>

            <Select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option value="">All Periods</option>
              <option value="2024-Q4">Q4 2024</option>
              <option value="2024-Q3">Q3 2024</option>
              <option value="2024-Q2">Q2 2024</option>
              <option value="2024-Q1">Q1 2024</option>
            </Select>

            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="draft">Draft</option>
              <option value="calculated">Calculated</option>
              <option value="reviewed">Reviewed</option>
              <option value="filed">Filed</option>
              <option value="paid">Paid</option>
            </Select>
          </div>
        </div>
      </div>

      {/* Tax Calculations Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Tax Calculations ({filteredCalculations.length})
            </h3>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Business
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Period
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tax Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Taxable Income
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tax Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCalculations.map((calc) => (
                <tr key={calc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {calc.businessName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{calc.period}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {getTaxTypeLabel(calc.taxType)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatCurrency(calc.taxableIncome)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(calc.taxAmount)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div
                      className={`text-sm ${
                        isOverdue(calc.dueDate, calc.status)
                          ? "text-red-600 font-medium"
                          : "text-gray-900"
                      }`}
                    >
                      {new Date(calc.dueDate).toLocaleDateString()}
                      {isOverdue(calc.dueDate, calc.status) && (
                        <span className="ml-2 text-xs text-red-600">
                          (Overdue)
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                        calc.status
                      )}`}
                    >
                      {getStatusIcon(calc.status)}
                      <span className="ml-1 capitalize">{calc.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      {calc.status !== "paid" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600"
                        >
                          <DollarSign className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCalculations.length === 0 && (
          <div className="text-center py-12">
            <Calculator className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No tax calculations found
            </h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first tax calculation.
            </p>
            <Button asChild>
              <Link href="/tax/calculate">
                <Plus className="h-4 w-4 mr-2" />
                New Tax Calculation
              </Link>
            </Button>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Tax Filing
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            File tax returns and manage compliance deadlines.
          </p>
          <Button className="w-full" variant="outline" asChild>
            <Link href="/tax/filing">
              <FileText className="h-4 w-4 mr-2" />
              File Taxes
            </Link>
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Payment Management
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Track payments and manage tax liabilities.
          </p>
          <Button className="w-full" variant="outline" asChild>
            <Link href="/tax/payments">
              <DollarSign className="h-4 w-4 mr-2" />
              Manage Payments
            </Link>
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Compliance Reports
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Generate compliance reports and audit trails.
          </p>
          <Button className="w-full" variant="outline" asChild>
            <Link href="/tax/compliance">
              <BarChart3 className="h-4 w-4 mr-2" />
              View Reports
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function TaxManagementWrapper() {
  return (
    <ProtectedRoute>
      <TaxManagementPage />
    </ProtectedRoute>
  );
}
