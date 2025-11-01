import { Mohave, Dosis } from "next/font/google";

export const mohave = Mohave({
    variable: "--font-mohave",
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    style: ["normal", "italic"],
});

export const dosis = Dosis({
    variable: "--font-dosis",
    subsets: ["latin"],
    weight: ["200", "300", "400", "500", "600", "700", "800"],
});
