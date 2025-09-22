// Base API URL
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1";

// Authentication URLs
export const authUrls = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,
  FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
  RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
  VERIFY_OTP: `${API_BASE_URL}/auth/verify-otp`,
  CREATE_ACCOUNT: `${API_BASE_URL}/auth/create-account`,
  REGISTER_STEP1: `${API_BASE_URL}/auth/register-step1`,
  REGISTER_STEP2: `${API_BASE_URL}/auth/register-step2`,
  LOGIN_WITH_COMPANY: `${API_BASE_URL}/auth/login-with-company`,
};

// User Management URLs
export const userManagementUrls = {
  REGISTER_USER: `${API_BASE_URL}/auth/register-user`,
  ACCEPT_INVITATION: `${API_BASE_URL}/auth/accept-invitation`,
  CURRENT_USER: `${API_BASE_URL}/users/me`,
  UPDATE_USER: `${API_BASE_URL}/users/me`,
  GET_USERS: `${API_BASE_URL}/users`,
  GET_USER: (id: string) => `${API_BASE_URL}/users/${id}`,
  UPDATE_USER_INFOS: (id: string) => `${API_BASE_URL}/users/${id}`,
  BLOCK_USER: (id: string) => `${API_BASE_URL}/users/${id}/block`,
  UNBLOCK_USER: (id: string) => `${API_BASE_URL}/users/${id}/unblock`,
  ACTIVATE_USER: (id: string) => `${API_BASE_URL}/users/${id}/activate`,
  UPDATE_USER_PASSWORD: (id: string) => `${API_BASE_URL}/users/${id}/password`,
  UPDATE_USER_PHOTO: (id: string) => `${API_BASE_URL}/users/${id}/photo`,
  UPDATE_USER_SELFIE: (id: string) => `${API_BASE_URL}/users/${id}/selfie`,
  UPDATE_USER_PAPER_IMAGES: (id: string) =>
    `${API_BASE_URL}/users/${id}/paper-images`,
  UPDATE_USER_VERIFICATION_STATUS: (id: string) =>
    `${API_BASE_URL}/users/${id}/verification-status`,
  GET_USER_ORDERS: `${API_BASE_URL}/users/orders`,
  GET_CURRENT_USER: `${API_BASE_URL}/users/me`,
  CHANGE_USER_PASSWORD: `${API_BASE_URL}/users/change-password`,
  UPDATE_USER_ADDRESS: (id: string) => `${API_BASE_URL}/users/${id}/address`,
  ADD_USER_ADDRESS: `${API_BASE_URL}/users/address`,
};

// Business URLs
export const businessUrls = {
  GET_BUSINESSES: `${API_BASE_URL}/businesses`,
  GET_BUSINESS: (id: string) => `${API_BASE_URL}/businesses/${id}`,
  CREATE_BUSINESS: `${API_BASE_URL}/businesses`,
  UPDATE_BUSINESS: (id: string) => `${API_BASE_URL}/businesses/${id}`,
  DELETE_BUSINESS: (id: string) => `${API_BASE_URL}/businesses/${id}`,
};

// Balance Sheet URLs
export const balanceSheetUrls = {
  GET_BALANCE_SHEETS: `${API_BASE_URL}/balance-sheets`,
  GET_BALANCE_SHEET: (id: string) => `${API_BASE_URL}/balance-sheets/${id}`,
  CREATE_BALANCE_SHEET: `${API_BASE_URL}/balance-sheets`,
  UPDATE_BALANCE_SHEET: (id: string) => `${API_BASE_URL}/balance-sheets/${id}`,
  DELETE_BALANCE_SHEET: (id: string) => `${API_BASE_URL}/balance-sheets/${id}`,
  UPLOAD_BALANCE_SHEET: `${API_BASE_URL}/balance-sheets/upload`,
  PROCESS_BALANCE_SHEET: (id: string) =>
    `${API_BASE_URL}/balance-sheets/${id}/process`,
};

// DSF Report URLs
export const dsfReportUrls = {
  GET_DSF_REPORTS: `${API_BASE_URL}/dsf-reports`,
  GET_DSF_REPORT: (id: string) => `${API_BASE_URL}/dsf-reports/${id}`,
  CREATE_DSF_REPORT: `${API_BASE_URL}/dsf-reports`,
  UPDATE_DSF_REPORT: (id: string) => `${API_BASE_URL}/dsf-reports/${id}`,
  DELETE_DSF_REPORT: (id: string) => `${API_BASE_URL}/dsf-reports/${id}`,
  START_PROCESSING: (id: string) => `${API_BASE_URL}/dsf-reports/${id}/start`,
  DOWNLOAD_REPORT: (id: string) => `${API_BASE_URL}/dsf-reports/${id}/download`,
  GET_REPORT_STATUS: (id: string) => `${API_BASE_URL}/dsf-reports/${id}/status`,
};

// File Management URLs
export const fileUrls = {
  GET_FILES: `${API_BASE_URL}/files`,
  GET_FILE: (id: string) => `${API_BASE_URL}/files/${id}`,
  UPLOAD_FILE: `${API_BASE_URL}/files`,
  UPDATE_FILE: (id: string) => `${API_BASE_URL}/files/${id}`,
  DELETE_FILE: (id: string) => `${API_BASE_URL}/files/${id}`,
  DOWNLOAD_FILE: (id: string) => `${API_BASE_URL}/files/${id}/download`,
};

// System Settings URLs
export const systemSettingsUrls = {
  GET_SETTINGS: `${API_BASE_URL}/system-settings`,
  UPDATE_SETTINGS: `${API_BASE_URL}/system-settings`,
  GET_SETTING: (key: string) => `${API_BASE_URL}/system-settings/${key}`,
  UPDATE_SETTING: (key: string) => `${API_BASE_URL}/system-settings/${key}`,
};

