"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Download, FileText } from "lucide-react";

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

interface TaxResultsTableProps {
  data: TaxCalculationResult;
  taxType: "corporate" | "vat";
}

export function TaxResultsTable({ data, taxType }: TaxResultsTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (rate: number) => {
    return `${rate}%`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleExportPDF = async () => {
    try {
      // Import jsPDF dynamically to avoid SSR issues
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");

      const element = document.getElementById("tax-results-table");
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

      pdf.save(`calcul-impot-${taxType}-${data.taxYear}.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <Card id="tax-results-table">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Résultats du Calcul d'Impôt
          </CardTitle>
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="mr-2 h-4 w-4" />
            Exporter PDF
          </Button>
        </div>
        <div className="text-sm text-gray-600">
          {taxType === "corporate"
            ? "Impôt sur les Sociétés"
            : "Taxe sur la Valeur Ajoutée"}{" "}
          - Année {data.taxYear}
        </div>
      </CardHeader>
      <CardContent>
        {/* Summary Section */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-3">Résumé</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">
                  {taxType === "corporate"
                    ? "Chiffre d'affaires brut:"
                    : "CA HT:"}
                </span>
                <span className="font-medium text-blue-900">
                  {formatCurrency(data.calculations.grossIncome)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">
                  {taxType === "corporate" ? "Déductions:" : "TVA collectée:"}
                </span>
                <span className="font-medium text-blue-900">
                  {formatCurrency(data.calculations.deductions)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">
                  {taxType === "corporate" ? "Base imposable:" : "TVA due:"}
                </span>
                <span className="font-medium text-blue-900">
                  {formatCurrency(data.calculations.taxableIncome)}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">
                  Taux d'imposition:
                </span>
                <span className="font-medium text-blue-900">
                  {formatPercentage(data.calculations.taxRate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-800">Impôt calculé:</span>
                <span className="font-medium text-blue-900">
                  {formatCurrency(data.calculations.taxDue)}
                </span>
              </div>
              {data.calculations.penalties &&
                data.calculations.penalties > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-red-600">Pénalités:</span>
                    <span className="font-medium text-red-700">
                      {formatCurrency(data.calculations.penalties)}
                    </span>
                  </div>
                )}
            </div>
          </div>

          {/* Total Due */}
          <div className="mt-4 pt-4 border-t border-blue-200">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-blue-900">
                Total à payer:
              </span>
              <span className="text-xl font-bold text-blue-900">
                {formatCurrency(data.calculations.totalDue)}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Détail du Calcul</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    Description
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                    Montant (FCFA)
                  </th>
                  {taxType === "corporate" && (
                    <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                      Taux
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {Object.entries(data.breakdown).map(([key, item]) => (
                  <tr key={key}>
                    <td className="border border-gray-300 px-4 py-2">
                      {item.description}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-right">
                      {formatCurrency(item.amount)}
                    </td>
                    {taxType === "corporate" && (
                      <td className="border border-gray-300 px-4 py-2 text-right">
                        {item.rate ? formatPercentage(item.rate) : "-"}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tax Obligations */}
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-semibold text-yellow-900 mb-2">
            Obligations Fiscales
          </h4>
          <div className="text-sm text-yellow-800 space-y-1">
            {taxType === "corporate" ? (
              <>
                <p>
                  • Déclaration à déposer avant le 15 mars de l'année suivante
                </p>
                <p>• Paiement par acomptes provisionnels trimestriels</p>
                <p>• Tenir une comptabilité conforme au SYSCOHADA</p>
                <p>• Conserver les pièces justificatives pendant 10 ans</p>
              </>
            ) : (
              <>
                <p>• Déclaration mensuelle avant le 15 du mois suivant</p>
                <p>• Paiement simultané à la déclaration</p>
                <p>• Facturation obligatoire avec mention de la TVA</p>
                <p>• Tenue d'un registre des achats et des ventes</p>
              </>
            )}
          </div>
        </div>

        {/* Status and Metadata */}
        <div className="flex justify-between items-center text-sm text-gray-600">
          <div>
            <span className="font-medium">Statut:</span>{" "}
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                data.status === "completed"
                  ? "bg-green-100 text-green-800"
                  : data.status === "processing"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {data.status === "completed"
                ? "Terminé"
                : data.status === "processing"
                ? "En cours"
                : "Brouillon"}
            </span>
          </div>
          <div>
            <span className="font-medium">Calculé le:</span>{" "}
            {formatDate(data.createdAt)}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-gray-600">
            <strong>Avertissement:</strong> Ce calcul est fourni à titre
            indicatif uniquement. Les montants réels peuvent varier en fonction
            de votre situation fiscale spécifique, des déductions applicables et
            des réglementations en vigueur. Consultez un expert-comptable ou un
            conseiller fiscal pour une évaluation précise de vos obligations
            fiscales.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
