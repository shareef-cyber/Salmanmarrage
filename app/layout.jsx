import Footer from "./components/Common/Footer/Footer";
import Header from "./components/Common/Header/Header";
import "./globals.css";
import ReduxProvider from "./provider/ReduxProvider";

export const metadata = {
  title: "ESR Holiday  2025",
  description:
    "Discover the best ESR Holiday",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <ReduxProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
