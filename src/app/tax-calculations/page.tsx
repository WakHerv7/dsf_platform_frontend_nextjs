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
import { TaxCalculator } from "../../components/tax-calculations/TaxCalculator";
import { BusinessService } from "../../services/businessService";
import {
  Calculator,
  Building2,
  FileText,
  TrendingUp,
  AlertCircle,
  Download,
  Plus,
  Calendar,
  DollarSign,
} from "lucide-react";

interface Business {
  id: string;
  name: string;
  industry: string;
  status: string;
}

function TaxCalculationsPage() {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>("");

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

  const taxTypes = [
    {
      id: "corporate",
      name: "Impôt sur les Sociétés",
      description: "Calcul de l'IS basé sur le bénéfice imposable",
      rate: "30%",
      icon: Building2,
      color: "blue",
    },
    {
      id: "vat",
      name: "Taxe sur la Valeur Ajoutée",
      description: "Calcul de la TVA sur le chiffre d'affaires",
      rate: "19,25%",
      icon: Calculator,
      color: "green",
    },
  ];

  const upcomingDeadlines = [
    {
      type: "TVA",
      date: "2024-02-15",
      description: "Déclaration TVA Janvier 2024",
      status: "urgent",
    },
    {
      type: "IS",
      date: "2024-03-15",
      description: "Déclaration IS 2023",
      status: "upcoming",
    },
    {
      type: "TVA",
      date: "2024-03-15",
      description: "Déclaration TVA Février 2024",
      status: "upcoming",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200";
      case "upcoming":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calculs d'Impôts</h1>
          <p className="text-gray-600 mt-1">
            Calculez vos obligations fiscales conformément à la réglementation
            camerounaise.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Historique
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouveau Calcul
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

      {/* Tax Calculator */}
      {selectedBusinessId && <TaxCalculator companyId={selectedBusinessId} />}

      {/* Tax Types Overview */}
      {!selectedBusinessId && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {taxTypes.map((taxType) => {
            const Icon = taxType.icon;
            return (
              <Card
                key={taxType.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-${taxType.color}-100`}>
                      <Icon className={`h-6 w-6 text-${taxType.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {taxType.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {taxType.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-500">
                          Taux standard:
                        </span>
                        <span
                          className={`px-2 py-1 text-sm font-medium rounded-full bg-${taxType.color}-100 text-${taxType.color}-800`}
                        >
                          {taxType.rate}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Upcoming Deadlines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Échéances Fiscales
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingDeadlines.map((deadline, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${getStatusColor(
                  deadline.status
                )}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <AlertCircle className="h-5 w-5" />
                    <div>
                      <h4 className="font-medium">{deadline.description}</h4>
                      <p className="text-sm opacity-75">
                        Type: {deadline.type}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {new Date(deadline.date).toLocaleDateString("fr-FR")}
                    </p>
                    <p className="text-sm opacity-75">
                      {deadline.status === "urgent" ? "Urgent" : "À venir"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      {!selectedBusinessId && (
        <Card>
          <CardContent className="text-center py-12">
            <Calculator className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Sélectionnez une Entreprise
            </h3>
            <p className="text-gray-600 mb-6">
              Choisissez une entreprise dans la liste ci-dessus pour calculer
              ses obligations fiscales.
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

      {/* Tax Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="mr-2 h-5 w-5" />
            Informations Fiscales - Cameroun
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Corporate Tax Info */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <Building2 className="h-4 w-4 mr-2 text-blue-600" />
                Impôt sur les Sociétés
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Taux normal:</span>
                  <span className="font-medium">30%</span>
                </div>
                <div className="flex justify-between">
                  <span>PME (CA {"<"} 1 Mrd FCFA):</span>
                  <span className="font-medium">25%</span>
                </div>
                <div className="flex justify-between">
                  <span>Entreprises nouvelles:</span>
                  <span className="font-medium">15% (2 ans)</span>
                </div>
                <div className="flex justify-between">
                  <span>Déclaration:</span>
                  <span className="font-medium">Avant le 15 mars</span>
                </div>
              </div>
            </div>

            {/* VAT Info */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <Calculator className="h-4 w-4 mr-2 text-green-600" />
                Taxe sur la Valeur Ajoutée
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Taux normal:</span>
                  <span className="font-medium">19,25%</span>
                </div>
                <div className="flex justify-between">
                  <span>Produits de base:</span>
                  <span className="font-medium">0%</span>
                </div>
                <div className="flex justify-between">
                  <span>Seuil d'assujettissement:</span>
                  <span className="font-medium">50M FCFA</span>
                </div>
                <div className="flex justify-between">
                  <span>Déclaration:</span>
                  <span className="font-medium">Mensuelle (15)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Important:</strong> Ces informations sont données à titre
              indicatif. Les taux et obligations peuvent évoluer. Consultez
              toujours la Direction Générale des Impôts ou un expert-comptable
              pour des informations à jour.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function TaxCalculationsPageWithProtection() {
  return (
    <ProtectedRoute>
      <TaxCalculationsPage />
    </ProtectedRoute>
  );
}
