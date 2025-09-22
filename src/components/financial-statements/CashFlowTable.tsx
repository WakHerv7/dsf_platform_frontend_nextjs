"use client";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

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

interface CashFlowTableProps {
  data: CashFlowData;
}

export function CashFlowTable({ data }: CashFlowTableProps) {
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

  // Mock data for development
  const mockData = {
    ...data,
    operatingActivities: {
      netIncome: 3450000,
      depreciation: 850000,
      accountsReceivableChange: -320000,
      inventoryChange: -180000,
      accountsPayableChange: 240000,
      otherOperatingChanges: 120000,
      totalOperatingCashFlow: 4160000,
    },
    investingActivities: {
      propertyPurchases: -1200000,
      equipmentPurchases: -450000,
      investmentPurchases: -300000,
      assetSales: 150000,
      otherInvestingChanges: -50000,
      totalInvestingCashFlow: -1850000,
    },
    financingActivities: {
      loanProceeds: 800000,
      loanRepayments: -600000,
      equityIssuance: 0,
      dividendPayments: -500000,
      otherFinancingChanges: -100000,
      totalFinancingCashFlow: -400000,
    },
    cashSummary: {
      beginningCash: 1200000,
      netCashChange: 1910000,
      endingCash: 3110000,
    },
  };

  return (
    <Card id="cash-flow-table">
      <CardHeader>
        <CardTitle className="text-center">
          TABLEAU DE FLUX DE TRÉSORERIE (SYSCOHADA)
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
                  FLUX DE TRÉSORERIE
                </th>
                <th className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  Montant (FCFA)
                </th>
              </tr>
            </thead>
            <tbody>
              {/* ACTIVITÉS D'EXPLOITATION */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-blue-50">
                  FLUX DE TRÉSORERIE LIÉS AUX ACTIVITÉS D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Résultat net de l'exercice
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.operatingActivities.netIncome)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Ajustements pour éléments sans effet de trésorerie:
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-12">
                  • Dotations aux amortissements
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.operatingActivities.depreciation)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Variations des éléments du besoin en fonds de roulement:
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-12">
                  • Créances clients et comptes rattachés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.operatingActivities.accountsReceivableChange
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-12">
                  • Stocks et en-cours
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.operatingActivities.inventoryChange)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-12">
                  • Dettes fournisseurs et comptes rattachés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.operatingActivities.accountsPayableChange
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-12">
                  • Autres variations d'exploitation
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.operatingActivities.otherOperatingChanges
                  )}
                </td>
              </tr>

              <tr className="bg-blue-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  FLUX NET DE TRÉSORERIE D'EXPLOITATION
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(
                    mockData.operatingActivities.totalOperatingCashFlow
                  )}
                </td>
              </tr>

              {/* ACTIVITÉS D'INVESTISSEMENT */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-green-50">
                  FLUX DE TRÉSORERIE LIÉS AUX ACTIVITÉS D'INVESTISSEMENT
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Acquisitions d'immobilisations corporelles
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.investingActivities.propertyPurchases
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Acquisitions d'équipements
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.investingActivities.equipmentPurchases
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Acquisitions d'immobilisations financières
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.investingActivities.investmentPurchases
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Cessions d'actifs immobilisés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.investingActivities.assetSales)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Autres flux d'investissement
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.investingActivities.otherInvestingChanges
                  )}
                </td>
              </tr>

              <tr className="bg-green-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  FLUX NET DE TRÉSORERIE D'INVESTISSEMENT
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(
                    mockData.investingActivities.totalInvestingCashFlow
                  )}
                </td>
              </tr>

              {/* ACTIVITÉS DE FINANCEMENT */}
              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold bg-purple-50">
                  FLUX DE TRÉSORERIE LIÉS AUX ACTIVITÉS DE FINANCEMENT
                </td>
                <td className="border border-gray-300 px-4 py-2"></td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Emprunts contractés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.financingActivities.loanProceeds)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Remboursements d'emprunts
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.financingActivities.loanRepayments)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Augmentation de capital
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(mockData.financingActivities.equityIssuance)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Dividendes versés
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.financingActivities.dividendPayments
                  )}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 pl-8">
                  Autres flux de financement
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right">
                  {formatCurrency(
                    mockData.financingActivities.otherFinancingChanges
                  )}
                </td>
              </tr>

              <tr className="bg-purple-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  FLUX NET DE TRÉSORERIE DE FINANCEMENT
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(
                    mockData.financingActivities.totalFinancingCashFlow
                  )}
                </td>
              </tr>

              {/* VARIATION DE TRÉSORERIE */}
              <tr className="bg-gray-100">
                <td className="border border-gray-300 px-4 py-2 font-bold">
                  VARIATION NETTE DE TRÉSORERIE
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold">
                  {formatCurrency(mockData.cashSummary.netCashChange)}
                </td>
              </tr>

              <tr>
                <td className="border border-gray-300 px-4 py-2 font-semibold">
                  Trésorerie en début d'exercice
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">
                  {formatCurrency(mockData.cashSummary.beginningCash)}
                </td>
              </tr>

              <tr className="bg-gray-200">
                <td className="border border-gray-300 px-4 py-2 font-bold text-lg">
                  TRÉSORERIE EN FIN D'EXERCICE
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-bold text-lg">
                  {formatCurrency(mockData.cashSummary.endingCash)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Cash Flow Analysis */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">
              Flux d'Exploitation
            </h4>
            <p className="text-2xl font-bold text-blue-800">
              {formatCurrency(
                mockData.operatingActivities.totalOperatingCashFlow
              )}
            </p>
            <p className="text-sm text-blue-700">
              {mockData.operatingActivities.totalOperatingCashFlow > 0
                ? "Positif"
                : "Négatif"}
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">
              Flux d'Investissement
            </h4>
            <p className="text-2xl font-bold text-green-800">
              {formatCurrency(
                mockData.investingActivities.totalInvestingCashFlow
              )}
            </p>
            <p className="text-sm text-green-700">
              {mockData.investingActivities.totalInvestingCashFlow > 0
                ? "Positif"
                : "Négatif"}
            </p>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-semibold text-purple-900 mb-2">
              Flux de Financement
            </h4>
            <p className="text-2xl font-bold text-purple-800">
              {formatCurrency(
                mockData.financingActivities.totalFinancingCashFlow
              )}
            </p>
            <p className="text-sm text-purple-700">
              {mockData.financingActivities.totalFinancingCashFlow > 0
                ? "Positif"
                : "Négatif"}
            </p>
          </div>
        </div>

        {/* Analysis and Interpretation */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-semibold text-yellow-900 mb-2">
            Analyse des Flux de Trésorerie
          </h4>
          <div className="text-sm text-yellow-800 space-y-2">
            <p>
              <strong>Flux d'exploitation positifs:</strong> L'entreprise génère
              de la trésorerie à partir de ses activités principales, signe de
              bonne santé opérationnelle.
            </p>
            <p>
              <strong>Flux d'investissement négatifs:</strong> L'entreprise
              investit dans ses actifs immobilisés pour soutenir sa croissance
              future.
            </p>
            <p>
              <strong>Flux de financement négatifs:</strong> L'entreprise
              rembourse ses dettes et verse des dividendes, réduisant son
              endettement.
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
