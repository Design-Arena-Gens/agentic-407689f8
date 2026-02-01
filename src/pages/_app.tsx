import type { AppProps } from "next/app";
import { DefaultSeo } from "next-seo";
import Head from "next/head";
import { SWRConfig } from "swr";
import { useEffect } from "react";

import "@/styles/globals.css";
import { AuthProvider } from "@/context/auth-context";
import { CartProvider } from "@/context/cart-context";
import Layout from "@/layouts/main-layout";

const App = ({ Component, pageProps }: AppProps) => {
  useEffect(() => {
    const theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <DefaultSeo
        titleTemplate="%s | Angantic Commerce"
        defaultTitle="Angantic Commerce"
        description="Modern full-stack e-commerce experience built with Angantic CLI best practices."
        openGraph={{
          type: "website",
          locale: "en_US",
          url: "https://agentic-407689f8.vercel.app",
          site_name: "Angantic Commerce",
        }}
        twitter={{
          handle: "@angantic",
          site: "@angantic",
          cardType: "summary_large_image",
        }}
      />
      <SWRConfig
        value={{
          fetcher: async (resource, init) => {
            const res = await fetch(resource, {
              credentials: "include",
              ...init,
            });
            if (!res.ok) {
              throw new Error(await res.text());
            }
            return res.json();
          },
        }}
      >
        <AuthProvider>
          <CartProvider>
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </CartProvider>
        </AuthProvider>
      </SWRConfig>
    </>
  );
};

export default App;
