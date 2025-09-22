"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation } from "@tanstack/react-query";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";

import { BalanceSheetService } from "../../../services/balanceSheetService";
import {
  Upload,
  FileSpreadsheet,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
  Download,
  Eye,
} from "lucide-react";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: "uploading" | "processing" | "completed" | "error";
  progress: number;
  error?: string;
}

export default function BalanceSheetUploadPage() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [period, setPeriod] = useState("");

  // Mock business data - replace with actual API call
  const businesses = [
    { id: "1", name: "TechCorp Inc." },
    { id: "2", name: "FinancePlus Ltd." },
    { id: "3", name: "GlobalTrade Co." },
  ];

  const uploadMutation = useMutation({
    mutationFn: async (fileData: {
      file: File;
      businessId: string;
    }): Promise<UploadedFile> => {
      const formData = new FormData();
      formData.append("file", fileData.file);
      formData.append("businessId", fileData.businessId);

      try {
        const response = await BalanceSheetService.uploadBalanceSheet(formData);

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Upload failed");
        }

        const result = await response.json();

        const uploadedFile: UploadedFile = {
          id: result.id || Math.random().toString(36).substr(2, 9),
          name: fileData.file.name,
          size: fileData.file.size,
          type: fileData.file.type,
          status: "completed",
          progress: 100,
        };

        return uploadedFile;
      } catch (error) {
        console.error("Upload error:", error);
        throw error;
      }
    },
    onSuccess: (uploadedFile) => {
      setUploadedFiles((prev) => [...prev, uploadedFile]);
    },
    onError: (error, fileData) => {
      // Update file status to error
      setUploadedFiles((prev) =>
        prev.map((f) =>
          f.name === fileData.file.name
            ? { ...f, status: "error", error: error.message }
            : f
        )
      );
    },
  });

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        const fileWithProgress: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          status: "uploading",
          progress: 0,
        };

        setUploadedFiles((prev) => [...prev, fileWithProgress]);

        // Simulate upload progress
        const interval = setInterval(() => {
          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === fileWithProgress.id && f.progress < 90
                ? { ...f, progress: f.progress + 10 }
                : f
            )
          );
        }, 200);

        // Complete upload
        setTimeout(() => {
          clearInterval(interval);
          uploadMutation.mutate({
            file,
            businessId: selectedBusiness,
          });
        }, 2000);
      });
    },
    [uploadMutation, selectedBusiness]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "text/csv": [".csv"],
    },
    maxFiles: 5,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "uploading":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case "processing":
        return <Loader2 className="h-4 w-4 animate-spin text-yellow-500" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "uploading":
        return "Uploading...";
      case "processing":
        return "Processing...";
      case "completed":
        return "Completed";
      case "error":
        return "Error";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Upload Balance Sheet
          </h1>
          <p className="text-gray-600 mt-1">
            Import your trial balance data to generate DSF reports.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <a href="/balance-sheets/manual">Manual Entry</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/templates/balance-sheet.xlsx" download>
              <Download className="h-4 w-4 mr-2" />
              Download Template
            </a>
          </Button>
        </div>
      </div>

      {/* Business and Period Selection */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Business Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Business
            </label>
            <select
              value={selectedBusiness}
              onChange={(e) => setSelectedBusiness(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Choose a business...</option>
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Accounting Period
            </label>
            <Input
              type="month"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="Select period"
              required
            />
          </div>
        </div>
      </div>

      {/* File Upload Area */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Upload Files
          </h2>

          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-blue-400 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            {isDragActive ? (
              <p className="text-lg text-blue-600">Drop the files here...</p>
            ) : (
              <div>
                <p className="text-lg text-gray-900 mb-2">
                  Drag & drop your balance sheet files here
                </p>
                <p className="text-gray-600 mb-4">or click to browse files</p>
                <p className="text-sm text-gray-500">
                  Supports Excel (.xlsx, .xls) and CSV files up to 10MB
                </p>
              </div>
            )}
          </div>
        </div>

        {/* File List */}
        {uploadedFiles.length > 0 && (
          <div className="border-t px-6 py-4">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Uploaded Files ({uploadedFiles.length})
            </h3>
            <div className="space-y-3">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <FileSpreadsheet className="h-8 w-8 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    {file.status === "uploading" && (
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      {getStatusIcon(file.status)}
                      <span className="text-sm text-gray-600">
                        {getStatusText(file.status)}
                      </span>
                    </div>

                    {file.status === "completed" && (
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    )}

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFile(file.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Processing Status */}
      {uploadedFiles.some((f) => f.status === "processing") && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <Loader2 className="h-5 w-5 text-blue-500 animate-spin mr-3" />
            <div>
              <h3 className="text-sm font-medium text-blue-900">
                Processing Files
              </h3>
              <p className="text-sm text-blue-700">
                We&#39;re analyzing your balance sheet data and validating the
                format.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Error Messages */}
      {uploadedFiles.some((f) => f.status === "error") && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-red-500 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-red-900">
                Upload Errors
              </h3>
              <p className="text-sm text-red-700">
                Some files failed to upload. Please check the file format and
                try again.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Success Message */}
      {uploadedFiles.some((f) => f.status === "completed") && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-green-900">
                Files Uploaded Successfully
              </h3>
              <p className="text-sm text-green-700">
                Your balance sheet data has been uploaded and is ready for
                processing.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <Button variant="outline" asChild>
          <a href="/balance-sheets">Back to Balance Sheets</a>
        </Button>

        <div className="flex space-x-3">
          <Button
            variant="outline"
            disabled={uploadedFiles.length === 0}
            onClick={() => setUploadedFiles([])}
          >
            Clear All
          </Button>
          <Button
            disabled={
              !selectedBusiness ||
              !period ||
              uploadedFiles.length === 0 ||
              uploadedFiles.some(
                (f) => f.status === "uploading" || f.status === "error"
              )
            }
            asChild
          >
            <a
              href={`/reports/generate?business=${selectedBusiness}&period=${period}`}
            >
              Generate DSF Report
            </a>
          </Button>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Upload Guidelines
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">File Format</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Excel files (.xlsx, .xls)</li>
              <li>• CSV files (.csv)</li>
              <li>• Maximum file size: 10MB</li>
              <li>• Multiple files supported</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">
              Data Requirements
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Trial balance format</li>
              <li>• Account codes and descriptions</li>
              <li>• Debit and credit amounts</li>
              <li>• Period information</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">
              Alternative Options
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>
                •{" "}
                <a
                  href="/balance-sheets/manual"
                  className="text-blue-600 hover:text-blue-500"
                >
                  Manual entry
                </a>{" "}
                for small datasets
              </li>
              <li>• Download template for correct format</li>
              <li>• Contact support for assistance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
