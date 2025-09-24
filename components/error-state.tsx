import { AlertCircle } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "./ui/alert";

export const ErrorState = ({ error }: { error?: Error | null }) => {
  return (
    <Alert variant="destructive">
    <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        {error?.message || "Failed to load orders. Please try again later."}
      </AlertDescription>
    </Alert>
  );
};