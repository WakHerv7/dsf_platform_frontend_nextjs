"use client";

import React, { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Select } from "../../components/ui/Select";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import {
  Zap,
  Database,
  CreditCard,
  Building2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Settings,
  RefreshCw,
  Eye,
  Plus,
  Link as LinkIcon,
  Unlink,
  Activity,
  Clock,
  Shield,
  Globe,
} from "lucide-react";
import Link from "next/link";

interface Integration {
  id: string;
  name: string;
  type: "erp" | "banking" | "accounting" | "other";
  provider: string;
  status: "connected" | "disconnected" | "error" | "syncing";
  lastSync?: string;
  nextSync?: string;
  errorMessage?: string;
  config: {
    apiKey?: string;
    apiSecret?: string;
    baseUrl?: string;
    username?: string;
    password?: string;
  };
}

interface SyncLog {
  id: string;
  integrationId: string;
  integrationName: string;
  status: "success" | "error" | "warning";
  message: string;
  recordsProcessed: number;
  timestamp: string;
  duration: number;
}

function IntegrationsPage() {
  const [selectedIntegration, setSelectedIntegration] =
    useState<Integration | null>(null);
  const [showConfigModal, setShowConfigModal] = useState(false);

  // Mock integrations data
  const integrations: Integration[] = [
    {
      id: "1",
      name: "SAP Business One",
      type: "erp",
      provider: "SAP",
      status: "connected",
      lastSync: "2024-01-15T10:30:00Z",
      nextSync: "2024-01-15T14:30:00Z",
      config: {
        baseUrl: "https://sap-api.company.com",
        username: "api_user",
      },
    },
    {
      id: "2",
      name: "Bank of Cameroon API",
      type: "banking",
      provider: "BOC",
      status: "connected",
      lastSync: "2024-01-15T09:00:00Z",
      nextSync: "2024-01-15T13:00:00Z",
      config: {
        apiKey: "••••••••••••••••",
        baseUrl: "https://api.boc.cm",
      },
    },
    {
      id: "3",
      name: "QuickBooks Online",
      type: "accounting",
      provider: "Intuit",
      status: "error",
      lastSync: "2024-01-14T16:45:00Z",
      errorMessage: "Authentication token expired",
      config: {
        apiKey: "••••••••••••••••",
        baseUrl: "https://quickbooks.api.intuit.com",
      },
    },
    {
      id: "4",
      name: "Oracle ERP Cloud",
      type: "erp",
      provider: "Oracle",
      status: "disconnected",
      config: {},
    },
    {
      id: "5",
      name: "Stripe Payments",
      type: "banking",
      provider: "Stripe",
      status: "syncing",
      lastSync: "2024-01-15T11:15:00Z",
      config: {
        apiKey: "••••••••••••••••",
        baseUrl: "https://api.stripe.com",
      },
    },
  ];

  // Mock sync logs
  const syncLogs: SyncLog[] = [
    {
      id: "1",
      integrationId: "1",
      integrationName: "SAP Business One",
      status: "success",
      message: "Successfully synced 1,247 customer records",
      recordsProcessed: 1247,
      timestamp: "2024-01-15T10:30:00Z",
      duration: 45,
    },
    {
      id: "2",
      integrationId: "2",
      integrationName: "Bank of Cameroon API",
      status: "success",
      message: "Transaction data synchronized successfully",
      recordsProcessed: 89,
      timestamp: "2024-01-15T09:00:00Z",
      duration: 12,
    },
    {
      id: "3",
      integrationId: "3",
      integrationName: "QuickBooks Online",
      status: "error",
      message: "API authentication failed - token expired",
      recordsProcessed: 0,
      timestamp: "2024-01-14T16:45:00Z",
      duration: 5,
    },
    {
      id: "4",
      integrationId: "5",
      integrationName: "Stripe Payments",
      status: "success",
      message: "Payment records updated successfully",
      recordsProcessed: 156,
      timestamp: "2024-01-15T11:15:00Z",
      duration: 28,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "disconnected":
        return <XCircle className="h-5 w-5 text-gray-500" />;
      case "error":
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "syncing":
        return <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800";
      case "disconnected":
        return "bg-gray-100 text-gray-800";
      case "error":
        return "bg-red-100 text-red-800";
      case "syncing":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "erp":
        return <Database className="h-5 w-5 text-blue-500" />;
      case "banking":
        return <CreditCard className="h-5 w-5 text-green-500" />;
      case "accounting":
        return <Building2 className="h-5 w-5 text-purple-500" />;
      default:
        return <Globe className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSyncStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-green-600";
      case "error":
        return "text-red-600";
      case "warning":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  const handleConfigureIntegration = (integration: Integration) => {
    setSelectedIntegration(integration);
    setShowConfigModal(true);
  };

  const handleTestConnection = async (integrationId: string) => {
    // Mock API call
    console.log(`Testing connection for integration ${integrationId}`);
  };

  const handleSyncNow = async (integrationId: string) => {
    // Mock API call
    console.log(`Syncing integration ${integrationId}`);
  };

  const connectedIntegrations = integrations.filter(
    (i) => i.status === "connected"
  ).length;
  const totalIntegrations = integrations.length;
  const syncingIntegrations = integrations.filter(
    (i) => i.status === "syncing"
  ).length;
  const errorIntegrations = integrations.filter(
    (i) => i.status === "error"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600 mt-1">
            Connect and manage external systems and APIs.
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <Link href="/integrations/setup">
              <Plus className="h-4 w-4 mr-2" />
              Add Integration
            </Link>
          </Button>
          <Button asChild>
            <Link href="/integrations/marketplace">
              <Zap className="h-4 w-4 mr-2" />
              Integration Marketplace
            </Link>
          </Button>
        </div>
      </div>

      {/* Integration Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Integrations
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {totalIntegrations}
              </p>
            </div>
            <Zap className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Connected</p>
              <p className="text-2xl font-bold text-green-600">
                {connectedIntegrations}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Syncing</p>
              <p className="text-2xl font-bold text-blue-600">
                {syncingIntegrations}
              </p>
            </div>
            <RefreshCw className="h-8 w-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Errors</p>
              <p className="text-2xl font-bold text-red-600">
                {errorIntegrations}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Integration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  {getTypeIcon(integration.type)}
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900">
                      {integration.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {integration.provider}
                    </p>
                  </div>
                </div>
                {getStatusIcon(integration.status)}
              </div>

              <div className="mb-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                    integration.status
                  )}`}
                >
                  {integration.status.charAt(0).toUpperCase() +
                    integration.status.slice(1)}
                </span>
              </div>

              {integration.lastSync && (
                <div className="text-sm text-gray-600 mb-2">
                  <p>
                    Last sync: {new Date(integration.lastSync).toLocaleString()}
                  </p>
                </div>
              )}

              {integration.errorMessage && (
                <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
                  <p className="text-sm text-red-700">
                    {integration.errorMessage}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleConfigureIntegration(integration)}
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleTestConnection(integration.id)}
                    disabled={integration.status === "syncing"}
                  >
                    <Activity className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSyncNow(integration.id)}
                    disabled={
                      integration.status === "syncing" ||
                      integration.status === "disconnected"
                    }
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center space-x-1">
                  {integration.status === "connected" ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600"
                    >
                      <Unlink className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-green-600"
                    >
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Add New Integration Card */}
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors duration-200">
          <div className="p-6 text-center">
            <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Add New Integration
            </h3>
            <p className="text-gray-600 mb-4">
              Connect to ERPs, banking APIs, and other business systems.
            </p>
            <Button asChild>
              <Link href="/integrations/setup">
                <Plus className="h-4 w-4 mr-2" />
                Set Up Integration
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Sync Logs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Sync Activity
            </h3>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All Logs
            </Button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {syncLogs.map((log) => (
            <div key={log.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`flex-shrink-0 ${
                      log.status === "success"
                        ? "text-green-500"
                        : log.status === "error"
                        ? "text-red-500"
                        : "text-yellow-500"
                    }`}
                  >
                    {log.status === "success" ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : log.status === "error" ? (
                      <XCircle className="h-5 w-5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {log.integrationName}
                    </p>
                    <p className="text-sm text-gray-600">{log.message}</p>
                  </div>
                </div>

                <div className="text-right text-sm text-gray-600">
                  <p>{log.recordsProcessed} records</p>
                  <p>{log.duration}s</p>
                  <p className="text-xs">
                    {new Date(log.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Integration Types Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center mb-4">
            <Database className="h-6 w-6 text-blue-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">ERP Systems</h3>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Connect to SAP, Oracle, Microsoft Dynamics, and other ERP systems
            for seamless data synchronization.
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Connected:</span>
            <span className="font-medium text-green-600">
              {
                integrations.filter(
                  (i) => i.type === "erp" && i.status === "connected"
                ).length
              }
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center mb-4">
            <CreditCard className="h-6 w-6 text-green-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">
              Banking APIs
            </h3>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Integrate with banking APIs for real-time transaction data and
            automated reconciliation.
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Connected:</span>
            <span className="font-medium text-green-600">
              {
                integrations.filter(
                  (i) => i.type === "banking" && i.status === "connected"
                ).length
              }
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center mb-4">
            <Building2 className="h-6 w-6 text-purple-500 mr-3" />
            <h3 className="text-lg font-semibold text-gray-900">
              Accounting Software
            </h3>
          </div>
          <p className="text-gray-600 text-sm mb-4">
            Sync with QuickBooks, Xero, and other accounting platforms for
            unified financial management.
          </p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Connected:</span>
            <span className="font-medium text-green-600">
              {
                integrations.filter(
                  (i) => i.type === "accounting" && i.status === "connected"
                ).length
              }
            </span>
          </div>
        </div>
      </div>

      {/* Configuration Modal Placeholder */}
      {showConfigModal && selectedIntegration && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Configure {selectedIntegration.name}
              </h3>
              <div className="space-y-4">
                {Object.entries(selectedIntegration.config).map(
                  ([key, value]) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {key.charAt(0).toUpperCase() +
                          key.slice(1).replace(/([A-Z])/g, " $1")}
                      </label>
                      <Input
                        type={
                          key.includes("password") || key.includes("secret")
                            ? "password"
                            : "text"
                        }
                        defaultValue={value || ""}
                        placeholder={`Enter ${key}`}
                      />
                    </div>
                  )
                )}
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowConfigModal(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setShowConfigModal(false)}>
                  Save Configuration
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function IntegrationsWrapper() {
  return (
    <ProtectedRoute>
      <IntegrationsPage />
    </ProtectedRoute>
  );
}
