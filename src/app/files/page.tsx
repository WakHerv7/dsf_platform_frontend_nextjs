"use client";

import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import {
  FileService,
  useDeleteFile,
  useDownloadFile,
} from "../../services/fileService";
import { BusinessService } from "../../services/businessService";
import {
  Search,
  Filter,
  Download,
  Trash2,
  Eye,
  FileText,
  FileSpreadsheet,
  Image,
  File,
  Upload,
  Grid,
  List,
  MoreVertical,
  Calendar,
  Building2,
  HardDrive,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";

interface FileItem {
  id: string;
  name: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  businessId?: string;
  businessName?: string;
  uploadedBy: string;
  uploadedAt: string;
  status: "processed" | "processing" | "error";
  metadata?: {
    sheetCount?: number;
    rowCount?: number;
    columns?: string[];
  };
}

interface Business {
  id: string;
  name: string;
  industry: string;
}

function FilesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [selectedFileType, setSelectedFileType] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  // Fetch files
  const {
    data: filesResponse,
    isLoading: filesLoading,
    error: filesError,
  } = useQuery({
    queryKey: ["files", searchTerm, selectedBusiness, selectedFileType],
    queryFn: async () => {
      const response = await FileService.getFiles({
        search: searchTerm || undefined,
        businessId: selectedBusiness || undefined,
        fileType: selectedFileType || undefined,
      });
      if (!response.ok) {
        throw new Error("Failed to fetch files");
      }
      const data = await response.json();
      return data.data || data;
    },
  });

  // Fetch businesses for filter
  const { data: businessesResponse } = useQuery({
    queryKey: ["businesses"],
    queryFn: async () => {
      const response = await BusinessService.getBusinesses();
      if (!response.ok) {
        throw new Error("Failed to fetch businesses");
      }
      const data = await response.json();
      return data.data || data;
    },
  });

  const files: FileItem[] = filesResponse || [];
  const businesses: Business[] = businessesResponse || [];

  const deleteFileMutation = useDeleteFile();
  const downloadFileMutation = useDownloadFile();

  // File type options
  const fileTypes = [
    { value: "", label: "All Types" },
    { value: "spreadsheet", label: "Spreadsheets" },
    { value: "document", label: "Documents" },
    { value: "image", label: "Images" },
    { value: "pdf", label: "PDFs" },
  ];

  // Filtered files based on search and filters
  const filteredFiles = useMemo(() => {
    return files.filter((file) => {
      const matchesSearch =
        !searchTerm ||
        file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        file.originalName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBusiness =
        !selectedBusiness || file.businessId === selectedBusiness;

      const matchesType =
        !selectedFileType ||
        getFileCategory(file.mimeType) === selectedFileType;

      return matchesSearch && matchesBusiness && matchesType;
    });
  }, [files, searchTerm, selectedBusiness, selectedFileType]);

  const getFileIcon = (mimeType: string) => {
    if (mimeType.includes("spreadsheet") || mimeType.includes("excel")) {
      return <FileSpreadsheet className="h-8 w-8 text-green-500" />;
    }
    if (mimeType.includes("pdf")) {
      return <FileText className="h-8 w-8 text-red-500" />;
    }
    if (mimeType.includes("image")) {
      return <Image className="h-8 w-8 text-blue-500" />;
    }
    return <File className="h-8 w-8 text-gray-500" />;
  };

  const getFileCategory = (mimeType: string): string => {
    if (mimeType.includes("spreadsheet") || mimeType.includes("excel")) {
      return "spreadsheet";
    }
    if (mimeType.includes("pdf")) {
      return "pdf";
    }
    if (mimeType.includes("image")) {
      return "image";
    }
    if (mimeType.includes("document") || mimeType.includes("text")) {
      return "document";
    }
    return "other";
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleDownload = async (file: FileItem) => {
    try {
      const blob = await downloadFileMutation.mutateAsync(file.id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.originalName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Failed to download file:", error);
    }
  };

  const handleDelete = async (fileId: string) => {
    if (confirm("Are you sure you want to delete this file?")) {
      try {
        await deleteFileMutation.mutateAsync(fileId);
      } catch (error) {
        console.error("Failed to delete file:", error);
      }
    }
  };

  const handleSelectFile = (fileId: string, checked: boolean) => {
    if (checked) {
      setSelectedFiles((prev) => [...prev, fileId]);
    } else {
      setSelectedFiles((prev) => prev.filter((id) => id !== fileId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedFiles(filteredFiles.map((file) => file.id));
    } else {
      setSelectedFiles([]);
    }
  };

  const handleBulkDelete = async () => {
    if (
      confirm(`Are you sure you want to delete ${selectedFiles.length} files?`)
    ) {
      try {
        await Promise.all(
          selectedFiles.map((fileId) => deleteFileMutation.mutateAsync(fileId))
        );
        setSelectedFiles([]);
      } catch (error) {
        console.error("Failed to delete files:", error);
      }
    }
  };

  if (filesError) {
    return (
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Error loading files
          </h3>
          <p className="text-gray-600">Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Files</h1>
          <p className="text-gray-600 mt-1">
            Manage and organize your uploaded files and documents.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <Link href="/balance-sheets/upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Link>
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-3">
            <Select
              value={selectedBusiness}
              onChange={(e) => setSelectedBusiness(e.target.value)}
            >
              <option value="">All Businesses</option>
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </Select>

            <Select
              value={selectedFileType}
              onChange={(e) => setSelectedFileType(e.target.value)}
            >
              {fileTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </Select>
          </div>

          {/* View Toggle */}
          <div className="flex border rounded-md">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 ${
                viewMode === "grid"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 ${
                viewMode === "list"
                  ? "bg-blue-100 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedFiles.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-800">
                {selectedFiles.length} file
                {selectedFiles.length !== 1 ? "s" : ""} selected
              </span>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedFiles([])}
                >
                  Clear Selection
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                  onClick={handleBulkDelete}
                  disabled={deleteFileMutation.isPending}
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete Selected
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* File Content */}
      {filesLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border p-4"
            >
              <div className="animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredFiles.length === 0 ? (
        <div className="text-center py-12">
          <HardDrive className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {files.length === 0 ? "No files uploaded yet" : "No files found"}
          </h3>
          <p className="text-gray-600 mb-6">
            {files.length === 0
              ? "Get started by uploading your first file."
              : "Try adjusting your search or filters."}
          </p>
          <Button asChild>
            <Link href="/balance-sheets/upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload Files
            </Link>
          </Button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFiles.map((file) => (
            <div
              key={file.id}
              className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  {getFileIcon(file.mimeType)}
                  <div className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={(e) =>
                        handleSelectFile(file.id, e.target.checked)
                      }
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="relative">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <h3
                    className="font-medium text-gray-900 truncate"
                    title={file.originalName}
                  >
                    {file.originalName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {formatFileSize(file.size)}
                  </p>
                </div>

                {file.businessName && (
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Building2 className="h-4 w-4 mr-1" />
                    {file.businessName}
                  </div>
                )}

                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(file.uploadedAt).toLocaleDateString()}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(file)}
                      disabled={downloadFileMutation.isPending}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                    onClick={() => handleDelete(file.id)}
                    disabled={deleteFileMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={
                    selectedFiles.length === filteredFiles.length &&
                    filteredFiles.length > 0
                  }
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-900">
                  {filteredFiles.length} file
                  {filteredFiles.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {filteredFiles.map((file) => (
              <div key={file.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      checked={selectedFiles.includes(file.id)}
                      onChange={(e) =>
                        handleSelectFile(file.id, e.target.checked)
                      }
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    {getFileIcon(file.mimeType)}
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {file.originalName}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{formatFileSize(file.size)}</span>
                        {file.businessName && (
                          <span className="flex items-center">
                            <Building2 className="h-3 w-3 mr-1" />
                            {file.businessName}
                          </span>
                        )}
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(file.uploadedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(file)}
                      disabled={downloadFileMutation.isPending}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => handleDelete(file.id)}
                      disabled={deleteFileMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary Stats */}
      {!filesLoading && files.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{files.length}</p>
              <p className="text-sm text-gray-600">Total Files</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {
                  files.filter(
                    (f) => getFileCategory(f.mimeType) === "spreadsheet"
                  ).length
                }
              </p>
              <p className="text-sm text-gray-600">Spreadsheets</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {files.filter((f) => f.status === "processed").length}
              </p>
              <p className="text-sm text-gray-600">Processed</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {files.reduce((sum, f) => sum + f.size, 0) / (1024 * 1024)}
                <span className="text-sm">MB</span>
              </p>
              <p className="text-sm text-gray-600">Total Size</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FilesWrapper() {
  return (
    <ProtectedRoute>
      <FilesPage />
    </ProtectedRoute>
  );
}
