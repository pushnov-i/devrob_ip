import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="border-b bg-background">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            DevRob
          </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" href="/">
              Home
            </Button>
            <Button variant="ghost" href="/about">
              About
            </Button>
            <Button variant="ghost" href="/contact">
              Contact
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
