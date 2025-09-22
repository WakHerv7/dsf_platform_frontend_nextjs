"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import {
  Search,
  Filter,
  X,
  Calendar,
  Tag,
  User,
  FileText,
  Building2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface SearchFilters {
  query: string;
  category: string;
  status: string;
  dateRange: {
    start: string;
    end: string;
  };
  fileType: string;
  businessId: string;
  uploadedBy: string;
  tags: string[];
  sizeRange: {
    min: number;
    max: number;
  };
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  onReset: () => void;
  businesses?: Array<{ id: string; name: string }>;
  users?: Array<{ id: string; name: string }>;
  availableTags?: string[];
}

export function AdvancedSearch({
  onSearch,
  onReset,
  businesses = [],
  users = [],
  availableTags = [],
}: AdvancedSearchProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: "",
    category: "all",
    status: "all",
    dateRange: {
      start: "",
      end: "",
    },
    fileType: "all",
    businessId: "all",
    uploadedBy: "all",
    tags: [],
    sizeRange: {
      min: 0,
      max: 100,
    },
  });

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  const handleDateRangeChange = (type: "start" | "end", value: string) => {
    const newDateRange = { ...filters.dateRange, [type]: value };
    handleFilterChange("dateRange", newDateRange);
  };

  const handleSizeRangeChange = (type: "min" | "max", value: number) => {
    const newSizeRange = { ...filters.sizeRange, [type]: value };
    handleFilterChange("sizeRange", newSizeRange);
  };

  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    handleFilterChange("tags", newTags);
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      query: "",
      category: "all",
      status: "all",
      dateRange: { start: "", end: "" },
      fileType: "all",
      businessId: "all",
      uploadedBy: "all",
      tags: [],
      sizeRange: { min: 0, max: 100 },
    };
    setFilters(resetFilters);
    onReset();
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.query) count++;
    if (filters.category !== "all") count++;
    if (filters.status !== "all") count++;
    if (filters.dateRange.start || filters.dateRange.end) count++;
    if (filters.fileType !== "all") count++;
    if (filters.businessId !== "all") count++;
    if (filters.uploadedBy !== "all") count++;
    if (filters.tags.length > 0) count++;
    if (filters.sizeRange.min > 0 || filters.sizeRange.max < 100) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Search className="mr-2 h-5 w-5" />
            Recherche Avancée
            {activeFiltersCount > 0 && (
              <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </CardTitle>
          <div className="flex items-center space-x-2">
            {activeFiltersCount > 0 && (
              <Button variant="outline" size="sm" onClick={handleReset}>
                <X className="h-4 w-4 mr-1" />
                Réinitialiser
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Basic Search */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher par nom de fichier, contenu, ou mots-clés..."
              value={filters.query}
              onChange={(e) => handleFilterChange("query", e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Quick Filters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Select
              value={filters.category}
              onChange={(e) => handleFilterChange("category", e.target.value)}
            >
              <option value="all">Toutes catégories</option>
              <option value="financial">Financier</option>
              <option value="tax">Fiscal</option>
              <option value="legal">Juridique</option>
              <option value="other">Autre</option>
            </Select>

            <Select
              value={filters.status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
            >
              <option value="all">Tous statuts</option>
              <option value="active">Actif</option>
              <option value="processing">En cours</option>
              <option value="archived">Archivé</option>
            </Select>

            <Select
              value={filters.fileType}
              onChange={(e) => handleFilterChange("fileType", e.target.value)}
            >
              <option value="all">Tous types</option>
              <option value="excel">Excel (.xlsx, .xls)</option>
              <option value="pdf">PDF</option>
              <option value="word">Word (.docx, .doc)</option>
              <option value="image">Images</option>
              <option value="csv">CSV</option>
            </Select>

            {businesses.length > 0 && (
              <Select
                value={filters.businessId}
                onChange={(e) =>
                  handleFilterChange("businessId", e.target.value)
                }
              >
                <option value="all">Toutes entreprises</option>
                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </Select>
            )}
          </div>
        </div>

        {/* Advanced Filters */}
        {isExpanded && (
          <div className="mt-6 space-y-6 border-t pt-6">
            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline h-4 w-4 mr-1" />
                Période de téléchargement
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Du</label>
                  <Input
                    type="date"
                    value={filters.dateRange.start}
                    onChange={(e) =>
                      handleDateRangeChange("start", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Au</label>
                  <Input
                    type="date"
                    value={filters.dateRange.end}
                    onChange={(e) =>
                      handleDateRangeChange("end", e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            {/* User Filter */}
            {users.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline h-4 w-4 mr-1" />
                  Téléchargé par
                </label>
                <Select
                  value={filters.uploadedBy}
                  onChange={(e) =>
                    handleFilterChange("uploadedBy", e.target.value)
                  }
                >
                  <option value="all">Tous les utilisateurs</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </Select>
              </div>
            )}

            {/* File Size Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="inline h-4 w-4 mr-1" />
                Taille du fichier (MB)
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Min
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={filters.sizeRange.min}
                    onChange={(e) =>
                      handleSizeRangeChange(
                        "min",
                        parseInt(e.target.value) || 0
                      )
                    }
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Max
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={filters.sizeRange.max}
                    onChange={(e) =>
                      handleSizeRangeChange(
                        "max",
                        parseInt(e.target.value) || 100
                      )
                    }
                  />
                </div>
              </div>
            </div>

            {/* Tags */}
            {availableTags.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Tag className="inline h-4 w-4 mr-1" />
                  Étiquettes
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        filters.tags.includes(tag)
                          ? "bg-blue-100 text-blue-800 border-2 border-blue-300"
                          : "bg-gray-100 text-gray-700 border-2 border-transparent hover:bg-gray-200"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                {filters.tags.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500">
                      Étiquettes sélectionnées: {filters.tags.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Search Actions */}
            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={handleReset}>
                Réinitialiser tous les filtres
              </Button>
              <Button onClick={() => onSearch(filters)}>
                <Search className="h-4 w-4 mr-2" />
                Appliquer les filtres
              </Button>
            </div>
          </div>
        )}

        {/* Active Filters Summary */}
        {activeFiltersCount > 0 && !isExpanded && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm text-blue-800">
                {activeFiltersCount} filtre(s) actif(s)
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(true)}
              >
                Voir les détails
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
