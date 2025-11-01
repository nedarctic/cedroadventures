import Book from "./book";

export async function generateMetadata() {
    return {
        title: "Book a Trip - Cedro Adventures",
        description: "Plan your next adventure with Cedro Adventures. Choose your destinations and book an unforgettable experience today!",
        icons: {
            icon: "/cedroadventureslogo.svg",
        },
        keywords: [
            "travel",
            "safari",
            "booking",
            "adventure",
            "Cedro Adventures",
            "destinations",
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
        authors: [{ name: "Cedro Adventures" }],
        openGraph: {
            title: "Book a Trip - Cedro Adventures",
            description: "Plan your safari adventure with Cedro Adventures today!",
            images: "/cedroadventureslogo.svg",
            url: "https://www.cedroadventures.com/book",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Book a Trip - Cedro Adventures",
            description: "Plan your safari adventure with Cedro Adventures today!",
            images: ["/cedroadventureslogo.svg"],
        },
    };
}

export default function BookPage() {
    return (
        <Book />
    );
}