"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/Button";
import { Progress } from "../ui/Progress";
import {
  Upload,
  File,
  FileText,
  FileSpreadsheet,
  Image,
  X,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { toast } from "react-hot-toast";

interface FileUploadProps {
  onUploadComplete?: (files: UploadedFile[]) => void;
  acceptedFileTypes?: string[];
  maxFileSize?: number;
  maxFiles?: number;
  businessId?: string;
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
  status: "uploading" | "completed" | "error";
  progress: number;
  businessId?: string;
}

const DEFAULT_ACCEPTED_TYPES = [
  ".xlsx",
  ".xls",
  ".csv",
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".png",
  ".jpg",
  ".jpeg",
];

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export function FileUpload({
  onUploadComplete,
  acceptedFileTypes = DEFAULT_ACCEPTED_TYPES,
  maxFileSize = MAX_FILE_SIZE,
  maxFiles = 10,
  businessId,
}: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      // Check file limits
      if (uploadedFiles.length + acceptedFiles.length > maxFiles) {
        toast.error(`Maximum ${maxFiles} files allowed`);
        return;
      }

      setIsUploading(true);

      const newFiles: UploadedFile[] = acceptedFiles.map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        url: "",
        uploadedAt: new Date().toISOString(),
        status: "uploading",
        progress: 0,
        businessId,
      }));

      setUploadedFiles((prev) => [...prev, ...newFiles]);

      // Simulate file upload with progress
      for (const [index, file] of acceptedFiles.entries()) {
        const fileId = newFiles[index].id;

        try {
          // Simulate upload progress
          for (let progress = 0; progress <= 100; progress += 10) {
            await new Promise((resolve) => setTimeout(resolve, 100));
            setUploadedFiles((prev) =>
              prev.map((f) => (f.id === fileId ? { ...f, progress } : f))
            );
          }

          // Mock successful upload
          const uploadedUrl = URL.createObjectURL(file);

          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.id === fileId
                ? {
                    ...f,
                    status: "completed",
                    progress: 100,
                    url: uploadedUrl,
                  }
                : f
            )
          );

          toast.success(`${file.name} uploaded successfully`);
        } catch (error) {
          setUploadedFiles((prev) =>
            prev.map((f) => (f.id === fileId ? { ...f, status: "error" } : f))
          );
          toast.error(`Failed to upload ${file.name}`);
        }
      }

      setIsUploading(false);

      // Call completion callback
      const completedFiles = uploadedFiles.filter(
        (f) => f.status === "completed"
      );
      onUploadComplete?.(completedFiles);
    },
    [uploadedFiles, maxFiles, businessId, onUploadComplete]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFileTypes.reduce((acc, type) => {
      acc[type] = [];
      return acc;
    }, {} as Record<string, string[]>),
    maxSize: maxFileSize,
    multiple: true,
  });

  const removeFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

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

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Upload className="mr-2 h-5 w-5" />
            Téléchargement de Fichiers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-blue-500 bg-blue-50"
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            {isDragActive ? (
              <p className="text-blue-600 font-medium">
                Déposez les fichiers ici...
              </p>
            ) : (
              <div>
                <p className="text-gray-600 mb-2">
                  Glissez-déposez vos fichiers ici, ou{" "}
                  <span className="text-blue-600 font-medium">
                    cliquez pour parcourir
                  </span>
                </p>
                <p className="text-sm text-gray-500">
                  Formats acceptés: {acceptedFileTypes.join(", ")}
                </p>
                <p className="text-sm text-gray-500">
                  Taille max: {formatFileSize(maxFileSize)} par fichier
                </p>
              </div>
            )}
          </div>

          {/* File Type Information */}
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <FileSpreadsheet className="h-4 w-4 text-green-600" />
              <span>Excel, CSV</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-red-600" />
              <span>PDF</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <span>Word, Text</span>
            </div>
            <div className="flex items-center space-x-2">
              <Image className="h-4 w-4 text-purple-600" />
              <span>Images</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Fichiers Téléchargés ({uploadedFiles.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center space-x-4 p-4 border rounded-lg"
                >
                  {getFileIcon(file.name, file.type)}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {file.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        {file.status === "uploading" && (
                          <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                        )}
                        {file.status === "completed" && (
                          <Check className="h-4 w-4 text-green-600" />
                        )}
                        {file.status === "error" && (
                          <AlertCircle className="h-4 w-4 text-red-600" />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">
                        {formatFileSize(file.size)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(file.uploadedAt).toLocaleString("fr-FR")}
                      </p>
                    </div>

                    {file.status === "uploading" && (
                      <div className="mt-2">
                        <Progress value={file.progress} className="h-2" />
                        <p className="text-xs text-gray-500 mt-1">
                          {file.progress}% téléchargé
                        </p>
                      </div>
                    )}

                    {file.status === "error" && (
                      <p className="text-xs text-red-600 mt-1">
                        Erreur lors du téléchargement
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Upload Summary */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {uploadedFiles.length}
                  </p>
                  <p className="text-sm text-gray-600">Total</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">
                    {
                      uploadedFiles.filter((f) => f.status === "completed")
                        .length
                    }
                  </p>
                  <p className="text-sm text-gray-600">Réussis</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">
                    {uploadedFiles.filter((f) => f.status === "error").length}
                  </p>
                  <p className="text-sm text-gray-600">Erreurs</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      {uploadedFiles.length > 0 && (
        <div className="flex justify-end space-x-3">
          <Button
            variant="outline"
            onClick={() => setUploadedFiles([])}
            disabled={isUploading}
          >
            Effacer Tout
          </Button>
          <Button
            onClick={() => {
              const completedFiles = uploadedFiles.filter(
                (f) => f.status === "completed"
              );
              onUploadComplete?.(completedFiles);
              toast.success(`${completedFiles.length} fichiers traités`);
            }}
            disabled={
              isUploading ||
              uploadedFiles.filter((f) => f.status === "completed").length === 0
            }
          >
            Traiter les Fichiers
          </Button>
        </div>
      )}
    </div>
  );
}
