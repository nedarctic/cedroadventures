import Safaris from "./safaris";

export async function generateMetadata() {
    return {
        title: "Book an African Safari | Cedro Adventures",
        description:
            "Embark on an unforgettable East African safari with Cedro Adventures. Explore breathtaking destinations like the Serengeti, Maasai Mara, Kilimanjaro, and Zanzibar. Book your trip today!",
        keywords: [
            "African safari",
            "East Africa travel",
            "Serengeti National Park",
            "Maasai Mara",
            "Zanzibar trips",
            "Tanzania safaris",
            "Kenya wildlife tours",
            "Rwanda gorilla trekking",
            "Mount Kilimanjaro climbing",
            "wildlife adventure",
        ],
        openGraph: {
            title: "Book an African Safari | Cedro Adventures",
            description:
                "Your East African adventure starts here! 🌍✨ Discover the best safaris in Kenya, Tanzania, Rwanda, and Zanzibar. Book your dream trip today! 🚀🐘🌿",
            url: "https://www.cedroadventures.com/safaris",
            type: "website",
            images: [
                {
                    url: "/maragamedrivebg.png", // Choose a representative image
                    width: 1200,
                    height: 630,
                    alt: "African Safari with Cedro Adventures",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: "Book an African Safari | Cedro Adventures",
            description:
                "Explore East Africa’s top destinations, from the Serengeti to the Maasai Mara. Unforgettable safaris, cultural experiences, and wildlife encounters await!",
            images: ["/maragamedrivebg.png"],
        },
    };
}

export default function SafarisPage() {
    return <Safaris />
}