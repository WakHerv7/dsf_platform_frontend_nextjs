"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Download, BarChart3, Loader2 } from "lucide-react";
import { CashFlowTable } from "./CashFlowTable";
import BaseMethods from "../../services/baseMethods";

interface CashFlowStatementProps {
  companyId: string;
}

interface CashFlowData {
  id: string;
  businessId: string;
  periodStart: string;
  periodEnd: string;
  operatingActivities: {
    netIncome: number;
    depreciation: number;
    accountsReceivableChange: number;
    inventoryChange: number;
    accountsPayableChange: number;
    otherOperatingChanges: number;
    totalOperatingCashFlow: number;
  };
  investingActivities: {
    propertyPurchases: number;
    equipmentPurchases: number;
    investmentPurchases: number;
    assetSales: number;
    otherInvestingChanges: number;
    totalInvestingCashFlow: number;
  };
  financingActivities: {
    loanProceeds: number;
    loanRepayments: number;
    equityIssuance: number;
    dividendPayments: number;
    otherFinancingChanges: number;
    totalFinancingCashFlow: number;
  };
  cashSummary: {
    beginningCash: number;
    netCashChange: number;
    endingCash: number;
  };
  status: "draft" | "completed" | "processing";
  createdAt: string;
  updatedAt: string;
}

export function CashFlowStatement({ companyId }: CashFlowStatementProps) {
  const [periodStart, setPeriodStart] = useState(
    new Date(new Date().getFullYear(), 0, 1).toISOString().split("T")[0]
  );
  const [periodEnd, setPeriodEnd] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    data: cashFlowStatement,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["cash-flow-statement", companyId, periodStart, periodEnd],
    queryFn: async (): Promise<CashFlowData | null> => {
      const response = await BaseMethods.postRequest(
        "/api/financial-statements/cash-flow",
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
          return null; // No cash flow statement found
        }
        throw new Error("Failed to generate cash flow statement");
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
    if (!cashFlowStatement) return;

    try {
      // Import jsPDF dynamically to avoid SSR issues
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");

      const element = document.getElementById("cash-flow-table");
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

      pdf.save(`tableau-flux-tresorerie-${periodStart}-${periodEnd}.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="mr-2 h-5 w-5" />
            Générateur de Tableau de Flux de Trésorerie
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
                {isGenerating ? "Génération..." : "Générer Tableau de Flux"}
              </Button>
            </div>
          </div>

          {cashFlowStatement && (
            <div className="mt-4 flex justify-end">
              <Button variant="outline" onClick={handleExportPDF}>
                <Download className="mr-2 h-4 w-4" />
                Exporter PDF
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {cashFlowStatement && <CashFlowTable data={cashFlowStatement} />}

      {!cashFlowStatement && !isLoading && !isGenerating && (
        <Card>
          <CardContent className="text-center py-12">
            <BarChart3 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucun Tableau de Flux Généré
            </h3>
            <p className="text-gray-600">
              Sélectionnez une période et cliquez sur "Générer Tableau de Flux"
              pour créer un nouveau tableau de flux de trésorerie.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Information Panel */}
      <Card>
        <CardHeader>
          <CardTitle>À Propos du Tableau de Flux de Trésorerie</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-blue-600">
                Activités d'Exploitation
              </h4>
              <p className="text-sm text-gray-600">
                Flux de trésorerie générés par les activités principales de
                l'entreprise : ventes, achats, salaires, etc.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-green-600">
                Activités d'Investissement
              </h4>
              <p className="text-sm text-gray-600">
                Flux liés aux acquisitions et cessions d'actifs immobilisés,
                investissements financiers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-purple-600">
                Activités de Financement
              </h4>
              <p className="text-sm text-gray-600">
                Flux provenant des relations avec les actionnaires et les
                créanciers financiers.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Méthode Indirecte:</strong> Le tableau de flux de
              trésorerie est établi selon la méthode indirecte, partant du
              résultat net et ajustant les éléments non monétaires conformément
              aux normes SYSCOHADA.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
