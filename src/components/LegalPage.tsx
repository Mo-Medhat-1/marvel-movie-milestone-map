import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="font-display text-4xl tracking-wide">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">آخر تحديث: {updated}</p>
        <div className="mt-8 space-y-6 leading-loose [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_ul]:list-disc [&_ul]:ps-5 [&_a]:text-primary [&_a]:underline">
          {children}
        </div>
      </main>
    </div>
  );
}
