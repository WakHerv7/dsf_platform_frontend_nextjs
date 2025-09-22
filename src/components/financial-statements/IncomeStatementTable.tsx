"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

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

interface IncomeStatementTableProps {
  data: IncomeStatementData;
}

export function IncomeStatementTable({ data }: IncomeStatementTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (rate: number) => {
    return `${rate.toFixed(2)}%`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Card id="income-statement-table">
      <CardHeader>
        <CardTitle className="text-center">
          COMPTE DE RÉSULTAT (SYSCOHADA)
        </CardTitle>
        <div className="text-center text-sm text-gray-600">
          Du {formatDate(data.periodStart)} au {formatDate(data.periodEnd)}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                  ÉLÉMENTS
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  Montant (FCFA)
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  % du CA
                </th>
              </tr>
            </thead>
            <tbody>
              {/* PRODUITS D'EXPLOITATION */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-green-50">
                  PRODUITS D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Ventes de marchandises
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.revenue.salesRevenue)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.revenue.salesRevenue / data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Prestations de services
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.revenue.serviceRevenue)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.revenue.serviceRevenue / data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Autres produits d'exploitation
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.revenue.otherRevenue)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.revenue.otherRevenue / data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr className="bg-green-100">
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL PRODUITS D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.revenue.totalRevenue)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  100,00%
                </td>
              </tr>

              {/* CHARGES D'EXPLOITATION */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-red-50">
                  CHARGES D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Coût d'achat des marchandises vendues
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.expenses.costOfGoodsSold)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.costOfGoodsSold /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Salaires et charges sociales
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.expenses.operatingExpenses.salariesAndWages
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.operatingExpenses.salariesAndWages /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Loyers et charges locatives
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.expenses.operatingExpenses.rent)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.operatingExpenses.rent /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Eau, électricité, téléphone
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.expenses.operatingExpenses.utilities)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.operatingExpenses.utilities /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Dotations aux amortissements
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.expenses.operatingExpenses.depreciation)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.operatingExpenses.depreciation /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Autres charges d'exploitation
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.expenses.operatingExpenses.otherOperatingExpenses
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.operatingExpenses.otherOperatingExpenses /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr className="bg-red-100">
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL CHARGES D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(
                    data.expenses.operatingExpenses.totalOperatingExpenses +
                      data.expenses.costOfGoodsSold
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatPercentage(
                    ((data.expenses.operatingExpenses.totalOperatingExpenses +
                      data.expenses.costOfGoodsSold) /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              {/* RÉSULTAT D'EXPLOITATION */}
              <tr className="bg-blue-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  RÉSULTAT D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(data.results.operatingProfit)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatPercentage(data.ratios.operatingProfitMargin)}
                </td>
              </tr>

              {/* CHARGES FINANCIÈRES */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-orange-50">
                  CHARGES FINANCIÈRES
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Intérêts et charges assimilées
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.expenses.financialExpenses.interestExpense
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.financialExpenses.interestExpense /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Frais bancaires
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.expenses.financialExpenses.bankCharges)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.expenses.financialExpenses.bankCharges /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              <tr className="bg-orange-100">
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL CHARGES FINANCIÈRES
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(
                    data.expenses.financialExpenses.totalFinancialExpenses
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatPercentage(
                    (data.expenses.financialExpenses.totalFinancialExpenses /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              {/* RÉSULTAT AVANT IMPÔT */}
              <tr className="bg-purple-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  RÉSULTAT AVANT IMPÔT
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(data.results.netProfitBeforeTax)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatPercentage(
                    (data.results.netProfitBeforeTax /
                      data.revenue.totalRevenue) *
                      100
                  )}
                </td>
              </tr>

              {/* IMPÔT SUR LES BÉNÉFICES */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  Impôt sur les bénéfices
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.results.taxExpense)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatPercentage(
                    (data.results.taxExpense / data.revenue.totalRevenue) * 100
                  )}
                </td>
              </tr>

              {/* RÉSULTAT NET */}
              <tr className="bg-gray-200 font-bold">
                <td className="border border-gray-300 px-4 py-2 font-bold text-lg">
                  RÉSULTAT NET DE L'EXERCICE
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold text-lg">
                  {formatCurrency(data.results.netProfitAfterTax)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold text-lg">
                  {formatPercentage(data.ratios.netProfitMargin)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Financial Ratios */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">Marge Brute</h4>
            <p className="text-2xl font-bold text-green-800">
              {formatPercentage(data.ratios.grossProfitMargin)}
            </p>
            <p className="text-sm text-green-700">
              {formatCurrency(data.results.grossProfit)}
            </p>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">
              Marge Opérationnelle
            </h4>
            <p className="text-2xl font-bold text-blue-800">
              {formatPercentage(data.ratios.operatingProfitMargin)}
            </p>
            <p className="text-sm text-blue-700">
              {formatCurrency(data.results.operatingProfit)}
            </p>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">Marge Nette</h4>
            <p className="text-2xl font-bold text-purple-800">
              {formatPercentage(data.ratios.netProfitMargin)}
            </p>
            <p className="text-sm text-purple-700">
              {formatCurrency(data.results.netProfitAfterTax)}
            </p>
          </div>
        </div>

        {/* Status and Metadata */}
        <div className="mt-6 flex justify-between items-center text-sm text-gray-600">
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
            <span className="font-medium">Dernière mise à jour:</span>{" "}
            {formatDate(data.updatedAt)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
