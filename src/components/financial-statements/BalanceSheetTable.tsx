"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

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

interface BalanceSheetTableProps {
  data: BalanceSheetData;
}

export function BalanceSheetTable({ data }: BalanceSheetTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Card id="balance-sheet-table">
      <CardHeader>
        <CardTitle className="text-center">
          BILAN COMPTABLE (SYSCOHADA)
        </CardTitle>
        <div className="text-center text-sm text-gray-600">
          Au {formatDate(data.asOfDate)}
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-50">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                  ACTIF
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  Montant (FCFA)
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                  PASSIF
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  Montant (FCFA)
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Current Assets vs Current Liabilities */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-blue-50">
                  ACTIF CIRCULANT
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-red-50">
                  PASSIF CIRCULANT
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Trésorerie et équivalents
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.assets.currentAssets.cash)}
                </td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Fournisseurs et comptes rattachés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.liabilities.currentLiabilities.accountsPayable
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Clients et comptes rattachés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.assets.currentAssets.accountsReceivable)}
                </td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Dettes financières à court terme
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.liabilities.currentLiabilities.shortTermDebt
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Stocks et en-cours
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.assets.currentAssets.inventory)}
                </td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Autres dettes d'exploitation
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.liabilities.currentLiabilities.accruedExpenses
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Charges constatées d'avance
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.assets.currentAssets.prepaidExpenses)}
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr className="bg-blue-100">
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL ACTIF CIRCULANT
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.assets.currentAssets.total)}
                </td>
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL PASSIF CIRCULANT
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.liabilities.currentLiabilities.total)}
                </td>
              </tr>

              {/* Non-Current Assets vs Non-Current Liabilities */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-blue-50">
                  ACTIF IMMOBILISE
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-red-50">
                  DETTES FINANCIERES
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Immobilisations corporelles
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.assets.nonCurrentAssets.propertyPlantEquipment
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Emprunts et dettes à long terme
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.liabilities.nonCurrentLiabilities.longTermDebt
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Immobilisations incorporelles
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.assets.nonCurrentAssets.intangibleAssets
                  )}
                </td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Impôts différés passifs
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    data.liabilities.nonCurrentLiabilities
                      .deferredTaxLiabilities
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Immobilisations financières
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.assets.nonCurrentAssets.investments)}
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr className="bg-blue-100">
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL ACTIF IMMOBILISE
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.assets.nonCurrentAssets.total)}
                </td>
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL DETTES FINANCIERES
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.liabilities.nonCurrentLiabilities.total)}
                </td>
              </tr>

              {/* Empty row for spacing */}
              <tr>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-green-50">
                  CAPITAUX PROPRES
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Capital social
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.equity.shareCapital)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Résultats mis en réserves
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(data.equity.retainedEarnings)}
                </td>
              </tr>

              <tr className="bg-green-100">
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2"></td>
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  TOTAL CAPITAUX PROPRES
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(data.equity.totalEquity)}
                </td>
              </tr>

              {/* Totals */}
              <tr className="bg-gray-200 font-bold">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  TOTAL ACTIF
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(data.assets.totalAssets)}
                </td>
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  TOTAL PASSIF
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(
                    data.liabilities.totalLiabilities + data.equity.totalEquity
                  )}
                </td>
              </tr>
            </tbody>
          </table>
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

        {/* Balance Check */}
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="font-medium">Vérification d'équilibre:</span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                data.assets.totalAssets ===
                data.liabilities.totalLiabilities + data.equity.totalEquity
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {data.assets.totalAssets ===
              data.liabilities.totalLiabilities + data.equity.totalEquity
                ? "✓ Équilibré"
                : "⚠ Déséquilibré"}
            </span>
          </div>
          {data.assets.totalAssets !==
            data.liabilities.totalLiabilities + data.equity.totalEquity && (
            <div className="mt-2 text-sm text-red-600">
              Écart:{" "}
              {formatCurrency(
                data.assets.totalAssets -
                  (data.liabilities.totalLiabilities + data.equity.totalEquity)
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
