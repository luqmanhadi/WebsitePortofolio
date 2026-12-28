import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-fg md:text-5xl">
        Out of scope.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        This page doesn&rsquo;t exist — but everything worth seeing is one click away.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        <ArrowLeft className="size-4" />
        Back to the portfolio
      </Link>
    </div>
  );
}
