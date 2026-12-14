import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { CartProvider } from "@/contexts/CartContext";
import { AppProvider } from "@/components/providers/AppProvider";
import { FeedbackDialog } from "@/components/FeedbackDialog";
import SiteFooter from "@/components/SiteFooter";
import { FeedbackLauncherButton } from "@/components/FeedbackLauncherButton";
import { getSiteUrl } from "@/lib/site-url";
import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"] });
const SUNSET_MODE = false;

export const metadata: Metadata = {
  title: "VCM Suite - Free Tools for Creators and Businesses",
  description: "Free online tools, utilities, and workflow helpers from VCM Suite.",
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VCM Suite - Free Tools for Creators and Businesses",
    description: "Free online tools, utilities, and workflow helpers from VCM Suite.",
    url: "/",
    siteName: "VCM Suite",
    type: "website",
  },
  verification: {
    google: '5cb76b900fd3341c',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {!SUNSET_MODE && (
          <>
            <Script id="internal-user-flag" strategy="beforeInteractive">
              {`
                if (localStorage.getItem('vcm_internal_user') === 'true') {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({
                    user_properties: { internal_user: 'true' }
                  });
                }
              `}
            </Script>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-0SGBDR0QMG"
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-0SGBDR0QMG');
              `}
            </Script>
            <Script id="ops-page-view" strategy="afterInteractive">
              {`
                (function () {
                  try {
                    var referrer = document.referrer || "";
                    var isOrganic = /(google\\.|bing\\.|yahoo\\.|duckduckgo\\.|ecosia\\.|baidu\\.|yandex\\.)/i.test(referrer);
                    fetch("/api/analytics/track", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        event: "page_view",
                        properties: {
                          path: window.location.pathname,
                          referrer: referrer,
                          isOrganic: isOrganic
                        }
                      }),
                      keepalive: true
                    }).catch(function () {});
                  } catch (e) {}
                })();
              `}
            </Script>
          </>
        )}
      </head>
      <body className={inter.className}>
        <ClerkProvider
          publishableKey={process.env.CLERK_PUBLISHABLE_KEY}
          dynamic
          signInUrl="/login"
          signUpUrl="/signup"
          appearance={{
            theme: shadcn,
            options: {
              logoPlacement: "inside",
              logoLinkUrl: getSiteUrl(),
              logoImageUrl: `${getSiteUrl()}/logo.svg`,
            },
            variables: {
              colorPrimary: "#f97316",
              colorForeground: "#18181b",
              colorMutedForeground: "#71717a",
              colorBackground: "#ffffff",
              colorInput: "#ffffff",
              colorInputForeground: "#18181b",
              colorDanger: "#dc2626",
              colorNeutral: "#27272a",
              fontFamily: "Inter, sans-serif",
              borderRadius: "0.75rem",
            },
            elements: {
              cardBox: "bg-white rounded-2xl shadow-xl border border-zinc-200",
              card: "shadow-none",
              formButtonPrimary: "bg-orange-500 hover:bg-orange-600",
              footerActionLink: "text-orange-600 hover:text-orange-700",
            },
          }}
          localization={{
            signIn: {
              start: {
                title: "Welcome back",
                subtitle: "Sign in to access your VCM Suite account",
              },
            },
            signUp: {
              start: {
                title: "Create your account",
                subtitle: "Sign up for free. No purchase required.",
              },
            },
          }}
        >
          {SUNSET_MODE ? (
            <main className="min-h-screen">{children}</main>
          ) : (
            <CartProvider>
              <AppProvider>
                <div className="min-h-screen flex flex-col">
                  <Navbar />
                  <main className="flex-1">
                    {children}
                  </main>
                  <SiteFooter />
                </div>
                <FeedbackLauncherButton />
                <FeedbackDialog hideTrigger />
              </AppProvider>
            </CartProvider>
          )}
        </ClerkProvider>
      </body>
    </html>
  );
}
