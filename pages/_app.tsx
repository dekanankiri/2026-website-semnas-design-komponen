import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Montserrat } from "@next/font/google";
import "@/components/Events/event.css";
import "@/pages/faq/faq.css";
import "@/pages/call-for-paper/call-for-paper.css";
import { WebsiteProvider } from "@/contexts/WebsiteContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-montserrat",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`${montserrat.variable} font-sans`}>
      <WebsiteProvider>
        <Component {...pageProps} />
      </WebsiteProvider>
    </main>
  );
}
