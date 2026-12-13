import StoreProvider from "./StoreProvider";
import "./globals.css";

export const metadata = {
  title: "Authentication App",
  description: "Next.js Redux Saga Authentication",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}