import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h2 className="text-4xl font-bold mb-4">404</h2>
        <p className="text-muted-foreground mb-6">
          The page you are looking for does not exist.
        </p>
        <Button href="/">Go Home</Button>
      </div>
    </main>
  );
}
