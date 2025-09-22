"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Download, FileText, Loader2 } from "lucide-react";
import { BalanceSheetTable } from "./BalanceSheetTable";
import { balanceSheetUrls } from "../../services/urls";
import BaseMethods from "../../services/baseMethods";

interface BalanceSheetProps {
  companyId: string;
}

interface BalanceSheetData {
  id: string;
  businessId: string;
  asOfDate: string;
  assets: {
    currentAssets: {
      cash: number;
      accountsReceivable: number;
      inventory: number;
      prepaidExpenses: number;
      total: number;
    };
    nonCurrentAssets: {
      propertyPlantEquipment: number;
      intangibleAssets: number;
      investments: number;
      total: number;
    };
    totalAssets: number;
  };
  liabilities: {
    currentLiabilities: {
      accountsPayable: number;
      shortTermDebt: number;
      accruedExpenses: number;
      total: number;
    };
    nonCurrentLiabilities: {
      longTermDebt: number;
      deferredTaxLiabilities: number;
      total: number;
    };
    totalLiabilities: number;
  };
  equity: {
    shareCapital: number;
    retainedEarnings: number;
    totalEquity: number;
  };
  status: "draft" | "completed" | "processing";
  createdAt: string;
  updatedAt: string;
}

export function BalanceSheet({ companyId }: BalanceSheetProps) {
  const [asOfDate, setAsOfDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const {
    data: balanceSheet,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["balance-sheet", companyId, asOfDate],
    queryFn: async (): Promise<BalanceSheetData | null> => {
      const response = await BaseMethods.postRequest(
        "/api/financial-statements/balance-sheet",
        {
          businessId: companyId,
          asOfDate,
          options: { format: "SYSCOHADA" },
        },
        true
      );

      if (!response.ok) {
        if (response.status === 404) {
          return null; // No balance sheet found
        }
        throw new Error("Failed to generate balance sheet");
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
    if (!balanceSheet) return;

    try {
      // Import jsPDF dynamically to avoid SSR issues
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");

      const element = document.getElementById("balance-sheet-table");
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

      pdf.save(`balance-sheet-${asOfDate}.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Balance Sheet Generator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end space-x-4">
            <div className="flex-1 max-w-xs">
              <label
                htmlFor="asOfDate"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                As of Date
              </label>
              <Input
                id="asOfDate"
                type="date"
                value={asOfDate}
                onChange={(e) => setAsOfDate(e.target.value)}
              />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={isGenerating || isLoading}
              className="flex items-center"
            >
              {(isGenerating || isLoading) && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isGenerating ? "Generating..." : "Generate Balance Sheet"}
            </Button>

            {balanceSheet && (
              <Button variant="outline" onClick={handleExportPDF}>
                <Download className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {balanceSheet && <BalanceSheetTable data={balanceSheet} />}

      {!balanceSheet && !isLoading && !isGenerating && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Balance Sheet Generated
            </h3>
            <p className="text-gray-600">
              Select a date and click "Generate Balance Sheet" to create a new
              balance sheet.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
