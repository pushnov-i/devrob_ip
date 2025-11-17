"use client";

import { useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <AlertCircle className="h-4 w-4 absolute left-4 top-4" />
        <div className="pl-7">
          <AlertTitle>Failed to load product</AlertTitle>
          <AlertDescription className="mt-2">
            {error.message || "Could not load the product details"}
          </AlertDescription>
        </div>
      </Alert>
      <div className="flex justify-center gap-4 mt-6">
        <Button onClick={reset} variant="outline">
          Try again
        </Button>
        <Button href="/">Back to products</Button>
      </div>
    </main>
  );
}
