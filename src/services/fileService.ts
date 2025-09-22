import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BaseMethods from "./baseMethods";
import { fileUrls } from "./urls";

export class FileService {
  static getFiles = (params?: {
    page?: number;
    limit?: number;
    businessId?: string;
    fileType?: string;
    search?: string;
  }) => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.businessId) queryParams.businessId = params.businessId;
    if (params?.fileType) queryParams.fileType = params.fileType;
    if (params?.search) queryParams.search = params.search;
    return BaseMethods.getRequest(fileUrls.GET_FILES, true, queryParams);
  };

  static getFile = (id: string) =>
    BaseMethods.getRequest(fileUrls.GET_FILE(id), true);

  static uploadFile = (formData: FormData) =>
    BaseMethods.postFileRequest(fileUrls.UPLOAD_FILE, formData, true);

  static updateFile = (id: string, fileData: any) =>
    BaseMethods.putRequest(fileUrls.UPDATE_FILE(id), fileData, true);

  static deleteFile = (id: string) =>
    BaseMethods.deleteRequest(fileUrls.DELETE_FILE(id), {}, true);

  static downloadFile = (id: string) =>
    BaseMethods.getRequest(fileUrls.DOWNLOAD_FILE(id), true);
}

// API functions for React Query
const uploadFileFn = async (formData: FormData): Promise<any> => {
  const response = await FileService.uploadFile(formData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to upload file");
  }
  return response.json();
};

const updateFileFn = async ({
  id,
  fileData,
}: {
  id: string;
  fileData: any;
}): Promise<any> => {
  const response = await FileService.updateFile(id, fileData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update file");
  }
  return response.json();
};

const deleteFileFn = async (id: string): Promise<void> => {
  const response = await FileService.deleteFile(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to delete file");
  }
};

const downloadFileFn = async (id: string): Promise<Blob> => {
  const response = await FileService.downloadFile(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to download file");
  }
  return response.blob();
};

// React Query hooks
export const useUploadFile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadFileFn,
    onSuccess: () => {
      // Invalidate and refetch files
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
};

export const useUpdateFile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFileFn,
    onSuccess: () => {
      // Invalidate and refetch files
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
};

export const useDeleteFile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteFileFn,
    onSuccess: () => {
      // Invalidate and refetch files
      queryClient.invalidateQueries({ queryKey: ["files"] });
    },
  });
};

export const useDownloadFile = () => {
  return useMutation({
    mutationFn: downloadFileFn,
  });
};
