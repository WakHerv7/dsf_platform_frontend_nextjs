"use client";

import React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "../../../components/ui/Button";
import {
  FormField,
  FormSection,
  FormActions,
} from "../../../components/ui/FormField";
import { ProtectedRoute } from "../../../components/auth/ProtectedRoute";
import { useCreateBalanceSheet } from "../../../services/balanceSheetService";
import {
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  Calculator,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const accountEntrySchema = z.object({
  accountCode: z.string().min(1, "Account code is required"),
  accountName: z.string().min(1, "Account name is required"),
  accountType: z.enum([
    "Asset",
    "Liability",
    "Equity",
    "Revenue",
    "Expense",
    "Other",
  ]),
  debit: z.number().min(0, "Debit must be non-negative").optional(),
  credit: z.number().min(0, "Credit must be non-negative").optional(),
});

const balanceSheetSchema = z
  .object({
    businessId: z.string().min(1, "Please select a business"),
    period: z.string().min(1, "Period is required"),
    description: z.string().optional(),
    entries: z
      .array(accountEntrySchema)
      .min(1, "At least one account entry is required"),
  })
  .refine(
    (data) => {
      // Check that entries balance (total debits should equal total credits)
      const totalDebits = data.entries.reduce(
        (sum, entry) => sum + (entry.debit || 0),
        0
      );
      const totalCredits = data.entries.reduce(
        (sum, entry) => sum + (entry.credit || 0),
        0
      );
      return Math.abs(totalDebits - totalCredits) < 0.01; // Allow small floating point differences
    },
    {
      message: "Total debits must equal total credits",
      path: ["entries"],
    }
  );

type BalanceSheetFormData = z.infer<typeof balanceSheetSchema>;

// Mock business data - replace with actual API call
const businesses = [
  { id: "1", name: "TechCorp Inc." },
  { id: "2", name: "FinancePlus Ltd." },
  { id: "3", name: "GlobalTrade Co." },
];

const accountTypes = [
  { value: "Asset", label: "Asset" },
  { value: "Liability", label: "Liability" },
  { value: "Equity", label: "Equity" },
  { value: "Revenue", label: "Revenue" },
  { value: "Expense", label: "Expense" },
  { value: "Other", label: "Other" },
];

function ManualBalanceSheetForm() {
  const createBalanceSheetMutation = useCreateBalanceSheet();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
    setError,
  } = useForm<BalanceSheetFormData>({
    resolver: zodResolver(balanceSheetSchema),
    defaultValues: {
      entries: [
        {
          accountCode: "",
          accountName: "",
          accountType: "Asset",
          debit: undefined,
          credit: undefined,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "entries",
  });

  const watchedEntries = watch("entries");

  // Calculate totals
  const totalDebits =
    watchedEntries?.reduce((sum, entry) => sum + (entry.debit || 0), 0) || 0;

  const totalCredits =
    watchedEntries?.reduce((sum, entry) => sum + (entry.credit || 0), 0) || 0;

  const isBalanced = Math.abs(totalDebits - totalCredits) < 0.01;

  const onSubmit = async (data: BalanceSheetFormData) => {
    try {
      await createBalanceSheetMutation.mutateAsync(data);
      // Redirect to balance sheets list or show success message
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Failed to create balance sheet. Please try again.";
      setError("root", {
        message: errorMessage,
      });
    }
  };

  const addEntry = () => {
    append({
      accountCode: "",
      accountName: "",
      accountType: "Asset",
      debit: undefined,
      credit: undefined,
    });
  };

  const removeEntry = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/balance-sheets">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Balance Sheets
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Manual Balance Sheet Entry
            </h1>
            <p className="text-gray-600 mt-1">
              Enter your trial balance data manually to generate DSF reports.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Information */}
        <FormSection
          title="Balance Sheet Information"
          description="Basic details about this balance sheet entry."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              type="select"
              label="Business"
              required
              error={errors.businessId}
              selectProps={{
                ...register("businessId"),
              }}
            >
              <option value="">Select business</option>
              {businesses.map((business) => (
                <option key={business.id} value={business.id}>
                  {business.name}
                </option>
              ))}
            </FormField>

            <FormField
              type="input"
              label="Accounting Period"
              required
              error={errors.period}
              inputProps={{
                ...register("period"),
                type: "month",
                placeholder: "Select period",
              }}
            />

            <FormField
              type="input"
              label="Description"
              error={errors.description}
              inputProps={{
                ...register("description"),
                placeholder: "Optional description",
              }}
            />
          </div>
        </FormSection>

        {/* Account Entries */}
        <FormSection
          title="Account Entries"
          description="Enter your trial balance account information. Total debits must equal total credits."
        >
          {/* Balance Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Total Debits</p>
                  <p className="text-lg font-semibold text-blue-600">
                    {totalDebits.toLocaleString()}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Total Credits</p>
                  <p className="text-lg font-semibold text-green-600">
                    {totalCredits.toLocaleString()}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Difference</p>
                  <p
                    className={`text-lg font-semibold ${
                      Math.abs(totalDebits - totalCredits) < 0.01
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {Math.abs(totalDebits - totalCredits).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                {isBalanced ? (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    <span className="text-sm font-medium">Balanced</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    <span className="text-sm font-medium">Out of Balance</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Entries Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Account Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Account Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Debit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Credit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {fields.map((field, index) => (
                  <tr key={field.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        {...register(`entries.${index}.accountCode`)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., 1001"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        {...register(`entries.${index}.accountName`)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Account description"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        {...register(`entries.${index}.accountType`)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        {accountTypes.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        {...register(`entries.${index}.debit`, {
                          valueAsNumber: true,
                        })}
                        type="number"
                        step="0.01"
                        min="0"
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        {...register(`entries.${index}.credit`, {
                          valueAsNumber: true,
                        })}
                        type="number"
                        step="0.01"
                        min="0"
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="0.00"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeEntry(index)}
                        disabled={fields.length === 1}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add Entry Button */}
          <div className="flex justify-center pt-4">
            <Button type="button" variant="outline" onClick={addEntry}>
              <Plus className="h-4 w-4 mr-2" />
              Add Account Entry
            </Button>
          </div>

          {/* Validation Errors */}
          {errors.entries && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-red-600 text-sm">{errors.entries.message}</p>
            </div>
          )}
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
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={createBalanceSheetMutation.isPending || !isBalanced}
          >
            <Save className="h-4 w-4 mr-2" />
            {createBalanceSheetMutation.isPending
              ? "Creating..."
              : "Create Balance Sheet"}
          </Button>
        </FormActions>
      </form>

      {/* Help Section */}
      <div className="bg-blue-50 rounded-lg p-6">
        <div className="flex items-start">
          <Calculator className="h-6 w-6 text-blue-600 mt-0.5 mr-3" />
          <div>
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Balance Sheet Guidelines
            </h3>
            <div className="text-sm text-blue-800 space-y-2">
              <p>
                <strong>Double-entry accounting:</strong> Every transaction must
                have equal debits and credits.
              </p>
              <p>
                <strong>Account types:</strong> Assets and expenses are normally
                debited, while liabilities, equity, and revenues are normally
                credited.
              </p>
              <p>
                <strong>Validation:</strong> The form will automatically check
                that your entries are balanced before allowing submission.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ManualBalanceSheetPage() {
  return (
    <ProtectedRoute>
      <ManualBalanceSheetForm />
    </ProtectedRoute>
  );
}
