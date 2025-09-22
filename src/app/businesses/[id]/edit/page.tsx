"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { Button } from "../../../../components/ui/Button";
import {
  FormField,
  FormSection,
  FormActions,
} from "../../../../components/ui/FormField";
import { ProtectedRoute } from "../../../../components/auth/ProtectedRoute";
import {
  BusinessService,
  useUpdateBusiness,
} from "../../../../services/businessService";
import { ArrowLeft, Building2, Save, Loader2 } from "lucide-react";
import Link from "next/link";

const businessSchema = z.object({
  name: z.string().min(2, "Business name must be at least 2 characters"),
  industry: z.string().min(1, "Please select an industry"),
  description: z.string().optional(),
  address: z.object({
    street: z.string().min(1, "Street address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State/Province is required"),
    postalCode: z.string().min(1, "Postal code is required"),
    country: z.string().min(1, "Country is required"),
  }),
  contact: z.object({
    phone: z.string().min(1, "Phone number is required"),
    email: z.string().email("Please enter a valid email address"),
    website: z.string().url().optional().or(z.literal("")),
  }),
  taxId: z.string().optional(),
  fiscalYearEnd: z.string().min(1, "Fiscal year end is required"),
  currency: z.string().min(1, "Currency is required"),
});

type BusinessFormData = z.infer<typeof businessSchema>;

const industries = [
  "Manufacturing",
  "Retail",
  "Technology",
  "Healthcare",
  "Finance",
  "Real Estate",
  "Construction",
  "Transportation",
  "Agriculture",
  "Education",
  "Hospitality",
  "Entertainment",
  "Other",
];

const currencies = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "XAF", name: "CFA Franc" },
];

function BusinessEditForm() {
  const router = useRouter();
  const params = useParams();
  const businessId = params.id as string;

  const updateBusinessMutation = useUpdateBusiness();

  // Fetch business data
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

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<BusinessFormData>({
    resolver: zodResolver(businessSchema),
  });

  // Reset form when business data is loaded
  React.useEffect(() => {
    if (business) {
      reset({
        name: business.name || "",
        industry: business.industry || "",
        description: business.description || "",
        address: {
          street: business.address?.street || "",
          city: business.address?.city || "",
          state: business.address?.state || "",
          postalCode: business.address?.postalCode || "",
          country: business.address?.country || "",
        },
        contact: {
          phone: business.contact?.phone || "",
          email: business.contact?.email || "",
          website: business.contact?.website || "",
        },
        taxId: business.taxId || "",
        fiscalYearEnd: business.fiscalYearEnd || "",
        currency: business.currency || "",
      });
    }
  }, [business, reset]);

  const onSubmit = async (data: BusinessFormData) => {
    try {
      await updateBusinessMutation.mutateAsync({
        id: businessId,
        businessData: data,
      });
      router.push("/businesses");
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to update business. Please try again.";
      setError("root", {
        message: errorMessage,
      });
    }
  };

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

  if (error) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center py-12">
          <div className="text-red-600 mb-4">
            <Building2 className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-lg font-medium">Error loading business</h3>
            <p className="text-sm">Please try again later.</p>
          </div>
          <Button onClick={() => router.push("/businesses")}>
            Back to Businesses
          </Button>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl font-bold text-gray-900">Edit Business</h1>
            <p className="text-gray-600 mt-1">
              Update business profile information.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Information */}
        <FormSection
          title="Basic Information"
          description="Enter the fundamental details about your business."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              type="input"
              label="Business Name"
              required
              error={errors.name}
              inputProps={{
                ...register("name"),
                placeholder: "Enter business name",
              }}
            />

            <FormField
              type="select"
              label="Industry"
              required
              error={errors.industry}
              selectProps={{
                ...register("industry"),
              }}
            >
              <option value="">Select an industry</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </FormField>
          </div>

          <FormField
            type="textarea"
            label="Description"
            helperText="Optional description of your business"
            error={errors.description}
            textareaProps={{
              ...register("description"),
              placeholder: "Describe your business activities...",
              rows: 3,
            }}
          />
        </FormSection>

        {/* Address Information */}
        <FormSection
          title="Address Information"
          description="Provide the business address details."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              type="input"
              label="Street Address"
              required
              error={errors.address?.street}
              inputProps={{
                ...register("address.street"),
                placeholder: "123 Main Street",
              }}
            />

            <FormField
              type="input"
              label="City"
              required
              error={errors.address?.city}
              inputProps={{
                ...register("address.city"),
                placeholder: "City name",
              }}
            />

            <FormField
              type="input"
              label="State/Province"
              required
              error={errors.address?.state}
              inputProps={{
                ...register("address.state"),
                placeholder: "State or Province",
              }}
            />

            <FormField
              type="input"
              label="Postal Code"
              required
              error={errors.address?.postalCode}
              inputProps={{
                ...register("address.postalCode"),
                placeholder: "Postal code",
              }}
            />

            <FormField
              type="input"
              label="Country"
              required
              error={errors.address?.country}
              inputProps={{
                ...register("address.country"),
                placeholder: "Country",
              }}
            />
          </div>
        </FormSection>

        {/* Contact Information */}
        <FormSection
          title="Contact Information"
          description="Business contact details for communication."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              type="input"
              label="Phone Number"
              required
              error={errors.contact?.phone}
              inputProps={{
                ...register("contact.phone"),
                placeholder: "+237 6XX XXX XXX",
                type: "tel",
              }}
            />

            <FormField
              type="input"
              label="Email Address"
              required
              error={errors.contact?.email}
              inputProps={{
                ...register("contact.email"),
                placeholder: "contact@business.com",
                type: "email",
              }}
            />

            <FormField
              type="input"
              label="Website"
              error={errors.contact?.website}
              inputProps={{
                ...register("contact.website"),
                placeholder: "https://www.business.com",
                type: "url",
              }}
            />
          </div>
        </FormSection>

        {/* Financial Information */}
        <FormSection
          title="Financial Information"
          description="Configure financial settings for your business."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              type="input"
              label="Tax ID"
              error={errors.taxId}
              inputProps={{
                ...register("taxId"),
                placeholder: "Tax identification number",
              }}
            />

            <FormField
              type="select"
              label="Currency"
              required
              error={errors.currency}
              selectProps={{
                ...register("currency"),
              }}
            >
              <option value="">Select currency</option>
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </FormField>

            <FormField
              type="input"
              label="Fiscal Year End"
              required
              error={errors.fiscalYearEnd}
              inputProps={{
                ...register("fiscalYearEnd"),
                placeholder: "MM-DD",
                type: "text",
              }}
            />
          </div>
        </FormSection>

        {/* Error Display */}
        {errors.root && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-600 text-sm">{errors.root.message}</p>
          </div>
        )}

        {/* Form Actions */}
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/businesses")}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={updateBusinessMutation.isPending}>
            <Save className="h-4 w-4 mr-2" />
            {updateBusinessMutation.isPending
              ? "Updating..."
              : "Update Business"}
          </Button>
        </FormActions>
      </form>
    </div>
  );
}

export default function BusinessEditPage() {
  return (
    <ProtectedRoute>
      <BusinessEditForm />
    </ProtectedRoute>
  );
}
