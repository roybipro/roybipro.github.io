import type { Metadata } from "next";
import { alternateName, personName, profileDescription, siteUrl } from "./seo";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const title = `${personName} (${alternateName}) | Full-Stack Developer & AI/ML Researcher`;

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title,
  description: profileDescription,
  icons: { icon: `${basePath}/images/favicon.png` },
  alternates: { canonical: "/" },
  authors: [{ name: personName, url: `${siteUrl}/` }],
  verification: { google: "BAZsVLGM9XeXCXaAG-r71pFd-3uvqGt5JTy_oZBCtOc" },
  openGraph: {
    title,
    description: profileDescription,
    type: "website",
    url: "/",
    siteName: personName,
    images: [{ url: "images/my-photo.jpg", width: 1200, height: 1600, alt: "Roy Bipro (Bipro Roy)" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profileDescription,
    images: ["images/my-photo.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
