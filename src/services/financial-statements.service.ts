import { apiClient, ApiResponse } from "../lib/api";

// Financial statement interfaces matching backend
export interface BalanceSheetData {
  id: string;
  businessId: string;
  period: string;
  year: number;
  assets: {
    currentAssets: {
      cash: number;
      accountsReceivable: number;
      inventory: number;
      prepaidExpenses: number;
      otherCurrentAssets: number;
      totalCurrentAssets: number;
    };
    nonCurrentAssets: {
      propertyPlantEquipment: number;
      intangibleAssets: number;
      investments: number;
      otherNonCurrentAssets: number;
      totalNonCurrentAssets: number;
    };
    totalAssets: number;
  };
  liabilities: {
    currentLiabilities: {
      accountsPayable: number;
      shortTermDebt: number;
      accruedExpenses: number;
      otherCurrentLiabilities: number;
      totalCurrentLiabilities: number;
    };
    nonCurrentLiabilities: {
      longTermDebt: number;
      deferredTaxLiabilities: number;
      otherNonCurrentLiabilities: number;
      totalNonCurrentLiabilities: number;
    };
    totalLiabilities: number;
  };
  equity: {
    shareCapital: number;
    retainedEarnings: number;
    otherEquity: number;
    totalEquity: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface IncomeStatementData {
  id: string;
  businessId: string;
  period: string;
  year: number;
  revenue: {
    salesRevenue: number;
    serviceRevenue: number;
    otherRevenue: number;
    totalRevenue: number;
  };
  expenses: {
    costOfGoodsSold: number;
    operatingExpenses: {
      salariesWages: number;
      rent: number;
      utilities: number;
      marketing: number;
      depreciation: number;
      otherOperatingExpenses: number;
      totalOperatingExpenses: number;
    };
    nonOperatingExpenses: {
      interestExpense: number;
      otherNonOperatingExpenses: number;
      totalNonOperatingExpenses: number;
    };
    totalExpenses: number;
  };
  grossProfit: number;
  operatingIncome: number;
  netIncome: number;
  createdAt: string;
  updatedAt: string;
}

export interface CashFlowData {
  id: string;
  businessId: string;
  period: string;
  year: number;
  operatingActivities: {
    netIncome: number;
    depreciation: number;
    accountsReceivableChange: number;
    inventoryChange: number;
    accountsPayableChange: number;
    otherOperatingChanges: number;
    netCashFromOperating: number;
  };
  investingActivities: {
    capitalExpenditures: number;
    assetSales: number;
    investments: number;
    otherInvestingActivities: number;
    netCashFromInvesting: number;
  };
  financingActivities: {
    debtProceeds: number;
    debtRepayments: number;
    equityProceeds: number;
    dividendsPaid: number;
    otherFinancingActivities: number;
    netCashFromFinancing: number;
  };
  netCashChange: number;
  beginningCash: number;
  endingCash: number;
  createdAt: string;
  updatedAt: string;
}

// DTOs for generating financial statements
export interface GenerateBalanceSheetDto {
  businessId: string;
  period: string;
  year: number;
  includeComparatives?: boolean;
}

export interface GenerateIncomeStatementDto {
  businessId: string;
  period: string;
  year: number;
  includeComparatives?: boolean;
}

export interface GenerateCashFlowDto {
  businessId: string;
  period: string;
  year: number;
  includeComparatives?: boolean;
}

class FinancialStatementsService {
  private readonly baseUrl = "/financial-statements";

  /**
   * Generate balance sheet
   */
  async generateBalanceSheet(
    data: GenerateBalanceSheetDto
  ): Promise<ApiResponse<BalanceSheetData>> {
    try {
      return await apiClient.post<BalanceSheetData>(
        `${this.baseUrl}/balance-sheet`,
        data
      );
    } catch (error) {
      console.error("Generate balance sheet error:", error);
      throw error;
    }
  }

  /**
   * Generate income statement
   */
  async generateIncomeStatement(
    data: GenerateIncomeStatementDto
  ): Promise<ApiResponse<IncomeStatementData>> {
    try {
      return await apiClient.post<IncomeStatementData>(
        `${this.baseUrl}/income-statement`,
        data
      );
    } catch (error) {
      console.error("Generate income statement error:", error);
      throw error;
    }
  }

  /**
   * Generate cash flow statement
   */
  async generateCashFlow(
    data: GenerateCashFlowDto
  ): Promise<ApiResponse<CashFlowData>> {
    try {
      return await apiClient.post<CashFlowData>(
        `${this.baseUrl}/cash-flow`,
        data
      );
    } catch (error) {
      console.error("Generate cash flow error:", error);
      throw error;
    }
  }

  /**
   * Get balance sheet by business and period
   */
  async getBalanceSheet(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<BalanceSheetData>> {
    try {
      return await apiClient.get<BalanceSheetData>(
        `/balance-sheet/${businessId}`,
        {
          period,
          year,
        }
      );
    } catch (error) {
      console.error("Get balance sheet error:", error);
      throw error;
    }
  }

  /**
   * Get income statement by business and period
   */
  async getIncomeStatement(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<IncomeStatementData>> {
    try {
      return await apiClient.get<IncomeStatementData>(
        `/income-statement/${businessId}`,
        {
          period,
          year,
        }
      );
    } catch (error) {
      console.error("Get income statement error:", error);
      throw error;
    }
  }

  /**
   * Get cash flow statement by business and period
   */
  async getCashFlow(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<CashFlowData>> {
    try {
      return await apiClient.get<CashFlowData>(`/cash-flow/${businessId}`, {
        period,
        year,
      });
    } catch (error) {
      console.error("Get cash flow error:", error);
      throw error;
    }
  }

  /**
   * Export balance sheet to PDF
   */
  async exportBalanceSheetPDF(
    businessId: string,
    period: string,
    year: number
  ): Promise<void> {
    try {
      await apiClient.downloadFile(
        `/balance-sheet/${businessId}/export/pdf?period=${period}&year=${year}`,
        `balance-sheet-${businessId}-${period}-${year}.pdf`
      );
    } catch (error) {
      console.error("Export balance sheet PDF error:", error);
      throw error;
    }
  }

  /**
   * Export income statement to PDF
   */
  async exportIncomeStatementPDF(
    businessId: string,
    period: string,
    year: number
  ): Promise<void> {
    try {
      await apiClient.downloadFile(
        `/income-statement/${businessId}/export/pdf?period=${period}&year=${year}`,
        `income-statement-${businessId}-${period}-${year}.pdf`
      );
    } catch (error) {
      console.error("Export income statement PDF error:", error);
      throw error;
    }
  }

  /**
   * Export cash flow statement to PDF
   */
  async exportCashFlowPDF(
    businessId: string,
    period: string,
    year: number
  ): Promise<void> {
    try {
      await apiClient.downloadFile(
        `/cash-flow/${businessId}/export/pdf?period=${period}&year=${year}`,
        `cash-flow-${businessId}-${period}-${year}.pdf`
      );
    } catch (error) {
      console.error("Export cash flow PDF error:", error);
      throw error;
    }
  }

  /**
   * Get financial ratios
   */
  async getFinancialRatios(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<any>> {
    try {
      return await apiClient.get(`${this.baseUrl}/ratios/${businessId}`, {
        period,
        year,
      });
    } catch (error) {
      console.error("Get financial ratios error:", error);
      throw error;
    }
  }

  /**
   * Get financial analysis
   */
  async getFinancialAnalysis(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<any>> {
    try {
      return await apiClient.get(`${this.baseUrl}/analysis/${businessId}`, {
        period,
        year,
      });
    } catch (error) {
      console.error("Get financial analysis error:", error);
      throw error;
    }
  }

  /**
   * Compare financial statements across periods
   */
  async compareStatements(
    businessId: string,
    fromPeriod: string,
    fromYear: number,
    toPeriod: string,
    toYear: number
  ): Promise<ApiResponse<any>> {
    try {
      return await apiClient.get(`${this.baseUrl}/compare/${businessId}`, {
        fromPeriod,
        fromYear,
        toPeriod,
        toYear,
      });
    } catch (error) {
      console.error("Compare statements error:", error);
      throw error;
    }
  }

  /**
   * Get all financial statements for a business
   */
  async getAllStatements(
    businessId: string,
    year?: number
  ): Promise<ApiResponse<any>> {
    try {
      const params = year ? { year } : {};
      return await apiClient.get(`${this.baseUrl}/all/${businessId}`, params);
    } catch (error) {
      console.error("Get all statements error:", error);
      throw error;
    }
  }

  /**
   * Validate financial data
   */
  async validateFinancialData(
    businessId: string,
    period: string,
    year: number
  ): Promise<ApiResponse<any>> {
    try {
      return await apiClient.post(`${this.baseUrl}/validate`, {
        businessId,
        period,
        year,
      });
    } catch (error) {
      console.error("Validate financial data error:", error);
      throw error;
    }
  }
}

// Create and export singleton instance
export const financialStatementsService = new FinancialStatementsService();
