import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BaseMethods from "./baseMethods";
import { balanceSheetUrls } from "./urls";

export class BalanceSheetService {
  static getBalanceSheets = (params?: {
    page?: number;
    limit?: number;
    businessId?: string;
    search?: string;
  }) => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.businessId) queryParams.businessId = params.businessId;
    if (params?.search) queryParams.search = params.search;
    return BaseMethods.getRequest(
      balanceSheetUrls.GET_BALANCE_SHEETS,
      true,
      queryParams
    );
  };

  static getBalanceSheet = (id: string) =>
    BaseMethods.getRequest(balanceSheetUrls.GET_BALANCE_SHEET(id), true);

  static createBalanceSheet = (balanceSheetData: any) =>
    BaseMethods.postRequest(
      balanceSheetUrls.CREATE_BALANCE_SHEET,
      balanceSheetData,
      true
    );

  static updateBalanceSheet = (id: string, balanceSheetData: any) =>
    BaseMethods.putRequest(
      balanceSheetUrls.UPDATE_BALANCE_SHEET(id),
      balanceSheetData,
      true
    );

  static deleteBalanceSheet = (id: string) =>
    BaseMethods.deleteRequest(
      balanceSheetUrls.DELETE_BALANCE_SHEET(id),
      {},
      true
    );

  static uploadBalanceSheet = (formData: FormData) =>
    BaseMethods.postFileRequest(
      balanceSheetUrls.UPLOAD_BALANCE_SHEET,
      formData,
      true
    );

  static processBalanceSheet = (id: string) =>
    BaseMethods.postRequest(
      balanceSheetUrls.PROCESS_BALANCE_SHEET(id),
      {},
      true
    );
}

// API functions for React Query
const createBalanceSheetFn = async (balanceSheetData: any): Promise<any> => {
  const response = await BalanceSheetService.createBalanceSheet(
    balanceSheetData
  );
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create balance sheet");
  }
  return response.json();
};

const updateBalanceSheetFn = async ({
  id,
  balanceSheetData,
}: {
  id: string;
  balanceSheetData: any;
}): Promise<any> => {
  const response = await BalanceSheetService.updateBalanceSheet(
    id,
    balanceSheetData
  );
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update balance sheet");
  }
  return response.json();
};

const deleteBalanceSheetFn = async (id: string): Promise<void> => {
  const response = await BalanceSheetService.deleteBalanceSheet(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to delete balance sheet");
  }
};

// React Query hooks
export const useCreateBalanceSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBalanceSheetFn,
    onSuccess: () => {
      // Invalidate and refetch balance sheets
      queryClient.invalidateQueries({ queryKey: ["balanceSheets"] });
    },
  });
};

export const useUpdateBalanceSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBalanceSheetFn,
    onSuccess: () => {
      // Invalidate and refetch balance sheets
      queryClient.invalidateQueries({ queryKey: ["balanceSheets"] });
    },
  });
};

export const useDeleteBalanceSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBalanceSheetFn,
    onSuccess: () => {
      // Invalidate and refetch balance sheets
      queryClient.invalidateQueries({ queryKey: ["balanceSheets"] });
    },
  });
};
