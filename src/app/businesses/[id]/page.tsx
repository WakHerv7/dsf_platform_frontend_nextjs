"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../../components/ui/Button";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute";
import { BusinessService } from "../../../services/businessService";
import {
  ArrowLeft,
  Building2,
  Edit,
  MapPin,
  Phone,
  Mail,
  Globe,
  DollarSign,
  Calendar,
  Users,
  FileText,
  Loader2,
} from "lucide-react";
import Link from "next/link";

function BusinessDetailPage() {
  const router = useRouter();
  const params = useParams();
  const businessId = params.id as string;

  const {
    data: business,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["business", businessId],
    queryFn: async () => {
      const response = await BusinessService.getBusiness(businessId);
      if (!response.ok) {
        throw new Error("Failed to fetch business");
      }
      const data = await response.json();
      return data.data || data;
    },
    enabled: !!businessId,
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">Loading business...</span>
        </div>
      </div>
    );
  }

  if (error || !business) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <Building2 className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Business not found</h3>
            <p className="text-sm">
              The business you're looking for doesn't exist.
            </p>
          </div>
          <Button onClick={() => router.push("/businesses")}>
            Back to Businesses
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Active";
      case "inactive":
        return "Inactive";
      case "pending":
        return "Pending";
      default:
        return status;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/businesses">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Businesses
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {business.name}
            </h1>
            <p className="text-gray-600 mt-1">
              Business profile and financial information.
            </p>
          </div>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" asChild>
            <Link href={`/businesses/${business.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Business
            </Link>
          </Button>
        </div>
      </div>

      {/* Status and Overview */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {business.name}
              </h2>
              <p className="text-gray-600">{business.industry}</p>
            </div>
          </div>
          <span
            className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(
              business.status
            )}`}
          >
            {getStatusText(business.status)}
          </span>
        </div>

        {business.description && (
          <p className="text-gray-700 mb-6">{business.description}</p>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {business.userCount || 0}
            </p>
            <p className="text-sm text-gray-600">Users</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <FileText className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">
              {business.reportCount || 0}
            </p>
            <p className="text-sm text-gray-600">Reports</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-lg font-bold text-gray-900">
              {business.currency || "XAF"}
            </p>
            <p className="text-sm text-gray-600">Currency</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <Calendar className="h-6 w-6 text-orange-600 mx-auto mb-2" />
            <p className="text-lg font-bold text-gray-900">
              {business.fiscalYearEnd || "12-31"}
            </p>
            <p className="text-sm text-gray-600">FY End</p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Contact Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">Address</p>
                <p className="text-sm text-gray-600">
                  {business.address?.street && `${business.address.street}, `}
                  {business.address?.city && `${business.address.city}, `}
                  {business.address?.state && `${business.address.state} `}
                  {business.address?.postalCode && business.address.postalCode}
                  {business.address?.country && (
                    <>
                      <br />
                      {business.address.country}
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center">
              <Phone className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">Phone</p>
                <p className="text-sm text-gray-600">
                  {business.contact?.phone || "Not provided"}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-900">Email</p>
                <p className="text-sm text-gray-600">
                  {business.contact?.email || "Not provided"}
                </p>
              </div>
            </div>

            {business.contact?.website && (
              <div className="flex items-center">
                <Globe className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Website</p>
                  <a
                    href={business.contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-500"
                  >
                    {business.contact.website}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Financial Information */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Financial Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-900">Tax ID</p>
            <p className="text-sm text-gray-600">
              {business.taxId || "Not provided"}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Currency</p>
            <p className="text-sm text-gray-600">
              {business.currency || "XAF"}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Fiscal Year End</p>
            <p className="text-sm text-gray-600">
              {business.fiscalYearEnd || "December 31"}
            </p>
          </div>
        </div>
      </div>

      {/* Business Metadata */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Business Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-900">Created</p>
            <p className="text-sm text-gray-600">
              {business.createdAt
                ? new Date(business.createdAt).toLocaleDateString()
                : "Unknown"}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Last Updated</p>
            <p className="text-sm text-gray-600">
              {business.updatedAt
                ? new Date(business.updatedAt).toLocaleDateString()
                : "Unknown"}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={`/balance-sheets/upload?businessId=${business.id}`}>
              Upload Balance Sheet
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/reports/generate?businessId=${business.id}`}>
              Generate Report
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href={`/businesses/${business.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Business
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function BusinessDetailWrapper() {
  return (
    <ProtectedRoute>
      <BusinessDetailPage />
    </ProtectedRoute>
  );
}
