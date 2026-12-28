import type { Metadata } from "next";
import type { ReactNode } from "react";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return {
    alternates: { canonical: `https://oshipulse.vercel.app/idols/${id}` },
    openGraph: { url: `https://oshipulse.vercel.app/idols/${id}` },
  };
}

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
