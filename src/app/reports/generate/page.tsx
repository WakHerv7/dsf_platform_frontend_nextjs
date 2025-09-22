"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute";
import { BusinessService } from "../../../services/businessService";
import { BalanceSheetService } from "../../../services/balanceSheetService";
import {
  useCreateDSFReport,
  useStartProcessing,
  useDownloadReport,
} from "../../../services/dsfReportService";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  FileText,
  Building2,
  Calendar,
  Download,
  Eye,
  Loader2,
  AlertCircle,
  Calculator,
  BarChart3,
  FileSpreadsheet,
} from "lucide-react";
import Link from "next/link";

type WizardStep = "business" | "data" | "template" | "generate" | "complete";

interface Business {
  id: string;
  name: string;
  industry: string;
  status: "active" | "inactive" | "pending";
}

interface BalanceSheet {
  id: string;
  businessId: string;
  period: string;
  status: "draft" | "completed" | "processing" | "error";
  createdAt: string;
  totalDebits: number;
  totalCredits: number;
}

const reportTemplates = [
  {
    id: "standard",
    name: "Standard DSF Report",
    description:
      "Complete financial statement report compliant with SYSCOHADA standards",
    features: [
      "Balance Sheet",
      "Income Statement",
      "Cash Flow Statement",
      "Notes",
    ],
  },
  {
    id: "summary",
    name: "Executive Summary",
    description: "Condensed financial overview for management reporting",
    features: [
      "Key Financial Ratios",
      "Summary Balance Sheet",
      "Performance Indicators",
    ],
  },
  {
    id: "detailed",
    name: "Detailed Analysis Report",
    description:
      "Comprehensive analysis with detailed breakdowns and explanations",
    features: [
      "Full Financial Statements",
      "Ratio Analysis",
      "Trend Analysis",
      "Compliance Notes",
    ],
  },
];

function ReportGenerationWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const businessId = searchParams.get("business");
  const period = searchParams.get("period");

  const [currentStep, setCurrentStep] = useState<WizardStep>("business");
  const [selectedBusiness, setSelectedBusiness] = useState(businessId || "");
  const [selectedPeriod, setSelectedPeriod] = useState(period || "");
  const [selectedTemplate, setSelectedTemplate] = useState("standard");
  const [generatedReportId, setGeneratedReportId] = useState<string | null>(
    null
  );

  // Fetch businesses
  const { data: businessesResponse, isLoading: businessesLoading } = useQuery({
    queryKey: ["businesses"],
    queryFn: async () => {
      const response = await BusinessService.getBusinesses();
      if (!response.ok) {
        throw new Error("Failed to fetch businesses");
      }
      const data = await response.json();
      return data.data || data;
    },
  });

  // Fetch balance sheets for selected business and period
  const { data: balanceSheetsResponse, isLoading: balanceSheetsLoading } =
    useQuery({
      queryKey: ["balanceSheets", selectedBusiness, selectedPeriod],
      queryFn: async () => {
        if (!selectedBusiness || !selectedPeriod) return [];
        const response = await BalanceSheetService.getBalanceSheets({
          businessId: selectedBusiness,
        });
        if (!response.ok) {
          throw new Error("Failed to fetch balance sheets");
        }
        const data = await response.json();
        return data.data || data;
      },
      enabled: !!selectedBusiness && !!selectedPeriod,
    });

  const businesses: Business[] = businessesResponse || [];
  const balanceSheets: BalanceSheet[] = balanceSheetsResponse || [];

  // Filter balance sheets for the selected period
  const relevantBalanceSheets = balanceSheets.filter(
    (bs) => bs.period === selectedPeriod
  );

  const createReportMutation = useCreateDSFReport();
  const startProcessingMutation = useStartProcessing();
  const downloadMutation = useDownloadReport();

  const steps: { id: WizardStep; title: string; description: string }[] = [
    {
      id: "business",
      title: "Business & Period",
      description: "Select business and reporting period",
    },
    {
      id: "data",
      title: "Data Validation",
      description: "Review and validate balance sheet data",
    },
    {
      id: "template",
      title: "Report Template",
      description: "Choose report format and options",
    },
    {
      id: "generate",
      title: "Generate Report",
      description: "Process and generate the report",
    },
    {
      id: "complete",
      title: "Complete",
      description: "Download or preview your report",
    },
  ];

  const currentStepIndex = steps.findIndex((step) => step.id === currentStep);

  const canProceedToNext = () => {
    switch (currentStep) {
      case "business":
        return selectedBusiness && selectedPeriod;
      case "data":
        return relevantBalanceSheets.length > 0;
      case "template":
        return selectedTemplate;
      case "generate":
        return generatedReportId;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1].id);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1].id);
    }
  };

  const handleGenerateReport = async () => {
    try {
      // Create the report
      const reportData = {
        businessId: selectedBusiness,
        period: selectedPeriod,
        template: selectedTemplate,
        balanceSheetIds: relevantBalanceSheets.map((bs) => bs.id),
      };

      const report = await createReportMutation.mutateAsync(reportData);
      setGeneratedReportId(report.id);

      // Start processing
      await startProcessingMutation.mutateAsync(report.id);

      // Move to next step
      setCurrentStep("complete");
    } catch (error) {
      console.error("Failed to generate report:", error);
    }
  };

  const handleDownload = async () => {
    if (!generatedReportId) return;

    try {
      const blob = await downloadMutation.mutateAsync(generatedReportId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `DSF_Report_${selectedBusiness}_${selectedPeriod}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Failed to download report:", error);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "business":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Business
                </label>
                <Select
                  value={selectedBusiness}
                  onChange={(e) => setSelectedBusiness(e.target.value)}
                >
                  <option value="">Choose a business...</option>
                  {businesses.map((business) => (
                    <option key={business.id} value={business.id}>
                      {business.name}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reporting Period
                </label>
                <Input
                  type="month"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  placeholder="Select period"
                />
              </div>
            </div>

            {selectedBusiness && selectedPeriod && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">
                      Configuration Complete
                    </p>
                    <p className="text-sm text-blue-700">
                      Ready to proceed with data validation.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case "data":
        return (
          <div className="space-y-6">
            <div className="bg-white border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Balance Sheet Data for {selectedPeriod}
              </h3>

              {balanceSheetsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-blue-600 mr-3" />
                  <span>Loading balance sheet data...</span>
                </div>
              ) : relevantBalanceSheets.length > 0 ? (
                <div className="space-y-4">
                  {relevantBalanceSheets.map((bs) => (
                    <div
                      key={bs.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center">
                        <FileSpreadsheet className="h-8 w-8 text-green-500 mr-3" />
                        <div>
                          <p className="font-medium text-gray-900">
                            Balance Sheet - {bs.period}
                          </p>
                          <p className="text-sm text-gray-600">
                            Created:{" "}
                            {new Date(bs.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Balance</p>
                        <p
                          className={`font-medium ${
                            Math.abs(bs.totalDebits - bs.totalCredits) < 0.01
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {Math.abs(bs.totalDebits - bs.totalCredits) < 0.01
                            ? "Balanced"
                            : "Out of Balance"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-900 mb-2">
                    No Balance Sheet Data Found
                  </h4>
                  <p className="text-gray-600 mb-4">
                    You need balance sheet data for the selected period to
                    generate a DSF report.
                  </p>
                  <div className="flex justify-center space-x-3">
                    <Button asChild variant="outline">
                      <Link
                        href={`/balance-sheets/upload?business=${selectedBusiness}&period=${selectedPeriod}`}
                      >
                        Upload Data
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link
                        href={`/balance-sheets/manual?business=${selectedBusiness}&period=${selectedPeriod}`}
                      >
                        Manual Entry
                      </Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case "template":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reportTemplates.map((template) => (
                <div
                  key={template.id}
                  className={`border rounded-lg p-6 cursor-pointer transition-all ${
                    selectedTemplate === template.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className="flex items-center mb-3">
                    <BarChart3 className="h-6 w-6 text-blue-600 mr-3" />
                    <h3 className="font-semibold text-gray-900">
                      {template.name}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {template.description}
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {template.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case "generate":
        return (
          <div className="space-y-6">
            <div className="bg-white border rounded-lg p-6">
              <div className="text-center">
                <Calculator className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Generate DSF Report
                </h3>
                <p className="text-gray-600 mb-6">
                  Ready to generate your DSF report with the selected
                  configuration.
                </p>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-gray-900">Business</p>
                      <p className="text-gray-600">
                        {
                          businesses.find((b) => b.id === selectedBusiness)
                            ?.name
                        }
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Period</p>
                      <p className="text-gray-600">{selectedPeriod}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Template</p>
                      <p className="text-gray-600">
                        {
                          reportTemplates.find((t) => t.id === selectedTemplate)
                            ?.name
                        }
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleGenerateReport}
                  disabled={
                    createReportMutation.isPending ||
                    startProcessingMutation.isPending
                  }
                  size="lg"
                >
                  {createReportMutation.isPending ||
                  startProcessingMutation.isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <FileText className="h-5 w-5 mr-2" />
                      Generate DSF Report
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        );

      case "complete":
        return (
          <div className="space-y-6">
            <div className="bg-white border rounded-lg p-6">
              <div className="text-center">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Report Generated Successfully!
                </h3>
                <p className="text-gray-600 mb-6">
                  Your DSF report has been generated and is ready for download.
                </p>

                <div className="flex justify-center space-x-4">
                  <Button
                    onClick={handleDownload}
                    disabled={downloadMutation.isPending}
                  >
                    {downloadMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Downloading...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </>
                    )}
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/reports">
                      <Eye className="h-4 w-4 mr-2" />
                      View All Reports
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Generate DSF Report
            </h1>
            <p className="text-gray-600 mt-1">
              Step-by-step wizard to create compliant financial reports.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  index <= currentStepIndex
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {index + 1}
              </div>
              <div className="ml-3 hidden sm:block">
                <p
                  className={`text-sm font-medium ${
                    index <= currentStepIndex
                      ? "text-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-gray-500">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 h-0.5 mx-4 ${
                    index < currentStepIndex ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStepIndex === 0}
          >
            Previous
          </Button>

          <div className="text-sm text-gray-600">
            Step {currentStepIndex + 1} of {steps.length}
          </div>

          {currentStep === "complete" ? (
            <Button asChild>
              <Link href="/reports">View Reports</Link>
            </Button>
          ) : currentStep === "generate" ? (
            <Button
              onClick={handleGenerateReport}
              disabled={!canProceedToNext() || createReportMutation.isPending}
            >
              Generate Report
            </Button>
          ) : (
            <Button onClick={handleNext} disabled={!canProceedToNext()}>
              Next
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ReportGenerationPage() {
  return (
    <ProtectedRoute>
      <ReportGenerationWizard />
    </ProtectedRoute>
  );
}
