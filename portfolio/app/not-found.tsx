import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] items-center">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="font-mono text-sm text-primary/80">
            &gt; error.code: 404
          </p>
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            Not Found
          </h1>
          <p className="max-w-md text-muted-foreground">
            The requested resource could not be located in the system.
          </p>
          <Button asChild>
            <Link href="/">Return to Command Center</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
