import type { Metadata } from "next";
import { Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { PageLoader } from "@/components/page-loader";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space"
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display"
});

const siteUrl = "https://amitkesharwani.dev";
const title = "Amit Kumar Kesharwani | 3D Developer Portfolio";
const description =
  "Computer Science undergraduate skilled in DSA, Web Development, and Cyber Security. Explore Amit Kumar Kesharwani's futuristic 3D portfolio, projects, research, and C++ learning blog.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Amit Kumar Kesharwani",
    "Developer Portfolio",
    "Next.js Portfolio",
    "React Three Fiber",
    "C++ Blog",
    "Cyber Security",
    "DSA"
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Amit Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Amit Kumar Kesharwani Portfolio"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.svg"]
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-[#02030a] font-sans text-white antialiased",
          spaceGrotesk.variable,
          orbitron.variable
        )}
      >
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
