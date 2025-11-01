import { type Metadata } from "next";
import Discover from "./discover";
import { attractionsData } from "@/app/lib/data";

type tParams = Promise<{ id: string }>;

export async function generateMetadata(props: { params: tParams }): Promise<Metadata> {
    const { id } = await props.params;

    if (!id) {
        return {
            title: "Destination Not Found",
            description: "This destination does not exist.",
        };
    }

    const index = Number(id);

    if (isNaN(index) || index < 0 || index >= attractionsData.length) {
        return {
            title: "Destination Not Found",
            description: "This destination does not exist.",
        };
    }

    const attraction = attractionsData[index];

    return {
        title: `Discover ${attraction.destination} | Cedro Adventures`,
        description: attraction.info,
        icons: {
            icon: "/cedroadventureslogo.svg",
        },
        keywords: [
            "Discover East Africa",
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
            title: `Discover ${attraction.destination}`,
            description: attraction.info,
            images: [{ url: attraction.path }],
        },
    };
}

export default async function DiscoverPage(props: { params: tParams }) {
    const { id } = await props.params;

    if (!id) {
        return <p>Data not found</p>;
    }

    return <Discover id={id} />;
}
