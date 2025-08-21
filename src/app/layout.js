import { Raleway } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
          <div className="bg-secondary">
            <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3">
              <Navbar></Navbar>
            </div>
          </div>
          {children}
           <div className="bg-secondary">
            <div className="max-w-8xl xl:mx-auto xl:px-9 lg:px-6 mx-3">
              <Footer></Footer>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
