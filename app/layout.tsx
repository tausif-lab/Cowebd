import type { Metadata } from "next";
// import { Outfit } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";

// const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "COWEBD | Websites, apps and brands",
  description:
    "IT services studio that designs and builds websites, mobile apps and brand identities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans bg-[#0a0a0a] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
// import type { Metadata } from "next";
// import { Outfit } from "next/font/google";
// import "./globals.css";

// const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

// export const metadata: Metadata = {
//   title: "Portfolio | Joseph Uba",
//   description: "Art Director, Brand Designer, Illustrator",
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body className={`${outfit.variable} font-sans bg-[#0a0a0a] text-white antialiased`}>
//         {children}
//       </body>
//     </html>
//   );
// }
