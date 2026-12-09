"use client";

import { ErrorFallback } from "@/components/ui-custom/error-fallback";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <ErrorFallback
      error={error}
      onRetry={retry}
      code="500 · Runtime Error"
      title="Something went wrong."
      description="An unexpected error interrupted rendering this page. You can retry the request or return to the home page."
    />
  );
}
