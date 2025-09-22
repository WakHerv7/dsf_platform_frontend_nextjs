import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

// Define the API response structure
export interface ApiResponse<T = unknown> {
  success: boolean;
  output?: T;
  message?: string;
  error?: string;
  timestamp?: string;
}

// Define common types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Create the base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

// Enhanced base query with retry logic and error handling
const baseQueryWithRetry = async (args: any, api: any, extraOptions: any) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error && (result.error as any).status === 401) {
    // Handle token refresh logic here if needed
    // For now, we'll just return the error
  }

  return result;
};

// Create the API slice
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRetry,
  tagTypes: [
    "Auth",
    "Users",
    "Businesses",
    "Tenants",
    "BalanceSheets",
    "DSFReports",
    "Files",
    "SystemSettings",
  ],
  endpoints: (builder) => ({
    // Authentication endpoints
    login: builder.mutation<
      ApiResponse<{ user: any; token: string; refreshToken: string }>,
      { email: string; password: string }
    >({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Auth"],
    }),

    register: builder.mutation<
      ApiResponse<{ user: any; token: string; refreshToken: string }>,
      { email: string; password: string; firstName: string; lastName: string }
    >({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
      invalidatesTags: ["Auth"],
    }),

    refreshToken: builder.mutation<
      ApiResponse<{ token: string; refreshToken: string }>,
      { refreshToken: string }
    >({
      query: (data) => ({
        url: "/auth/refresh",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Auth"],
    }),

    // User management endpoints
    getCurrentUser: builder.query<ApiResponse<unknown>, void>({
      query: () => "/users/me",
      providesTags: ["Auth"],
    }),

    updateUser: builder.mutation<ApiResponse<unknown>, Partial<unknown>>({
      query: (userData) => ({
        url: "/users/me",
        method: "PUT",
        body: userData,
      }),
      invalidatesTags: ["Auth"],
    }),

    // Business management endpoints
    getBusinesses: builder.query<
      ApiResponse<PaginatedResponse<any>>,
      PaginationParams
    >({
      query: (params) => ({
        url: "/businesses",
        params,
      }),
      providesTags: ["Businesses"],
    }),

    getBusiness: builder.query<ApiResponse<any>, string>({
      query: (id) => `/businesses/${id}`,
      providesTags: ["Businesses"],
    }),

    createBusiness: builder.mutation<ApiResponse<any>, any>({
      query: (businessData) => ({
        url: "/businesses",
        method: "POST",
        body: businessData,
      }),
      invalidatesTags: ["Businesses"],
    }),

    updateBusiness: builder.mutation<
      ApiResponse<any>,
      { id: string; data: any }
    >({
      query: ({ id, data }) => ({
        url: `/businesses/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Businesses"],
    }),

    // Balance Sheet endpoints
    getBalanceSheets: builder.query<
      ApiResponse<PaginatedResponse<any>>,
      PaginationParams & { businessId?: string }
    >({
      query: (params) => ({
        url: "/balance-sheets",
        params,
      }),
      providesTags: ["BalanceSheets"],
    }),

    getBalanceSheet: builder.query<ApiResponse<any>, string>({
      query: (id) => `/balance-sheets/${id}`,
      providesTags: ["BalanceSheets"],
    }),

    createBalanceSheet: builder.mutation<ApiResponse<any>, any>({
      query: (balanceSheetData) => ({
        url: "/balance-sheets",
        method: "POST",
        body: balanceSheetData,
      }),
      invalidatesTags: ["BalanceSheets"],
    }),

    updateBalanceSheet: builder.mutation<
      ApiResponse<any>,
      { id: string; data: any }
    >({
      query: ({ id, data }) => ({
        url: `/balance-sheets/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["BalanceSheets"],
    }),

    deleteBalanceSheet: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/balance-sheets/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["BalanceSheets"],
    }),

    // DSF Report endpoints
    getDSFReports: builder.query<
      ApiResponse<PaginatedResponse<any>>,
      PaginationParams & { businessId?: string }
    >({
      query: (params) => ({
        url: "/dsf-reports",
        params,
      }),
      providesTags: ["DSFReports"],
    }),

    getDSFReport: builder.query<ApiResponse<any>, string>({
      query: (id) => `/dsf-reports/${id}`,
      providesTags: ["DSFReports"],
    }),

    createDSFReport: builder.mutation<ApiResponse<any>, any>({
      query: (reportData) => ({
        url: "/dsf-reports",
        method: "POST",
        body: reportData,
      }),
      invalidatesTags: ["DSFReports"],
    }),

    startDSFReportProcessing: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/dsf-reports/${id}/start`,
        method: "POST",
      }),
      invalidatesTags: ["DSFReports"],
    }),

    downloadDSFReport: builder.query<any, string>({
      query: (id) => ({
        url: `/dsf-reports/${id}/download`,
        responseHandler: (response: Response) => response.blob(),
      }),
    }),

    // File management endpoints
    getFiles: builder.query<
      ApiResponse<PaginatedResponse<any>>,
      PaginationParams & { businessId?: string; fileType?: string }
    >({
      query: (params) => ({
        url: "/files",
        params,
      }),
      providesTags: ["Files"],
    }),

    getFile: builder.query<ApiResponse<any>, string>({
      query: (id) => `/files/${id}`,
      providesTags: ["Files"],
    }),

    uploadFile: builder.mutation<ApiResponse<any>, FormData>({
      query: (formData) => ({
        url: "/files",
        method: "POST",
        body: formData,
        formData: true,
        headers: {
          "Content-Type": undefined,
        },
      }),
      invalidatesTags: ["Files"],
    }),

    deleteFile: builder.mutation<ApiResponse<any>, string>({
      query: (id) => ({
        url: `/files/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Files"],
    }),

    // System settings endpoints
    getSystemSettings: builder.query<ApiResponse<any>, void>({
      query: () => "/system-settings",
      providesTags: ["SystemSettings"],
    }),

    updateSystemSettings: builder.mutation<ApiResponse<any>, any>({
      query: (settings) => ({
        url: "/system-settings",
        method: "PUT",
        body: settings,
      }),
      invalidatesTags: ["SystemSettings"],
    }),

    // Business logic endpoints
    calculateFinancialRatios: builder.mutation<
      ApiResponse<any>,
      { trialBalance: any; businessId: string }
    >({
      query: (data) => ({
        url: "/business-logic/calculate/ratios",
        method: "POST",
        body: data,
      }),
    }),

    generateFinancialStatements: builder.mutation<
      ApiResponse<any>,
      { trialBalance: any; businessId: string }
    >({
      query: (data) => ({
        url: "/business-logic/calculate/statements",
        method: "POST",
        body: data,
      }),
    }),

    validateCompliance: builder.mutation<
      ApiResponse<any>,
      { trialBalance: any; businessId: string }
    >({
      query: (data) => ({
        url: "/business-logic/compliance/syscohada",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

// Export hooks for usage in components
export const {
  useLoginMutation,
  useRegisterMutation,
  useRefreshTokenMutation,
  useGetCurrentUserQuery,
  useUpdateUserMutation,
  useGetBusinessesQuery,
  useGetBusinessQuery,
  useCreateBusinessMutation,
  useUpdateBusinessMutation,
  useGetBalanceSheetsQuery,
  useGetBalanceSheetQuery,
  useCreateBalanceSheetMutation,
  useUpdateBalanceSheetMutation,
  useDeleteBalanceSheetMutation,
  useGetDSFReportsQuery,
  useGetDSFReportQuery,
  useCreateDSFReportMutation,
  useStartDSFReportProcessingMutation,
  useDownloadDSFReportQuery,
  useGetFilesQuery,
  useGetFileQuery,
  useUploadFileMutation,
  useDeleteFileMutation,
  useGetSystemSettingsQuery,
  useUpdateSystemSettingsMutation,
  useCalculateFinancialRatiosMutation,
  useGenerateFinancialStatementsMutation,
  useValidateComplianceMutation,
} = apiSlice;
