import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BaseMethods from "./baseMethods";
import { dsfReportUrls } from "./urls";

export class DSFReportService {
  static getDSFReports = (params?: {
    page?: number;
    limit?: number;
    businessId?: string;
    status?: string;
    search?: string;
  }) => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.businessId) queryParams.businessId = params.businessId;
    if (params?.status) queryParams.status = params.status;
    if (params?.search) queryParams.search = params.search;
    return BaseMethods.getRequest(
      dsfReportUrls.GET_DSF_REPORTS,
      true,
      queryParams
    );
  };

  static getDSFReport = (id: string) =>
    BaseMethods.getRequest(dsfReportUrls.GET_DSF_REPORT(id), true);

  static createDSFReport = (reportData: any) =>
    BaseMethods.postRequest(dsfReportUrls.CREATE_DSF_REPORT, reportData, true);

  static updateDSFReport = (id: string, reportData: any) =>
    BaseMethods.putRequest(
      dsfReportUrls.UPDATE_DSF_REPORT(id),
      reportData,
      true
    );

  static deleteDSFReport = (id: string) =>
    BaseMethods.deleteRequest(dsfReportUrls.DELETE_DSF_REPORT(id), {}, true);

  static startProcessing = (id: string) =>
    BaseMethods.postRequest(dsfReportUrls.START_PROCESSING(id), {}, true);

  static downloadReport = (id: string) =>
    BaseMethods.getRequest(dsfReportUrls.DOWNLOAD_REPORT(id), true);

  static getReportStatus = (id: string) =>
    BaseMethods.getRequest(dsfReportUrls.GET_REPORT_STATUS(id), true);
}

// API functions for React Query
const createDSFReportFn = async (reportData: any): Promise<any> => {
  const response = await DSFReportService.createDSFReport(reportData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create DSF report");
  }
  return response.json();
};

const startProcessingFn = async (id: string): Promise<any> => {
  const response = await DSFReportService.startProcessing(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to start report processing");
  }
  return response.json();
};

const downloadReportFn = async (id: string): Promise<Blob> => {
  const response = await DSFReportService.downloadReport(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to download report");
  }
  return response.blob();
};

// React Query hooks
export const useCreateDSFReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDSFReportFn,
    onSuccess: () => {
      // Invalidate and refetch DSF reports
      queryClient.invalidateQueries({ queryKey: ["dsfReports"] });
    },
  });
};

export const useStartProcessing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: startProcessingFn,
    onSuccess: () => {
      // Invalidate and refetch DSF reports
      queryClient.invalidateQueries({ queryKey: ["dsfReports"] });
    },
  });
};

export const useDownloadReport = () => {
  return useMutation({
    mutationFn: downloadReportFn,
  });
};
