import Home from "./home";

export async function generateMetadata() {
  return {
    title: "Cedro Adventures | Unforgettable East African Safaris & Tours",
    description:
      "Explore East Africa’s breathtaking landscapes, iconic wildlife, and rich cultures with Cedro Adventures. From the Serengeti to Mount Kilimanjaro, experience the best safaris, beach getaways, and guided tours tailored to your travel dreams.",
    icons: {
      icon: "/cedroadventureslogo.svg",
    },
    images: [
      {
        url: '/serengetidest.png',
        width: 800,
        height: 600,
      },
      {
        url: '/maasaimarabg.png',
        width: 800,
        height: 600,
      },
      {
        url: '/volcanoesbg.png',
        width: 800,
        height: 600,
      },
    ],
    type: 'website',
    siteName: 'Cedro Adventures',
    keywords: [
      "East Africa tours",
      "Cedro Adventures",
      "cedroadventures",
      "cedroadventures.com",
      "Cedro Tours",
      "Magical East Africa",
      "East Africa Travel",
      "African travel company",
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
    robots: "index, follow",
    openGraph: {
      title: "Cedro Adventures | Unforgettable East African Safaris & Tours",
      description:
        "Discover breathtaking safaris and travel experiences across Kenya, Tanzania, and Rwanda with Cedro Adventures.",
      url: "https://www.cedroadventures.com",
      type: "website",
      images: [
        {
          url: "/public/serengetibg.png",
          width: 1200,
          height: 630,
          alt: "Cedro Adventures - Explore East Africa",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Cedro Adventures | Unforgettable East African Safaris & Tours",
      description:
        "Experience the magic of East Africa with expertly curated safaris, gorilla trekking, beach getaways, and more.",
      images: ["/cedroadventureslogo.svg"],
    },
  };
}

export default function HomePage() {
  return(
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Cedro Adventures",
            "url": "https://www.cedroadventures.com",
            "logo": "https://www.cedroadventures.com/cedroadventureslogo.svg", // must be absolute URL
            "sameAs": [
              "https://www.instagram.com/cedroadventures",
              "https://www.linkedin.com/company/cedro-adventures",
              "https://www.facebook.com/cedroasafaris",
              "https://x.com/cedroadventures"
            ]
          }),
        }}
      />
      <Home />
    </>
  );
}