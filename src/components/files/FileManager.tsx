"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import {
  Search,
  Filter,
  Download,
  Trash2,
  Eye,
  Edit,
  FileText,
  FileSpreadsheet,
  Image,
  File,
  Calendar,
  User,
  HardDrive,
  Grid,
  List,
  SortAsc,
  SortDesc,
} from "lucide-react";
import { FileUpload } from "./FileUpload";
import { toast } from "react-hot-toast";

interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  uploadedBy: string;
  businessId?: string;
  businessName?: string;
  category: "financial" | "tax" | "legal" | "other";
  status: "active" | "archived" | "processing";
  url: string;
  tags: string[];
}

interface FileManagerProps {
  businessId?: string;
  category?: string;
}

export function FileManager({ businessId, category }: FileManagerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(category || "all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [sortBy, setSortBy] = useState<"name" | "date" | "size">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [showUpload, setShowUpload] = useState(false);

  // Mock data for development
  const mockFiles: FileItem[] = [
    {
      id: "1",
      name: "Balance_Sheet_2024.xlsx",
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      size: 2048576,
      uploadedAt: "2024-01-15T10:30:00Z",
      uploadedBy: "Jean Dupont",
      businessId: "business-1",
      businessName: "TechCorp Inc.",
      category: "financial",
      status: "active",
      url: "/files/balance-sheet-2024.xlsx",
      tags: ["bilan", "2024", "syscohada"],
    },
    {
      id: "2",
      name: "Tax_Declaration_Q4.pdf",
      type: "application/pdf",
      size: 1536000,
      uploadedAt: "2024-01-14T15:45:00Z",
      uploadedBy: "Marie Martin",
      businessId: "business-1",
      businessName: "TechCorp Inc.",
      category: "tax",
      status: "active",
      url: "/files/tax-declaration-q4.pdf",
      tags: ["impôts", "tva", "q4"],
    },
    {
      id: "3",
      name: "Company_Logo.png",
      type: "image/png",
      size: 512000,
      uploadedAt: "2024-01-13T09:20:00Z",
      uploadedBy: "Pierre Durand",
      businessId: "business-2",
      businessName: "FinancePlus Ltd.",
      category: "other",
      status: "active",
      url: "/files/company-logo.png",
      tags: ["logo", "branding"],
    },
    {
      id: "4",
      name: "Legal_Contract_2024.docx",
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      size: 1024000,
      uploadedAt: "2024-01-12T14:15:00Z",
      uploadedBy: "Sophie Bernard",
      businessId: "business-1",
      businessName: "TechCorp Inc.",
      category: "legal",
      status: "archived",
      url: "/files/legal-contract-2024.docx",
      tags: ["contrat", "juridique"],
    },
    {
      id: "5",
      name: "Income_Statement_Processing.xlsx",
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      size: 3072000,
      uploadedAt: "2024-01-11T11:00:00Z",
      uploadedBy: "Antoine Moreau",
      businessId: "business-2",
      businessName: "FinancePlus Ltd.",
      category: "financial",
      status: "processing",
      url: "/files/income-statement-processing.xlsx",
      tags: ["compte-résultat", "traitement"],
    },
  ];

  const { data: files = mockFiles, isLoading } = useQuery({
    queryKey: ["files", businessId, category],
    queryFn: async () => {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return mockFiles.filter((file) => {
        if (businessId && file.businessId !== businessId) return false;
        if (category && category !== "all" && file.category !== category)
          return false;
        return true;
      });
    },
  });

  // Filter and sort files
  const filteredFiles = files
    .filter((file) => {
      const matchesSearch =
        file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        file.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );
      const matchesCategory =
        selectedCategory === "all" || file.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || file.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "date":
          comparison =
            new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
          break;
        case "size":
          comparison = a.size - b.size;
          break;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

  const getFileIcon = (fileName: string, fileType: string) => {
    const extension = fileName.split(".").pop()?.toLowerCase();

    if (["xlsx", "xls", "csv"].includes(extension || "")) {
      return <FileSpreadsheet className="h-8 w-8 text-green-600" />;
    }
    if (["pdf"].includes(extension || "")) {
      return <FileText className="h-8 w-8 text-red-600" />;
    }
    if (["doc", "docx", "txt"].includes(extension || "")) {
      return <FileText className="h-8 w-8 text-blue-600" />;
    }
    if (fileType.startsWith("image/")) {
      return <Image className="h-8 w-8 text-purple-600" />;
    }
    return <File className="h-8 w-8 text-gray-600" />;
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
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "financial":
        return "bg-blue-100 text-blue-800";
      case "tax":
        return "bg-orange-100 text-orange-800";
      case "legal":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "processing":
        return "bg-yellow-100 text-yellow-800";
      case "archived":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleFileSelect = (fileId: string) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId]
    );
  };

  const handleBulkDelete = () => {
    if (selectedFiles.length === 0) return;

    toast.success(`${selectedFiles.length} fichier(s) supprimé(s)`);
    setSelectedFiles([]);
  };

  const handleBulkDownload = () => {
    if (selectedFiles.length === 0) return;

    toast.success(`${selectedFiles.length} fichier(s) téléchargé(s)`);
  };

  const totalSize = filteredFiles.reduce((sum, file) => sum + file.size, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Gestionnaire de Fichiers
          </h2>
          <p className="text-gray-600">
            Gérez vos documents financiers, fiscaux et juridiques
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" onClick={() => setShowUpload(!showUpload)}>
            <FileText className="h-4 w-4 mr-2" />
            {showUpload ? "Masquer Upload" : "Télécharger Fichiers"}
          </Button>
        </div>
      </div>

      {/* File Upload */}
      {showUpload && (
        <FileUpload
          businessId={businessId}
          onUploadComplete={(files) => {
            toast.success(
              `${files.length} fichier(s) téléchargé(s) avec succès`
            );
            setShowUpload(false);
          }}
        />
      )}

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Rechercher des fichiers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">Toutes catégories</option>
                <option value="financial">Financier</option>
                <option value="tax">Fiscal</option>
                <option value="legal">Juridique</option>
                <option value="other">Autre</option>
              </Select>
            </div>

            {/* Status Filter */}
            <div>
              <Select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">Tous statuts</option>
                <option value="active">Actif</option>
                <option value="processing">En cours</option>
                <option value="archived">Archivé</option>
              </Select>
            </div>

            {/* Sort */}
            <div>
              <Select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [field, order] = e.target.value.split("-");
                  setSortBy(field as any);
                  setSortOrder(order as any);
                }}
              >
                <option value="date-desc">Plus récent</option>
                <option value="date-asc">Plus ancien</option>
                <option value="name-asc">Nom A-Z</option>
                <option value="name-desc">Nom Z-A</option>
                <option value="size-desc">Plus volumineux</option>
                <option value="size-asc">Plus petit</option>
              </Select>
            </div>

            {/* View Mode */}
            <div className="flex space-x-2">
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      {selectedFiles.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {selectedFiles.length} fichier(s) sélectionné(s)
              </p>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBulkDownload}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger
                </Button>
                <Button variant="outline" size="sm" onClick={handleBulkDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Supprimer
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Files List/Grid */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Fichiers ({filteredFiles.length})</CardTitle>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <HardDrive className="h-4 w-4 mr-1" />
                {formatFileSize(totalSize)}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 mt-2">Chargement des fichiers...</p>
            </div>
          ) : filteredFiles.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucun fichier trouvé
              </h3>
              <p className="text-gray-600">
                Aucun fichier ne correspond à vos critères de recherche.
              </p>
            </div>
          ) : viewMode === "list" ? (
            <div className="space-y-2">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className={`flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${
                    selectedFiles.includes(file.id)
                      ? "bg-blue-50 border-blue-200"
                      : ""
                  }`}
                  onClick={() => handleFileSelect(file.id)}
                >
                  <input
                    type="checkbox"
                    checked={selectedFiles.includes(file.id)}
                    onChange={() => handleFileSelect(file.id)}
                    className="rounded"
                  />

                  {getFileIcon(file.name, file.type)}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                            file.category
                          )}`}
                        >
                          {file.category}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                            file.status
                          )}`}
                        >
                          {file.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>{formatFileSize(file.size)}</span>
                        <span className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {file.uploadedBy}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {formatDate(file.uploadedAt)}
                        </span>
                      </div>

                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {file.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {file.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  className={`p-4 border rounded-lg hover:bg-gray-50 cursor-pointer ${
                    selectedFiles.includes(file.id)
                      ? "bg-blue-50 border-blue-200"
                      : ""
                  }`}
                  onClick={() => handleFileSelect(file.id)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={() => handleFileSelect(file.id)}
                      className="rounded"
                    />
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="text-center mb-3">
                    {getFileIcon(file.name, file.type)}
                  </div>

                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900 truncate mb-1">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatFileSize(file.size)}
                    </p>

                    <div className="flex justify-center space-x-1 mb-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(
                          file.category
                        )}`}
                      >
                        {file.category}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          file.status
                        )}`}
                      >
                        {file.status}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500">
                      {formatDate(file.uploadedAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
