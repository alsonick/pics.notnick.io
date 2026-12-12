import "../styles/globals.css";
import { useEffect, useState } from "react";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export default function App({ Component, pageProps }: AppProps) {
  const [showSnow, setShowSnow] = useState(false);

  useEffect(() => {
    // Only show snow decorations in December (month index 11)
    setShowSnow(new Date().getMonth() === 11);
  }, []);

  return (
    <main className={inter.className}>
      <Component {...pageProps} />
      {showSnow ? <Script src="https://app.embed.im/snow.js" defer /> : null}
    </main>
  );
}
