import { Suspense } from "react";
import AdminClipsClient from "./AdminClipsClient";

export default function AdminClipsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-3">
          <div className="h-8 w-48 rounded-lg shimmer" />
          <div className="h-16 rounded-2xl shimmer" />
          <div className="h-16 rounded-2xl shimmer" />
        </div>
      }
    >
      <AdminClipsClient />
    </Suspense>
  );
}
