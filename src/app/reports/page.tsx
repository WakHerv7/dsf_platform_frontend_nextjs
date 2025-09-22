"use client";

import React from "react";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import { ReportGenerator } from "../../components/reports/ReportGenerator";

function ReportsPage() {
  return <ReportGenerator />;
}

export default function ReportsPageWithProtection() {
  return (
    <ProtectedRoute>
      <ReportsPage />
    </ProtectedRoute>
  );
}
