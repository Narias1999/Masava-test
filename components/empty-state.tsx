import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

export const EmptyState = () => {
  return (
    <Alert>
        <AlertTitle>No Orders Found</AlertTitle>
        <AlertDescription>
          There are no orders to display at the moment.
        </AlertDescription>
      </Alert>
  );
};