// Business Logic URLs
export const businessLogicUrls = {
  CALCULATE_RATIOS: `${API_BASE_URL}/business-logic/calculate/ratios`,
  GENERATE_STATEMENTS: `${API_BASE_URL}/business-logic/calculate/statements`,
  VALIDATE_COMPLIANCE: `${API_BASE_URL}/business-logic/compliance/syscohada`,
  PROCESS_EXCEL_TEMPLATE: `${API_BASE_URL}/business-logic/process-template`,
};

// Tenant URLs
export const tenantUrls = {
  GET_TENANTS: `${API_BASE_URL}/tenants`,
  GET_TENANT: (id: string) => `${API_BASE_URL}/tenants/${id}`,
  CREATE_TENANT: `${API_BASE_URL}/tenants`,
  UPDATE_TENANT: (id: string) => `${API_BASE_URL}/tenants/${id}`,
  DELETE_TENANT: (id: string) => `${API_BASE_URL}/tenants/${id}`,
  GET_TENANT_USERS: (id: string) => `${API_BASE_URL}/tenants/${id}/users`,
  ADD_TENANT_USER: (id: string) => `${API_BASE_URL}/tenants/${id}/users`,
  REMOVE_TENANT_USER: (tenantId: string, userId: string) =>
    `${API_BASE_URL}/tenants/${tenantId}/users/${userId}`,
};

// Audit Log URLs
export const auditLogUrls = {
  GET_AUDIT_LOGS: `${API_BASE_URL}/audit-logs`,
  GET_AUDIT_LOG: (id: string) => `${API_BASE_URL}/audit-logs/${id}`,
  CREATE_AUDIT_LOG: `${API_BASE_URL}/audit-logs`,
  GET_USER_AUDIT_LOGS: (userId: string) =>
    `${API_BASE_URL}/audit-logs/user/${userId}`,
  GET_ENTITY_AUDIT_LOGS: (entityType: string, entityId: string) =>
    `${API_BASE_URL}/audit-logs/entity/${entityType}/${entityId}`,
};

// Company URLs (for KYC/KYB processes)
export const companyUrls = {
  COMPLETE_KYB: `${API_BASE_URL}/company/complete-kyb`,
  COMPLETE_KYC: `${API_BASE_URL}/company/complete-kyc`,
  GET_TRANSACTIONS: `${API_BASE_URL}/company/transactions`,
  GET_ONBOARDING_STEPS: `${API_BASE_URL}/company/onboarding-steps`,
  GET_WALLETS: `${API_BASE_URL}/company/wallets`,
};

// Wallet URLs
export const walletUrls = {
  GET_WALLETS: `${API_BASE_URL}/wallets`,
  GET_WALLET: (id: string) => `${API_BASE_URL}/wallets/${id}`,
  CREATE_WALLET: `${API_BASE_URL}/wallets`,
  UPDATE_WALLET: (id: string) => `${API_BASE_URL}/wallets/${id}`,
  DELETE_WALLET: (id: string) => `${API_BASE_URL}/wallets/${id}`,
  GET_WALLET_TRANSACTIONS: (id: string) =>
    `${API_BASE_URL}/wallets/${id}/transactions`,
};

// Card URLs
export const cardUrls = {
  GET_CARDS: `${API_BASE_URL}/cards`,
  GET_CARD: (id: string) => `${API_BASE_URL}/cards/${id}`,
  CREATE_CARD: `${API_BASE_URL}/cards`,
  UPDATE_CARD: (id: string) => `${API_BASE_URL}/cards/${id}`,
  DELETE_CARD: (id: string) => `${API_BASE_URL}/cards/${id}`,
  BLOCK_CARD: (id: string) => `${API_BASE_URL}/cards/${id}/block`,
  UNBLOCK_CARD: (id: string) => `${API_BASE_URL}/cards/${id}/unblock`,
};

// Customer URLs
export const customerUrls = {
  GET_CUSTOMERS: `${API_BASE_URL}/customers`,
  GET_CUSTOMER: (id: string) => `${API_BASE_URL}/customers/${id}`,
  CREATE_CUSTOMER: `${API_BASE_URL}/customers`,
  UPDATE_CUSTOMER: (id: string) => `${API_BASE_URL}/customers/${id}`,
  DELETE_CUSTOMER: (id: string) => `${API_BASE_URL}/customers/${id}`,
  GET_CUSTOMER_TRANSACTIONS: (id: string) =>
    `${API_BASE_URL}/customers/${id}/transactions`,
  GET_CUSTOMER_TRANSFERS: (id: string) =>
    `${API_BASE_URL}/customers/${id}/transfers`,
  GET_CUSTOMER_STATS: `${API_BASE_URL}/customers/stats`,
  GET_KYC_STATS: `${API_BASE_URL}/customers/kyc-stats`,
};

// Settings URLs
export const settingsUrls = {
  GET_SETTINGS: `${API_BASE_URL}/settings`,
  UPDATE_SETTINGS: `${API_BASE_URL}/settings`,
  GET_SETTING: (key: string) => `${API_BASE_URL}/settings/${key}`,
  UPDATE_SETTING: (key: string) => `${API_BASE_URL}/settings/${key}`,
};

// Developers URLs
export const developersUrls = {
  GET_LOGS: `${API_BASE_URL}/developers/logs`,
  GET_METRICS: `${API_BASE_URL}/developers/metrics`,
  GET_SYSTEM_INFO: `${API_BASE_URL}/developers/system-info`,
  CLEAR_CACHE: `${API_BASE_URL}/developers/clear-cache`,
};
