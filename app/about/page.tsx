import About from "./about";

export async function generateMetadata() {
    return {
        title: "About Us | Cedro Adventures",
        description:
            "Discover Cedro Adventures, a safari company founded with passion and expertise. We craft tailor-made safaris across East Africa, ensuring authentic and unforgettable travel experiences.",
        icons: {
            icon: "/cedroadventureslogo.svg",
        },
        keywords: [
            "East Africa tours",
            "Cedro Adventures",
            "Cedro Tours",
            "Cedro Travel",
            "Cedro Company",
            "Kenya Tours",
            "Tanzania Tours",
            "Rwanda Tours",
            "African safaris",
            "Kenya travel",
            "Tanzania safaris",
            "Rwanda gorilla trekking",
            "Zanzibar beaches",
            "Serengeti migration",
            "Maasai Mara tours",
            "adventure travel",
            "eco-tourism",
            "Mount Kilimanjaro climbing",
            "best African safari packages",
            "Lorna Tangus",
            "Justus Kimtai",
            "Kelvin Kimutai",
            "Tabitha Chebet",
        ],
        openGraph: {
            title: "About Cedro Adventures | Authentic African Safaris",
            description:
                "Cedro Adventures is dedicated to creating unforgettable safari experiences across East Africa, combining adventure, comfort, and sustainability.",
            images: [
                {
                    url: "/cedroadventureslogo.svg",
                    width: 800,
                    height: 600,
                    alt: "Cedro Adventures Logo",
                },
            ],
            type: "website",
        },
    };;
}

export default function AboutPage() {
    return <About />;
}