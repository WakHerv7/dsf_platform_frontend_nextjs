"use client";

import React from "react";
import { FieldError } from "react-hook-form";
import { Input } from "./Input";
import { Select } from "./Select";

interface BaseFormFieldProps {
  label?: string;
  error?: FieldError;
  required?: boolean;
  helperText?: string;
  className?: string;
}

interface InputFormFieldProps extends BaseFormFieldProps {
  type: "input";
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

interface SelectFormFieldProps extends BaseFormFieldProps {
  type: "select";
  children: React.ReactNode;
  selectProps?: React.SelectHTMLAttributes<HTMLSelectElement>;
}

interface TextareaFormFieldProps extends BaseFormFieldProps {
  type: "textarea";
  textareaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
}

type FormFieldProps =
  | InputFormFieldProps
  | SelectFormFieldProps
  | TextareaFormFieldProps;

export function FormField(props: FormFieldProps) {
  const { label, error, required, helperText, className } = props;

  const renderField = () => {
    switch (props.type) {
      case "input":
        return (
          <Input
            {...props.inputProps}
            className={`${error ? "border-red-500 focus:border-red-500" : ""} ${
              props.inputProps?.className || ""
            }`}
          />
        );
      case "select":
        return (
          <Select
            {...props.selectProps}
            className={`${error ? "border-red-500 focus:border-red-500" : ""} ${
              props.selectProps?.className || ""
            }`}
          >
            {props.children}
          </Select>
        );
      case "textarea":
        return (
          <textarea
            {...props.textareaProps}
            className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            } ${props.textareaProps?.className || ""}`}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className={`space-y-1 ${className || ""}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {renderField()}
      {error && <p className="text-sm text-red-600">{error.message}</p>}
      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
}

interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormSection({
  title,
  description,
  children,
  className = "",
}: FormSectionProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {(title || description) && (
        <div>
          {title && (
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          )}
          {description && (
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          )}
        </div>
      )}
      <div className="space-y-4">{children}</div>
    </div>
  );
}

interface FormActionsProps {
  children: React.ReactNode;
  className?: string;
}

export function FormActions({ children, className = "" }: FormActionsProps) {
  return (
    <div className={`flex justify-end space-x-3 pt-6 ${className}`}>
      {children}
    </div>
  );
}
