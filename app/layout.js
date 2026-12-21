import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Tablecraft Export | Hotel tableware shipped worldwide",
  description:
    "Stainless steel, ceramic and biodegradable tableware for hotels, resorts, restaurants and caterers worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
