import type { Metadata } from "next";
import type { ReactNode } from "react";

import { getPublicReport } from "@/lib/reportStore";

type MetadataProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: MetadataProps): Promise<Metadata> {
  const { id } = await params;

  const saved = await getPublicReport(id);

  if (!saved) {
    return {
      title: "Report Not Found | TokenWise",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const annualSavings = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(saved.report.annualSavings);

  const title = `Save ${annualSavings}/year in AI costs | TokenWise`;

  const description =
    "Explore estimated AI API savings, model recommendations and workload optimization strategies.";

  const base = new URL(
    process.env.APP_BASE_URL ?? "http://localhost:3000"
  );

  const reportUrl = new URL(
    `/report/${id}`,
    base
  ).toString();

  const imageUrl = new URL(
    `/report/${id}/opengraph-image`,
    base
  ).toString();

  return {
    metadataBase: base,
    title,
    description,

    openGraph: {
      type: "website",
      siteName: "TokenWise",
      title,
      description,
      url: reportUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "TokenWise estimated annual AI savings",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },

    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function ReportLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}