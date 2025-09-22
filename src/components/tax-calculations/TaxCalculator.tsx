"use client";

import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Select } from "../ui/Select";
import { Calculator, FileText, Loader2 } from "lucide-react";
import { TaxResultsTable } from "./TaxResultsTable";
import BaseMethods from "../../services/baseMethods";

interface TaxCalculatorProps {
  companyId: string;
}

interface TaxCalculationResult {
  id: string;
  businessId: string;
  taxType: "corporate" | "vat";
  taxYear: number;
  calculations: {
    grossIncome: number;
    deductions: number;
    taxableIncome: number;
    taxRate: number;
    taxDue: number;
    penalties?: number;
    totalDue: number;
  };
  breakdown: {
    [key: string]: {
      description: string;
      amount: number;
      rate?: number;
    };
  };
  status: "draft" | "completed" | "processing";
  createdAt: string;
  updatedAt: string;
}

export function TaxCalculator({ companyId }: TaxCalculatorProps) {
  const [taxYear, setTaxYear] = useState(new Date().getFullYear());
  const [taxType, setTaxType] = useState<"corporate" | "vat">("corporate");

  const calculateTaxMutation = useMutation({
    mutationFn: async ({
      type,
      year,
    }: {
      type: string;
      year: number;
    }): Promise<TaxCalculationResult> => {
      const endpoint =
        type === "corporate"
          ? "/api/tax-calculations/corporate-tax"
          : "/api/tax-calculations/vat";

      const response = await BaseMethods.postRequest(
        endpoint,
        {
          businessId: companyId,
          taxYear: year,
        },
        true
      );

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Tax calculation failed");
      }

      const data = await response.json();
      return data.data || data;
    },
  });

  const handleCalculate = () => {
    calculateTaxMutation.mutate({ type: taxType, year: taxYear });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calculator className="mr-2 h-5 w-5" />
            Calculateur d'Impôts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Type d'Impôt
              </label>
              <Select
                value={taxType}
                onChange={(e) =>
                  setTaxType(e.target.value as "corporate" | "vat")
                }
              >
                <option value="corporate">Impôt sur les Sociétés</option>
                <option value="vat">TVA</option>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Année Fiscale
              </label>
              <Select
                value={taxYear.toString()}
                onChange={(e) => setTaxYear(parseInt(e.target.value))}
              >
                {years.map((year) => (
                  <option key={year} value={year.toString()}>
                    {year}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleCalculate}
                disabled={calculateTaxMutation.isPending}
                className="w-full flex items-center justify-center"
              >
                {calculateTaxMutation.isPending && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {calculateTaxMutation.isPending
                  ? "Calcul en cours..."
                  : "Calculer l'Impôt"}
              </Button>
            </div>
          </div>

          {/* Tax Information */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">
              {taxType === "corporate"
                ? "Impôt sur les Sociétés (IS)"
                : "Taxe sur la Valeur Ajoutée (TVA)"}
            </h4>
            <p className="text-sm text-blue-800">
              {taxType === "corporate"
                ? "L'impôt sur les sociétés est calculé sur le bénéfice net imposable de l'entreprise. Le taux standard est de 30% au Cameroun."
                : "La TVA est calculée sur le chiffre d'affaires. Le taux standard est de 19,25% au Cameroun."}
            </p>
          </div>

          {/* Error Display */}
          {calculateTaxMutation.error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">
                {calculateTaxMutation.error instanceof Error
                  ? calculateTaxMutation.error.message
                  : "Une erreur est survenue lors du calcul"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {calculateTaxMutation.data && (
        <TaxResultsTable data={calculateTaxMutation.data} taxType={taxType} />
      )}

      {/* Tax Rates Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Barème des Taux d'Imposition
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Corporate Tax Rates */}
            <div>
              <h4 className="font-semibold mb-3">Impôt sur les Sociétés</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Taux normal:</span>
                  <span className="font-medium">30%</span>
                </div>
                <div className="flex justify-between">
                  <span>PME (CA {"<"} 1 milliard FCFA):</span>
                  <span className="font-medium">25%</span>
                </div>
                <div className="flex justify-between">
                  <span>Entreprises nouvelles (2 premières années):</span>
                  <span className="font-medium">15%</span>
                </div>
              </div>
            </div>

            {/* VAT Rates */}
            <div>
              <h4 className="font-semibold mb-3">TVA</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Taux normal:</span>
                  <span className="font-medium">19,25%</span>
                </div>
                <div className="flex justify-between">
                  <span>Produits de première nécessité:</span>
                  <span className="font-medium">0%</span>
                </div>
                <div className="flex justify-between">
                  <span>Services financiers:</span>
                  <span className="font-medium">Exonéré</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Les taux peuvent varier selon la nature de
              l'activité et les dispositions fiscales en vigueur. Consultez un
              expert-comptable pour des calculs précis.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
