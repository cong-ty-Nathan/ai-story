import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Provider from "./Provider";
import { ClerkProvider } from "@clerk/nextjs";

const nunito = Nunito({ subsets: ["latin"] });



export const metadata: Metadata = {
  title: "Kids Story | Create Magical Stories",
  description: "Create personalized, illustrated stories inspired by your child's imagination.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${nunito.className} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <Provider>
            {children}
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
