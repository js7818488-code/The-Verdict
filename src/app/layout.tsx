import type { Metadata } from "next";
import {
    Caveat,
    Fraunces,
    JetBrains_Mono,
    Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { VerdictProvider } from "@/context/VerdictContext";
import { BgmPlayer } from "@/components/BgmPlayer";

const fraunces = Fraunces({
    variable: "--font-fraunces",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
    variable: "--font-caveat",
    subsets: ["latin"],
    weight: ["500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
    variable: "--font-jetbrains",
    subsets: ["latin"],
    weight: ["400", "500"],
});

export const metadata: Metadata = {
    title: "The Verdict - A Cozy Casebook About How You Judge",
    description:
    "An indie paper-notebook mystery where there are no right answers - only a quiet mirror of how your mind reads people.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
        lang="en"
        className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable} ${jetbrains.variable} h-full antialiased`}
        >
            <body className="min-h-full desk-grid text-ink-primary flex flex-col">
                <VerdictProvider>
                    {children}
                    <BgmPlayer />
                </VerdictProvider>
            </body>
        </html>
    );
}