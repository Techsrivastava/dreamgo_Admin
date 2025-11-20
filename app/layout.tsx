import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { GuidesProvider } from "@/contexts/guides-context";
import { PackagesProvider } from "@/contexts/packages-context";
import { CouponsProvider } from '@/contexts/coupons-context';
import { NotificationProvider } from '@/contexts/notification-context';

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Dream Go India Admin - Dashboard Management",
  description: "Dream Go India Admin Panel - Manage bookings, packages, and travel adventures with ease",
  themeColor: "#DC143C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <NotificationProvider isAdmin={true}>
          <GuidesProvider>
            <PackagesProvider>
              <CouponsProvider>
                {children}
              </CouponsProvider>
            </PackagesProvider>
          </GuidesProvider>
        </NotificationProvider>
        <Toaster />
      </body>
    </html>
  );
}
