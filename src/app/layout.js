import { Raleway } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Navbar from "@/components/Navbar";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Aurora",
  description: "This is Aurora Home Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${raleway.className} antialiased `}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="bg-background border-secondary border-b-1">
            <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3">
              <Navbar></Navbar>
            </div>
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
