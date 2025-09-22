import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import BaseMethods from "./baseMethods";
import { businessUrls } from "./urls";

export class BusinessService {
  static getBusinesses = (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }) => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.search) queryParams.search = params.search;
    return BaseMethods.getRequest(
      businessUrls.GET_BUSINESSES,
      true,
      queryParams
    );
  };

  static getBusiness = (id: string) =>
    BaseMethods.getRequest(businessUrls.GET_BUSINESS(id), true);

  static createBusiness = (businessData: any) =>
    BaseMethods.postRequest(businessUrls.CREATE_BUSINESS, businessData, true);

  static updateBusiness = (id: string, businessData: any) =>
    BaseMethods.putRequest(
      businessUrls.UPDATE_BUSINESS(id),
      businessData,
      true
    );

  static deleteBusiness = (id: string) =>
    BaseMethods.deleteRequest(businessUrls.DELETE_BUSINESS(id), {}, true);
}

// API functions for React Query
const createBusinessFn = async (businessData: any): Promise<any> => {
  const response = await BusinessService.createBusiness(businessData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create business");
  }
  return response.json();
};

const updateBusinessFn = async ({
  id,
  businessData,
}: {
  id: string;
  businessData: any;
}): Promise<any> => {
  const response = await BusinessService.updateBusiness(id, businessData);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update business");
  }
  return response.json();
};

const deleteBusinessFn = async (id: string): Promise<void> => {
  const response = await BusinessService.deleteBusiness(id);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to delete business");
  }
};

// React Query hooks
export const useCreateBusiness = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBusinessFn,
    onSuccess: () => {
      // Invalidate and refetch businesses
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
    },
  });
};

export const useUpdateBusiness = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBusinessFn,
    onSuccess: () => {
      // Invalidate and refetch businesses
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
    },
  });
};

export const useDeleteBusiness = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBusinessFn,
    onSuccess: () => {
      // Invalidate and refetch businesses
      queryClient.invalidateQueries({ queryKey: ["businesses"] });
    },
  });
};
