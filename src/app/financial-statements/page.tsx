"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import { BalanceSheet } from "../../components/financial-statements/BalanceSheet";
import { IncomeStatement } from "../../components/financial-statements/IncomeStatement";
import { CashFlowStatement } from "../../components/financial-statements/CashFlowStatement";
import { BusinessService } from "../../services/businessService";
import {
  FileText,
  Building2,
  Calculator,
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  Plus,
} from "lucide-react";

interface Business {
  id: string;
  name: string;
  industry: string;
  status: string;
}

function FinancialStatementsPage() {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<
    "balance-sheet" | "income-statement" | "cash-flow"
  >("balance-sheet");

  // Fetch businesses for selection
  const { data: businesses, isLoading: businessesLoading } = useQuery({
    queryKey: ["businesses"],
    queryFn: async () => {
      const response = await BusinessService.getBusinesses();
      if (!response.ok) throw new Error("Failed to fetch businesses");
      const data = await response.json();
      return (data.data || data) as Business[];
    },
  });

  const selectedBusiness = businesses?.find((b) => b.id === selectedBusinessId);

  const tabs = [
    {
      id: "balance-sheet",
      name: "Bilan Comptable",
      icon: FileText,
      description: "État de la situation financière",
    },
    {
      id: "income-statement",
      name: "Compte de Résultat",
      icon: TrendingUp,
      description: "Performance financière",
    },
    {
      id: "cash-flow",
      name: "Tableau de Flux",
      icon: BarChart3,
      description: "Flux de trésorerie",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">États Financiers</h1>
          <p className="text-gray-600 mt-1">
            Générez et consultez les états financiers conformes au SYSCOHADA.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exporter Tout
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouveau Rapport
          </Button>
        </div>
      </div>

      {/* Business Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building2 className="mr-2 h-5 w-5" />
            Sélection de l'Entreprise
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Entreprise
              </label>
              <Select
                value={selectedBusinessId}
                onChange={(e) => setSelectedBusinessId(e.target.value)}
                disabled={businessesLoading}
              >
                <option value="">
                  {businessesLoading
                    ? "Chargement..."
                    : "Sélectionnez une entreprise"}
                </option>
                {businesses?.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name} - {business.industry}
                  </option>
                ))}
              </Select>
            </div>
            {selectedBusiness && (
              <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                <Building2 className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-900">
                    {selectedBusiness.name}
                  </h3>
                  <p className="text-sm text-blue-700">
                    {selectedBusiness.industry}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {selectedBusinessId && (
        <>
          {/* Tabs Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`group inline-flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Icon
                      className={`mr-2 h-5 w-5 ${
                        activeTab === tab.id
                          ? "text-blue-500"
                          : "text-gray-400 group-hover:text-gray-500"
                      }`}
                    />
                    <div className="text-left">
                      <div>{tab.name}</div>
                      <div className="text-xs text-gray-500">
                        {tab.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === "balance-sheet" && (
              <BalanceSheet companyId={selectedBusinessId} />
            )}

            {activeTab === "income-statement" && (
              <IncomeStatement companyId={selectedBusinessId} />
            )}

            {activeTab === "cash-flow" && (
              <CashFlowStatement companyId={selectedBusinessId} />
            )}
          </div>
        </>
      )}

      {/* Empty State */}
      {!selectedBusinessId && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Sélectionnez une Entreprise
            </h3>
            <p className="text-gray-600 mb-6">
              Choisissez une entreprise dans la liste ci-dessus pour générer ses
              états financiers conformes au SYSCOHADA.
            </p>
            {businesses && businesses.length === 0 && (
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Créer une Entreprise
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Information Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calculator className="mr-2 h-5 w-5" />À Propos des États Financiers
            SYSCOHADA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <FileText className="h-4 w-4 mr-2 text-blue-600" />
                Bilan Comptable
              </h4>
              <p className="text-sm text-gray-600">
                Présente la situation patrimoniale de l'entreprise à une date
                donnée, avec les actifs, passifs et capitaux propres.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                Compte de Résultat
              </h4>
              <p className="text-sm text-gray-600">
                Analyse la performance de l'entreprise sur une période, montrant
                les produits, charges et résultats.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 flex items-center">
                <BarChart3 className="h-4 w-4 mr-2 text-purple-600" />
                Tableau de Flux
              </h4>
              <p className="text-sm text-gray-600">
                Retrace les flux de trésorerie liés aux activités
                d'exploitation, d'investissement et de financement.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Conformité SYSCOHADA:</strong> Tous les états financiers
              générés respectent les normes comptables OHADA et peuvent être
              utilisés pour les déclarations officielles.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function FinancialStatementsPageWithProtection() {
  return (
    <ProtectedRoute>
      <FinancialStatementsPage />
    </ProtectedRoute>
  );
}
