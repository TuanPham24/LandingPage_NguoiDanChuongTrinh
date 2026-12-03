import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Oswald } from "next/font/google";
import { contact, curriculum, organizer, site } from "@/lib/content";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Condensed display face for headlines — echoes the poster's title lettering. */
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain before publishing.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Khóa đào tạo Người dẫn chương trình Truyền hình | VTV Nam Bộ · VTV College";
const description =
  "Rèn luyện giọng nói, tư duy biên tập, xây dựng lời dẫn và thực hành tại trường quay VTV Nam Bộ cùng đội ngũ BTV, MC. 70% thực hành, 4 thể loại dẫn, chứng chỉ của Trường Cao đẳng Truyền hình.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "khóa học MC",
    "người dẫn chương trình truyền hình",
    "học dẫn chương trình TP.HCM",
    "khóa học MC sự kiện",
    "lớp MC VTV",
    "VTV Nam Bộ",
    "VTV College",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: organizer.name,
    title,
    description,
    url: "/",
    images: [
      {
        url: "/images/course/og-mc.jpg",
        width: 1200,
        height: 675,
        alt: "Poster Khóa đào tạo Người dẫn chương trình Truyền hình — VTV Nam Bộ, VTV College",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/course/og-mc.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#071d63",
  width: "device-width",
  initialScale: 1,
};

const provider = {
  "@type": "Organization",
  name: organizer.fullName,
  telephone: contact.phones[0].label,
  email: contact.email.label,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: site.name,
  description: curriculum.modules.map((m) => `${m.title}: ${m.points.join(" ")}`).join(" "),
  inLanguage: "vi",
  provider: { ...provider, address: { "@type": "PostalAddress", streetAddress: site.location, addressCountry: "VN" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables reveal animations only when JS runs — content stays visible otherwise. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
