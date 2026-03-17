import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bank Street School for Children | Progressive Education NYC",
  description: "Discover progressive, student-centered education for ages 3–8th grade on the Upper West Side of NYC. Schedule your tour today.",
  keywords: "private school New York, progressive elementary school NYC, preschool Upper West Side, child-centered education, Bank Street School",
  metadataBase: new URL("https://bankstreetschool.org"),
  alternates: {
    canonical: "https://bankstreetschool.org",
  },
  openGraph: {
    title: "Bank Street School for Children | Progressive Education",
    description: "Where children learn to think, create, and grow. Discover progressive education in NYC.",
    url: "https://bankstreetschool.org",
    siteName: "Bank Street School for Children",
    type: "website",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg",
        alt: "Bank Street School Classroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bank Street School for Children | Progressive Education",
    description: "Student-centered learning on NYC's Upper West Side. Ages 3–8th grade.",
    images: ["http://img.b2bpic.net/free-photo/positive-female-school-teacher-helping-curly-haired-girl-her-task_74855-16429.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${dmSans.variable} ${inter.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}