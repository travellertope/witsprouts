import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const BASE_URL = "https://witsprouts.org";
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/home/hero-bg.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "The Witsprouts Project",
    template: "%s · The Witsprouts Project",
  },
  description:
    "To foster a deeper engagement in African arts and culture. Building platforms, opportunities, and communities for Africa's creative generation.",
  openGraph: {
    type: "website",
    siteName: "The Witsprouts Project",
    locale: "en_NG",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "The Witsprouts Project" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@witsproutsorg",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Witsprouts Project",
  url: BASE_URL,
  logo: `${BASE_URL}/brand/logo-on-light.png`,
  sameAs: ["https://instagram.com/witsproutsorg"],
  description:
    "A cultural organisation building platforms, opportunities, and communities for Africa's creative generation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body text-ink bg-paper">
        {children}
      </body>
    </html>
  );
}
