"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import {
  FileText,
  Download,
  Calendar,
  Building2,
  BarChart3,
  PieChart,
  TrendingUp,
  Settings,
  Play,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Eye,
  Share,
  Archive,
} from "lucide-react";
import { toast } from "react-hot-toast";

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: "financial" | "tax" | "compliance" | "custom";
  category: string;
  frequency: "manual" | "daily" | "weekly" | "monthly" | "quarterly" | "yearly";
  format: "pdf" | "excel" | "csv" | "json";
  parameters: ReportParameter[];
  estimatedTime: number; // in minutes
  lastGenerated?: string;
  isActive: boolean;
}

interface ReportParameter {
  id: string;
  name: string;
  type: "text" | "date" | "select" | "number" | "boolean";
  required: boolean;
  defaultValue?: any;
  options?: string[];
  description: string;
}

interface GeneratedReport {
  id: string;
  templateId: string;
  templateName: string;
  businessId: string;
  businessName: string;
  generatedAt: string;
  generatedBy: string;
  status: "generating" | "completed" | "failed" | "scheduled";
  progress: number;
  fileUrl?: string;
  fileSize?: number;
  parameters: Record<string, any>;
  error?: string;
}

interface ReportGeneratorProps {
  businessId?: string;
}

export function ReportGenerator({ businessId }: ReportGeneratorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string>("");
  const [parameters, setParameters] = useState<Record<string, any>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "templates" | "history" | "scheduled"
  >("templates");

  // Mock templates data
  const mockTemplates: ReportTemplate[] = [
    {
      id: "balance-sheet-report",
      name: "Rapport de Bilan SYSCOHADA",
      description:
        "Génère un bilan comptable conforme aux normes SYSCOHADA avec analyse détaillée",
      type: "financial",
      category: "États Financiers",
      frequency: "monthly",
      format: "pdf",
      estimatedTime: 3,
      parameters: [
        {
          id: "period",
          name: "Période",
          type: "date",
          required: true,
          description: "Date de fin de la période comptable",
        },
        {
          id: "includeAnalysis",
          name: "Inclure l'analyse",
          type: "boolean",
          required: false,
          defaultValue: true,
          description: "Inclure l'analyse des ratios financiers",
        },
        {
          id: "format",
          name: "Format de sortie",
          type: "select",
          required: true,
          defaultValue: "pdf",
          options: ["pdf", "excel"],
          description: "Format du fichier généré",
        },
      ],
      lastGenerated: "2024-01-15T10:30:00Z",
      isActive: true,
    },
    {
      id: "tax-declaration",
      name: "Déclaration Fiscale TVA",
      description:
        "Génère la déclaration de TVA mensuelle pour les autorités fiscales",
      type: "tax",
      category: "Fiscalité",
      frequency: "monthly",
      format: "pdf",
      estimatedTime: 5,
      parameters: [
        {
          id: "month",
          name: "Mois",
          type: "select",
          required: true,
          options: [
            "01",
            "02",
            "03",
            "04",
            "05",
            "06",
            "07",
            "08",
            "09",
            "10",
            "11",
            "12",
          ],
          description: "Mois de déclaration",
        },
        {
          id: "year",
          name: "Année",
          type: "number",
          required: true,
          defaultValue: 2024,
          description: "Année de déclaration",
        },
      ],
      lastGenerated: "2024-01-10T14:20:00Z",
      isActive: true,
    },
    {
      id: "income-statement-analysis",
      name: "Analyse du Compte de Résultat",
      description:
        "Rapport détaillé d'analyse de performance avec ratios et tendances",
      type: "financial",
      category: "Analyse",
      frequency: "quarterly",
      format: "pdf",
      estimatedTime: 7,
      parameters: [
        {
          id: "startDate",
          name: "Date de début",
          type: "date",
          required: true,
          description: "Début de la période d'analyse",
        },
        {
          id: "endDate",
          name: "Date de fin",
          type: "date",
          required: true,
          description: "Fin de la période d'analyse",
        },
        {
          id: "compareWithPrevious",
          name: "Comparer avec période précédente",
          type: "boolean",
          required: false,
          defaultValue: true,
          description: "Inclure la comparaison avec la période précédente",
        },
      ],
      isActive: true,
    },
    {
      id: "compliance-report",
      name: "Rapport de Conformité OHADA",
      description: "Vérification de la conformité aux normes comptables OHADA",
      type: "compliance",
      category: "Conformité",
      frequency: "yearly",
      format: "pdf",
      estimatedTime: 10,
      parameters: [
        {
          id: "fiscalYear",
          name: "Exercice fiscal",
          type: "number",
          required: true,
          defaultValue: 2024,
          description: "Année de l'exercice fiscal",
        },
        {
          id: "includeRecommendations",
          name: "Inclure les recommandations",
          type: "boolean",
          required: false,
          defaultValue: true,
          description: "Inclure les recommandations d'amélioration",
        },
      ],
      isActive: true,
    },
  ];

  // Mock generated reports data
  const mockReports: GeneratedReport[] = [
    {
      id: "report-1",
      templateId: "balance-sheet-report",
      templateName: "Rapport de Bilan SYSCOHADA",
      businessId: "business-1",
      businessName: "TechCorp Inc.",
      generatedAt: "2024-01-15T10:30:00Z",
      generatedBy: "Jean Dupont",
      status: "completed",
      progress: 100,
      fileUrl: "/reports/balance-sheet-2024-01.pdf",
      fileSize: 2048576,
      parameters: {
        period: "2024-01-31",
        includeAnalysis: true,
        format: "pdf",
      },
    },
    {
      id: "report-2",
      templateId: "tax-declaration",
      templateName: "Déclaration Fiscale TVA",
      businessId: "business-1",
      businessName: "TechCorp Inc.",
      generatedAt: "2024-01-10T14:20:00Z",
      generatedBy: "Marie Martin",
      status: "completed",
      progress: 100,
      fileUrl: "/reports/tax-declaration-2024-01.pdf",
      fileSize: 1536000,
      parameters: { month: "01", year: 2024 },
    },
    {
      id: "report-3",
      templateId: "income-statement-analysis",
      templateName: "Analyse du Compte de Résultat",
      businessId: "business-2",
      businessName: "FinancePlus Ltd.",
      generatedAt: "2024-01-08T09:15:00Z",
      generatedBy: "Pierre Durand",
      status: "generating",
      progress: 65,
      parameters: {
        startDate: "2023-10-01",
        endDate: "2023-12-31",
        compareWithPrevious: true,
      },
    },
  ];

  const { data: templates = mockTemplates } = useQuery({
    queryKey: ["report-templates"],
    queryFn: async () => mockTemplates,
  });

  const { data: reports = mockReports } = useQuery({
    queryKey: ["generated-reports", businessId],
    queryFn: async () => mockReports,
  });

  const selectedTemplateData = templates.find((t) => t.id === selectedTemplate);

  const handleParameterChange = (paramId: string, value: any) => {
    setParameters((prev) => ({ ...prev, [paramId]: value }));
  };

  const handleGenerateReport = async () => {
    if (!selectedTemplateData) return;

    setIsGenerating(true);
    try {
      // Simulate report generation
      toast.success("Génération du rapport démarrée");

      // Mock progress updates
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        // In real implementation, this would be handled by WebSocket or polling
      }

      toast.success("Rapport généré avec succès");
    } catch (error) {
      toast.error("Erreur lors de la génération du rapport");
    } finally {
      setIsGenerating(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "generating":
        return "bg-blue-100 text-blue-800";
      case "failed":
        return "bg-red-100 text-red-800";
      case "scheduled":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "generating":
        return <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />;
      case "failed":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case "scheduled":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "financial":
        return <BarChart3 className="h-5 w-5 text-blue-600" />;
      case "tax":
        return <FileText className="h-5 w-5 text-orange-600" />;
      case "compliance":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      default:
        return <PieChart className="h-5 w-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Générateur de Rapports
          </h2>
          <p className="text-gray-600">
            Créez des rapports financiers et fiscaux professionnels
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Paramètres
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: "templates", name: "Modèles", icon: FileText },
            { id: "history", name: "Historique", icon: Clock },
            { id: "scheduled", name: "Programmés", icon: Calendar },
          ].map((tab) => {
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
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Templates Tab */}
      {activeTab === "templates" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Template Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Modèles de Rapports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedTemplate === template.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        {getTypeIcon(template.type)}
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {template.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {template.description}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />~
                              {template.estimatedTime} min
                            </span>
                            <span className="px-2 py-1 bg-gray-100 rounded">
                              {template.category}
                            </span>
                            <span className="px-2 py-1 bg-gray-100 rounded">
                              {template.format.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                      {template.lastGenerated && (
                        <div className="text-xs text-gray-500">
                          Dernière génération:
                          <br />
                          {formatDate(template.lastGenerated)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Parameter Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>
                {selectedTemplateData
                  ? "Configuration du Rapport"
                  : "Sélectionnez un Modèle"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedTemplateData ? (
                <div className="space-y-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">
                      {selectedTemplateData.name}
                    </h3>
                    <p className="text-sm text-blue-800">
                      {selectedTemplateData.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {selectedTemplateData.parameters.map((param) => (
                      <div key={param.id}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {param.name}
                          {param.required && (
                            <span className="text-red-500 ml-1">*</span>
                          )}
                        </label>
                        <p className="text-xs text-gray-500 mb-2">
                          {param.description}
                        </p>

                        {param.type === "text" && (
                          <Input
                            value={
                              parameters[param.id] || param.defaultValue || ""
                            }
                            onChange={(e) =>
                              handleParameterChange(param.id, e.target.value)
                            }
                            placeholder={`Entrez ${param.name.toLowerCase()}`}
                          />
                        )}

                        {param.type === "date" && (
                          <Input
                            type="date"
                            value={
                              parameters[param.id] || param.defaultValue || ""
                            }
                            onChange={(e) =>
                              handleParameterChange(param.id, e.target.value)
                            }
                          />
                        )}

                        {param.type === "number" && (
                          <Input
                            type="number"
                            value={
                              parameters[param.id] || param.defaultValue || ""
                            }
                            onChange={(e) =>
                              handleParameterChange(
                                param.id,
                                parseInt(e.target.value)
                              )
                            }
                          />
                        )}

                        {param.type === "select" && (
                          <Select
                            value={
                              parameters[param.id] || param.defaultValue || ""
                            }
                            onChange={(e) =>
                              handleParameterChange(param.id, e.target.value)
                            }
                          >
                            <option value="">Sélectionnez...</option>
                            {param.options?.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </Select>
                        )}

                        {param.type === "boolean" && (
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              checked={
                                parameters[param.id] ??
                                param.defaultValue ??
                                false
                              }
                              onChange={(e) =>
                                handleParameterChange(
                                  param.id,
                                  e.target.checked
                                )
                              }
                              className="rounded border-gray-300"
                            />
                            <span className="ml-2 text-sm text-gray-700">
                              Activer cette option
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t">
                    <Button
                      onClick={handleGenerateReport}
                      disabled={isGenerating}
                      className="w-full"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Génération en cours...
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Générer le Rapport
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Aucun Modèle Sélectionné
                  </h3>
                  <p className="text-gray-600">
                    Choisissez un modèle de rapport dans la liste pour
                    configurer ses paramètres.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* History Tab */}
      {activeTab === "history" && (
        <Card>
          <CardHeader>
            <CardTitle>Historique des Rapports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    {getStatusIcon(report.status)}
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {report.templateName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {report.businessName} • Généré par {report.generatedBy}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(report.generatedAt)}
                        {report.fileSize &&
                          ` • ${formatFileSize(report.fileSize)}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        report.status
                      )}`}
                    >
                      {report.status === "completed"
                        ? "Terminé"
                        : report.status === "generating"
                        ? "En cours"
                        : report.status === "failed"
                        ? "Échec"
                        : "Programmé"}
                    </span>

                    {report.status === "generating" && (
                      <div className="w-24">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${report.progress}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {report.progress}%
                        </p>
                      </div>
                    )}

                    {report.status === "completed" && (
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Scheduled Tab */}
      {activeTab === "scheduled" && (
        <Card>
          <CardContent className="text-center py-12">
            <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Rapports Programmés
            </h3>
            <p className="text-gray-600 mb-6">
              Cette fonctionnalité sera bientôt disponible. Vous pourrez
              programmer la génération automatique de vos rapports.
            </p>
            <Button variant="outline" disabled>
              Bientôt Disponible
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
