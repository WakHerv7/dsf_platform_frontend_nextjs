"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Download, TrendingUp, Loader2 } from "lucide-react";
import { IncomeStatementTable } from "./IncomeStatementTable";
import BaseMethods from "../../services/baseMethods";

interface IncomeStatementProps {
  companyId: string;
}

interface IncomeStatementData {
  id: string;
  businessId: string;
  periodStart: string;
  periodEnd: string;
  revenue: {
    salesRevenue: number;
    serviceRevenue: number;
    otherRevenue: number;
    totalRevenue: number;
  };
  expenses: {
    costOfGoodsSold: number;
    operatingExpenses: {
      salariesAndWages: number;
      rent: number;
      utilities: number;
      depreciation: number;
      otherOperatingExpenses: number;
      totalOperatingExpenses: number;
    };
    financialExpenses: {
      interestExpense: number;
      bankCharges: number;
      totalFinancialExpenses: number;
    };
    totalExpenses: number;
  };
  results: {
    grossProfit: number;
    operatingProfit: number;
    netProfitBeforeTax: number;
    taxExpense: number;
    netProfitAfterTax: number;
  };
  ratios: {
    grossProfitMargin: number;
    operatingProfitMargin: number;
    netProfitMargin: number;
  };
  status: "draft" | "completed" | "processing";
  createdAt: string;
  updatedAt: string;
}

export function IncomeStatement({ companyId }: IncomeStatementProps) {
  const [periodStart, setPeriodStart] = useState(
    new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0]
  );
  const [periodEnd, setPeriodEnd] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    data: incomeStatement,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["income-statement", companyId, periodStart, periodEnd],
    queryFn: async (): Promise<IncomeStatementData | null> => {
      const response = await BaseMethods.postRequest(
        "/api/financial-statements/income-statement",
        {
          businessId: companyId,
          periodStart,
          periodEnd,
          options: { format: "SYSCOHADA" },
        },
        true
      );

      if (!response.ok) {
        if (response.status === 404) {
          return null; // No income statement found
        }
        throw new Error("Failed to generate income statement");
      }

      const data = await response.json();
      return data.data || data;
    },
    enabled: false,
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      await refetch();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExportPDF = async () => {
    if (!incomeStatement) return;

    try {
      // Import jsPDF dynamically to avoid SSR issues
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");

      const element = document.getElementById("income-statement-table");
      if (!element) return;

      const canvas = await html2canvas(element);
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`compte-resultat-${periodStart}-${periodEnd}.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Générateur de Compte de Résultat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="periodStart"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Début de Période
              </label>
              <Input
                id="periodStart"
                type="date"
                value={periodStart}
                onChange={(e) => setPeriodStart(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="periodEnd"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Fin de Période
              </label>
              <Input
                id="periodEnd"
                type="date"
                value={periodEnd}
                onChange={(e) => setPeriodEnd(e.target.value)}
              />
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || isLoading}
                className="w-full flex items-center justify-center"
              >
                {(isGenerating || isLoading) && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isGenerating ? "Génération..." : "Générer Compte de Résultat"}
              </Button>
            </div>
          </div>

          {incomeStatement && (
            <div className="mt-4 flex justify-end">
              <Button variant="outline" onClick={handleExportPDF}>
                <Download className="mr-2 h-4 w-4" />
                Exporter PDF
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {incomeStatement && <IncomeStatementTable data={incomeStatement} />}

      {!incomeStatement && !isLoading && !isGenerating && (
        <Card>
          <CardContent className="text-center py-12">
            <TrendingUp className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucun Compte de Résultat Généré
            </h3>
            <p className="text-gray-600">
              Sélectionnez une période et cliquez sur "Générer Compte de
              Résultat" pour créer un nouveau compte de résultat.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
