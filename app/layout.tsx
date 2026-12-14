import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dishant Rathi — Data, AI & Engineering",
  description: "Dishant Rathi is an AI engineer and Technical Associate at GSK, building generative AI, agentic systems and Azure automation.",
  openGraph: { title: "Dishant Rathi — Data, AI & Engineering", description: "Generative AI, agentic systems and enterprise engineering.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
