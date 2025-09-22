import { apiClient, ApiResponse, PaginatedResponse } from "../lib/api";

// Business interface matching backend
export interface Business {
  id: string;
  name: string;
  description?: string;
  taxId: string;
  industry: string;
  companySize: CompanySize;
  address: string;
  city: string;
  country: string;
  phone?: string;
  email?: string;
  website?: string;
  isActive: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// Company size enum matching backend
export enum CompanySize {
  MICRO = "MICRO",
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
}

// Business DTOs
export interface CreateBusinessDto {
  name: string;
  description?: string;
  taxId: string;
  industry: string;
  companySize: CompanySize;
  address: string;
  city: string;
  country: string;
  phone?: string;
  email?: string;
  website?: string;
}

export type UpdateBusinessDto = Partial<CreateBusinessDto>;

// Query interfaces
export interface BusinessQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: "ACTIVE" | "INACTIVE";
  userId?: string;
  businessId?: string;
}

class BusinessService {
  private readonly baseUrl = "/businesses";

  /**
   * Create a new business
   */
  async createBusiness(
    data: CreateBusinessDto
  ): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.post<Business>(this.baseUrl, data);
    } catch (error) {
      console.error("Create business error:", error);
      throw error;
    }
  }

  /**
   * Get all businesses with pagination and filtering
   */
  async getBusinesses(
    query: BusinessQuery = {}
  ): Promise<ApiResponse<PaginatedResponse<Business>>> {
    try {
      return await apiClient.get<PaginatedResponse<Business>>(
        this.baseUrl,
        query
      );
    } catch (error) {
      console.error("Get businesses error:", error);
      throw error;
    }
  }

  /**
   * Get business by ID
   */
  async getBusinessById(id: string): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.get<Business>(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error("Get business by ID error:", error);
      throw error;
    }
  }

  /**
   * Update business
   */
  async updateBusiness(
    id: string,
    data: UpdateBusinessDto
  ): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.patch<Business>(`${this.baseUrl}/${id}`, data);
    } catch (error) {
      console.error("Update business error:", error);
      throw error;
    }
  }

  /**
   * Delete business
   */
  async deleteBusiness(id: string): Promise<ApiResponse<any>> {
    try {
      return await apiClient.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error("Delete business error:", error);
      throw error;
    }
  }

  /**
   * Get business by tax ID
   */
  async getBusinessByTaxId(taxId: string): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.get<Business>(`${this.baseUrl}/tax-id/${taxId}`);
    } catch (error) {
      console.error("Get business by tax ID error:", error);
      throw error;
    }
  }

  /**
   * Get businesses by user ID
   */
  async getBusinessesByUser(userId: string): Promise<ApiResponse<Business[]>> {
    try {
      return await apiClient.get<Business[]>(`${this.baseUrl}/user/${userId}`);
    } catch (error) {
      console.error("Get businesses by user error:", error);
      throw error;
    }
  }

  /**
   * Get businesses by industry
   */
  async getBusinessesByIndustry(
    industry: string
  ): Promise<ApiResponse<Business[]>> {
    try {
      return await apiClient.get<Business[]>(
        `${this.baseUrl}/industry/${industry}`
      );
    } catch (error) {
      console.error("Get businesses by industry error:", error);
      throw error;
    }
  }

  /**
   * Get businesses by company size
   */
  async getBusinessesByCompanySize(
    companySize: CompanySize
  ): Promise<ApiResponse<Business[]>> {
    try {
      return await apiClient.get<Business[]>(
        `${this.baseUrl}/size/${companySize}`
      );
    } catch (error) {
      console.error("Get businesses by company size error:", error);
      throw error;
    }
  }

  /**
   * Activate business
   */
  async activateBusiness(id: string): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.patch<Business>(`${this.baseUrl}/${id}/activate`);
    } catch (error) {
      console.error("Activate business error:", error);
      throw error;
    }
  }

  /**
   * Deactivate business
   */
  async deactivateBusiness(id: string): Promise<ApiResponse<Business>> {
    try {
      return await apiClient.patch<Business>(
        `${this.baseUrl}/${id}/deactivate`
      );
    } catch (error) {
      console.error("Deactivate business error:", error);
      throw error;
    }
  }

  /**
   * Get all active businesses
   */
  async getActiveBusinesses(): Promise<ApiResponse<Business[]>> {
    try {
      return await apiClient.get<Business[]>(`${this.baseUrl}/active/list`);
    } catch (error) {
      console.error("Get active businesses error:", error);
      throw error;
    }
  }

  /**
   * Get business count
   */
  async getBusinessCount(
    query: Omit<BusinessQuery, "page" | "limit" | "sortBy" | "sortOrder"> = {}
  ): Promise<ApiResponse<number>> {
    try {
      return await apiClient.get<number>(`${this.baseUrl}/count`, query);
    } catch (error) {
      console.error("Get business count error:", error);
      throw error;
    }
  }

  /**
   * Search businesses
   */
  async searchBusinesses(
    searchTerm: string,
    filters: Partial<BusinessQuery> = {}
  ): Promise<ApiResponse<PaginatedResponse<Business>>> {
    try {
      const query = {
        ...filters,
        search: searchTerm,
      };
      return await this.getBusinesses(query);
    } catch (error) {
      console.error("Search businesses error:", error);
      throw error;
    }
  }

  /**
   * Get business statistics
   */
  async getBusinessStatistics(): Promise<ApiResponse<any>> {
    try {
      // This would be a custom endpoint for statistics
      return await apiClient.get(`${this.baseUrl}/statistics`);
    } catch (error) {
      console.error("Get business statistics error:", error);
      throw error;
    }
  }

  /**
   * Validate business tax ID
   */
  async validateTaxId(
    taxId: string,
    excludeId?: string
  ): Promise<ApiResponse<{ isValid: boolean; message: string }>> {
    try {
      const params = excludeId ? { excludeId } : {};
      return await apiClient.get(
        `${this.baseUrl}/validate-tax-id/${taxId}`,
        params
      );
    } catch (error) {
      console.error("Validate tax ID error:", error);
      throw error;
    }
  }

  /**
   * Get business dashboard data
   */
  async getBusinessDashboard(businessId: string): Promise<ApiResponse<any>> {
    try {
      return await apiClient.get(`${this.baseUrl}/${businessId}/dashboard`);
    } catch (error) {
      console.error("Get business dashboard error:", error);
      throw error;
    }
  }
}

// Create and export singleton instance
export const businessService = new BusinessService();
