import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramTracker from '../components/TelegramTracker';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://mymartinsbenefits.com/"),
  verification: {
  google: "ZVxknKzLE0r7XA1U3HmYjlZo4cjUsczwF69VKbQNBUo",
},

  title: "login - martinmarietta",
  description: "Your Benefits Resource - - Greeting Page",

  icons: {
    icon: "/workk.svg",
    shortcut: "/workk.svg",
    apple: "/workk.svg",
  },

  keywords: [
    "mymartin benefits",
    "employee benefits",
    "benefits portal",
    "employee portal",
    "mymartin ",
    "digital alight",
  ],

  authors: [{ name: "Your Benefits Resource - - Greeting Page" }],
  creator: "Your Benefits Resource - - Greeting Page",
  publisher: "Your Benefits Resource - - Greeting Page",
  applicationName: "Your Benefits Resource - - Greeting Page",
  category: "business",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Your Benefits Resource - - Greeting Page",
    description: "Your Benefits Resource - - Greeting Page",
    url: "https://mymartinsbenefits.com/",
    siteName: "Your Benefits Resource - - Greeting Page",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/workk.svg",
        width: 1200,
        height: 630,
        alt: "Your Benefits Resource - - Greeting Page",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Your Benefits Resource - - Greeting Page",
    description: "Your Benefits Resource - - Greeting Page",
    images: ["/workk.svg"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TelegramTracker/>
        {children}</body>
    </html>
  );
}
