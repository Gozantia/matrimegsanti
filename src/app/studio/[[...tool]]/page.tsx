import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "./StudioClient";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-50 px-6 text-center text-neutral-900">
        <h1 className="mb-3 text-2xl font-semibold">Sanity Studio</h1>
        <p className="max-w-md text-sm text-neutral-600">
          Configura{" "}
          <code className="rounded bg-neutral-200 px-1.5 py-0.5">
            NEXT_PUBLIC_SANITY_PROJECT_ID
          </code>{" "}
          en <code className="rounded bg-neutral-200 px-1.5 py-0.5">.env.local</code>{" "}
          para activar Sanity Studio.
        </p>
      </main>
    );
  }

  return <StudioClient />;
}
