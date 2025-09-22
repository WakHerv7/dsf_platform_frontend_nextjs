"use client";

import React from "react";
import { ProtectedRoute } from "../../components/auth/ProtectedRoute";
import { FileManager } from "../../components/files/FileManager";

function FilesPage() {
  return <FileManager />;
}

export default function FilesPageWithProtection() {
  return (
    <ProtectedRoute>
      <FilesPage />
    </ProtectedRoute>
  );
}
