import { Statement, Attraction } from "./types";

// data for attractions on landing page
export const attractionsData: Attraction[] = [
    {
        id: "0",
        destPath: "/serengetidest.png",
        path: "/serengetibg.png",
        country: "Tanzania",
        destination: "Serengeti National Park",
        alias: "Serengeti",
        desc: "Witness the great migration, the big five and scenic African wild landscapes",
        tripImgPath: "/serengetibookatrip.png",
        info: `Spanning nearly 15,000 square kilometers in Tanzania, Serengeti National Park is one of the most breathtaking wildlife destinations on Earth. Renowned for its vast golden plains, acacia-dotted landscapes, and the awe-inspiring Great Migration, where millions of wildebeest, zebras, and gazelles traverse the land in search of fresh grazing, the park offers an unparalleled safari experience. Home to the "Big Five" and an incredible diversity of wildlife, Serengeti is a haven for nature enthusiasts, photographers, and adventurers seeking an authentic glimpse into Africa’s untamed beauty.`
    },
    {
        id: "1",
        destPath: "/volcanoesdest.png",
        path: "/volcanoesbg.png",
        country: "Rwanda",
        destination: "Volcanoes National Park",
        alias: "Volcanoes",
        desc: "Meet the majestic mountain gorillas in a magical Rwandan adventure",
        tripImgPath: "/volcanoesbookatrip.png",
        info: `Nestled in the misty highlands of Rwanda, Volcanoes National Park is a breathtaking sanctuary renowned for its lush rainforests, dramatic volcanic landscapes, and, most notably, its population of endangered mountain gorillas. Spanning approximately 160 square kilometers, this park is part of the larger Virunga Massif and offers unforgettable trekking experiences where visitors can encounter these majestic primates up close. Beyond gorilla trekking, the park is home to golden monkeys, diverse bird species, and stunning hiking trails, including the trek to the grave of renowned conservationist Dian Fossey. A visit to Volcanoes National Park is a once-in-a-lifetime adventure into the heart of Africa’s wilderness.`
    },
    {
        id: "2",
        destPath: "/maasaimaradest.png",
        path: "/maasaimarabg.png",
        country: "Kenya",
        destination: "Maasai Mara Game Reserve",
        alias: "M. Mara",
        desc: "The ultimate Kenyan safari destination famous for the wildebeest migration",
        tripImgPath: "/maasaimarabookatrip.png",
        info: `Located in southwestern Kenya, the Maasai Mara Game Reserve is one of Africa’s most spectacular wildlife destinations, famed for its vast savannahs, abundant wildlife, and the iconic Great Migration. Spanning over 1,500 square kilometers, the reserve is home to the "Big Five"—lion, leopard, elephant, buffalo, and rhino—alongside cheetahs, giraffes, and countless other species. The Mara River, teeming with hippos and crocodiles, becomes a dramatic stage for the wildebeest migration as they brave the waters in search of greener pastures. With its rich Maasai culture, breathtaking landscapes, and world-class safari experiences, the Maasai Mara offers an unforgettable adventure in the heart of the African wilderness.`
    },
    {
        id: "3",
        destPath: "/zanzibardest.png",
        path: "/zanzibararchipellagobg.png",
        country: "Zanzibar",
        destination: "Zanzibar Archipelago",
        alias: "Z. Archipelago",
        desc: "Perfect island escape with pristine beaches, rich culture and turquoise waters",
        tripImgPath: "/zanzibararchipellagobookatrip.png",
        info: `The Zanzibar Archipelago, off the coast of Tanzania, is a tropical paradise renowned for its pristine white-sand beaches, crystal-clear turquoise waters, and rich cultural heritage. Comprising the main islands of Unguja (commonly known as Zanzibar) and Pemba, along with several smaller islets, this exotic destination offers a perfect blend of relaxation and adventure. Visitors can explore Stone Town, a UNESCO World Heritage Site with winding alleys, spice markets, and historic architecture reflecting African, Arab, and European influences. With world-class diving, vibrant marine life, and a fascinating history as the "Spice Islands," Zanzibar is an idyllic escape for beach lovers, history enthusiasts, and adventure seekers alike.`
    },
    {
        id: "4",
        destPath: "/kilimanjarodest.png",
        path: "/kilimanjarobg.png",
        country: "Tanzania",
        destination: "Mount Kilimanjaro",
        alias: "Kilimanjaro",
        desc: "Ultimate trekking adventure to the 'Roof of Africa'",
        tripImgPath: "/kilimanjarobookatrip.png",
        info: `Mount Kilimanjaro is the highest peak in Africa and a dream destination for adventurers and nature lovers alike. This iconic, snow-capped mountain in Tanzania stands at 5,895 meters (19,341 feet) and offers an unforgettable trekking experience through diverse landscapes, from lush rainforests and alpine meadows to the breathtaking summit of Uhuru Peak. Whether you're an experienced climber or a first-time trekker, Kilimanjaro’s well-established routes provide a challenging yet rewarding journey, offering stunning panoramic views and a profound sense of achievement.`
    },
    {
        id: "5",
        destPath: "/amboselibg.png",
        path: "/amboselibg.png",
        country: "Kenya",
        destination: "Amboseli National Park",
        alias: "Amboseli",
        desc: "Elephants roam at the shadow of Mt Kilimanjaro",
        tripImgPath: "/amboselibookatrip.png",
        info: `Amboseli National Park, located in southern Kenya, is a breathtaking wildlife haven famous for its large herds of free-roaming elephants set against the stunning backdrop of Mount Kilimanjaro. Covering approximately 392 square kilometers, the park features diverse ecosystems, including vast open plains, acacia woodlands, swamps, and seasonal lakes, attracting a wide array of wildlife such as lions, cheetahs, giraffes, and over 400 bird species. Amboseli offers an exceptional safari experience, with spectacular sunrise and sunset views, cultural encounters with the Maasai people, and unmatched photographic opportunities of Africa’s iconic landscapes and wildlife.`
    },
    {
        id: "6",
        destPath: "/lakenakurubg.png",
        path: "/lakenakurubg.png",
        country: "Kenya",
        destination: "Lake Nakuru National Park",
        alias: "Lk Nakuru",
        desc: "Stunning natural paradise with vibrant flamingos and incredible wildlife",
        tripImgPath: "/lakenakurubookatrip.png",
        info: `Lake Nakuru National Park, located in central Kenya’s Rift Valley, is a spectacular wildlife sanctuary famed for its vibrant pink flamingos and diverse ecosystems. Covering approximately 188 square kilometers, the park is centered around the alkaline Lake Nakuru, which attracts thousands of flamingos and other water birds, making it a birdwatcher’s paradise. Beyond its avian wonders, the park is home to rhinos, lions, leopards, giraffes, and buffaloes, thriving in its mix of woodlands, grasslands, and rocky escarpments. With its breathtaking scenery, abundant wildlife, and conservation success stories, Lake Nakuru National Park offers an unforgettable safari experience.`
    },
    {
        id: "7",
        destPath: "/longonotbg.png",
        path: "/longonotbg.png",
        country: "Kenya",
        destination: "Mount Longonot National Park",
        alias: "Mt Longonot",
        desc: "Ultimate hiking destination with breathtaking volcanic landscape",
        tripImgPath: "/mountlongonotbookatrip.png",
        info: `Mount Longonot National Park, located in Kenya’s Great Rift Valley, is a stunning destination known for its dramatic volcanic landscapes and exhilarating hiking experiences. Dominated by Mount Longonot, a dormant stratovolcano rising 2,776 meters above sea level, the park offers adventurous visitors a challenging trek to the crater rim, where breathtaking panoramic views of the Rift Valley and the crater’s dense forest await. The park is home to diverse wildlife, including buffaloes, giraffes, zebras, and various bird species. With its rugged beauty and rewarding trails, Mount Longonot National Park is a must-visit for nature lovers and outdoor enthusiasts.`
    },
    {
        id: "8",
        destPath: "/kenyabg.png",
        path: "/kenyabg.png",
        country: "Kenya",
        destination: "Mount Kenya National Park",
        alias: "Mt Kenya",
        desc: "Majestic peaks, diverse wildlife and unforgettable landscapes",
        tripImgPath: "/mountkenyabookatrip.png",
        info: `Mount Kenya National Park, a UNESCO World Heritage Site, is home to Africa’s second-highest peak and one of Kenya’s most breathtaking natural landmarks. Rising to 5,199 meters, Mount Kenya is an ancient stratovolcano with jagged peaks, glaciers, and alpine meadows, offering spectacular trekking and climbing experiences. The park’s diverse ecosystems range from dense forests and bamboo zones to high-altitude moorlands, supporting a rich variety of wildlife, including elephants, buffaloes, colobus monkeys, and rare mountain species. Whether summiting its challenging peaks or exploring its scenic trails, Mount Kenya National Park is a paradise for adventurers, nature lovers, and photographers alike.`
    },
    {
        id: "9",
        destPath: "/tsavobg.png",
        path: "/tsavobg.png",
        country: "Kenya",
        destination: "Tsavo West National Park",
        alias: "Tsavo",
        desc: "Majestic peaks, diverse wildlife and unforgettable landscapes",
        tripImgPath: "/tsavobookatrip.png",
        info: `Tsavo West National Park, part of Kenya’s largest protected wilderness, is a rugged and breathtaking safari destination known for its dramatic landscapes and diverse wildlife. Covering approximately 9,065 square kilometers, the park features volcanic hills, lava flows, acacia woodlands, and scenic waterholes, including the stunning Mzima Springs, where hippos and crocodiles thrive in crystal-clear waters. Home to the "Big Five," cheetahs, giraffes, and a rich birdlife, Tsavo West offers exceptional game viewing, complemented by unique attractions such as the Shetani Lava Flows and Chyulu Hills. Its untamed beauty and varied terrain make it a must-visit for adventurous travelers.`
    },
];

// why us data
export const whyUs = [
    { title: "Integrity in travel", desc: "We maintain a strict commitment to safeguarding the confidentiality of our clients' information. Our robust data protection practices are designed not only to meet legal requirements but to exceed industry standards." },
    { title: "Dedication", desc: "We are committed to guaranteed customer satisfaction. We aim to meet our customer's expectations and even exceed those expectations whenever possible." },
    { title: "Travel sustainability", desc: "We are deeply committed to responsible travel and take pride in our numerous sustainable practices, which enable us to explore the world consciously and kindly." },
    { title: "Unique itineraries", desc: "We guarantee a seamless and up-to-date tour experience by curating the ultimate vacation bucket-list with unforgettable moments, making your vacation truly exceptional." },
    { title: "Great value for money", desc: "Rest assured, we offer excellent value for your money with affordable and hassle-free group holiday. Our expect tour leaders and passionate local guides ensure memorable coach tours just for you." },
    { title: "Within your travel budget", desc: "A planned itinerary means no hidden costs, making it easy to stick to your budget! We've even got some amazing 'how to travel on a budget' tips just for you." }
];

// client logos
export const clientLogos = [
    { path: "/kwslogo.svg", alt: "Kenya Wildlife Services Logo", href: "https://www.kws.go.ke/" },
    { path: "/natgeologo.svg", alt: "National Geographic Logo", href: "https://www.nationalgeographic.com/" },
    { path: "/tripadvisorlogo.jpeg", alt: "TripAdvisor Logo", href: "https://www.tripadvisor.co.uk/Attraction_Review-g294207-d32985892-Reviews-Cedro_Adventures-Nairobi.html" },
    { path: "/tralogo.jpg", alt: "TRA Logo", href: "https://tra.go.ke/" },
];

// mission, vision and pillars data
export const statementData: Statement[] = [
    { iconPath: "/mission.png", alt: "Mission icon", title: "Mission", content: "To deliver quality service, customized tours, and exciting activities that showcase the diverse beauty, wildlife and culture of East Africa while practising responsible and sustainable tourism and supporting local conservation and development projects." },
    { iconPath: "/vision.png", alt: "Vision icon", title: "Vision", content: "To be the ultimate travel and tours company in East Africa, offering unforgettable and educational adventures that inspire, challenge and transform the lives of our clients." },
    { iconPath: "/pillars.png", alt: "Pillars icon", title: "Pillars", content: "Expertise, Customisation, Quality, Responsibility, Satisfaction" }
];

// Contributing to the community data
export const communityData = [
    {title: "CONTRIBUTING HISTORY", desc: "From the start, we have strived to create businesses that only have a positive impact on Kenya. As pioneers in sustainability, we’ve incorporated environmental and social best practices into every aspect of our businesses.The goals of sustainability in Kenya are guided by the standards and objectives of various respected organizations and groups, such as Sustainable Travel International, Partnership for Global Sustainable Tourism Criteria, the United Nations’ Millennium Development Goals, Kenya government policies and the views of Kenyans themselves."},
    {title: "GIVING BACK TO THE COMMUNITY", desc: "We are committed to creating positive impacts on Kenya through our businesses. We are leaders in sustainability, and we follow environmental and social best practices in everything we do.We align our sustainability goals with the standards and objectives of various respected organizations and groups, such as Sustainable Travel International, Partnership for Global Sustainable Tourism Criteria, the United Nations’ Millennium Development Goals, Kenya government policies and the views of Kenyans themselves."},
    {title: "PARTNERING WITH THE KENYAN SOCIETY", desc: "We believe that sustainability goes beyond reducing our environmental impact; it also means working with local communities to enhance their well-being through tourism, and to empower them to continue the projects we initiated. For years, we have engaged with local leaders to ensure that Cedro Adventures and its guests are not only respectful of Kenyan landscapes, but also beneficial to the lives of Kenyan people."},
    {title: "EDUCATION PROGRAM", desc: "Learn and have fun with wildlife at Cedro Adventures. We have programs for everyone, from savannah to ocean. See amazing animals, learn from experts, and do hands-on activities. Discover the wonders of wildlife with us."},
];

// Team data
export const teamData = [
    { name: "Lorna Tangus", alt: "Lorna Tangus Image", designation: "Founder & Travel and Tour Specialist", path: "/lornaprofile.png", website: "https://cedroadventures.com/" },
    { name: "Kelvin Kimutai", alt: "Kelvin Kimutai Image", designation: "Finance and Operations Manager", path: "/kelvinprofile.png", website: "https://cedroadventures.com/" },
    { name: "Tabitha Chebet", alt: "Tabitha Chebet Image", designation: "Tour Consultant", path: "/tabithaprofile.png", website: "https://www.facebook.com/tabitha.chebet.31" },
    { name: "Jennifer Bor", alt: "Jennifer Bor Image", designation: "Tour coordinator", path: "/jenniffer.jpeg", website: "https://www.facebook.com/tabitha.chebet.31" },
    { name: "Justus Kimtai", alt: "Justus Kimtai Image", designation: "Software Developer", path: "/justusprofile.png", website: "https://justuskimtai.com/" }
];

// Our edge data
export const edgeData = [
    {title: "CUSTOMER FEEDBACK IS HIGLY VALUED", content: "We ensure your safety and security. We understand that booking a safari in Africa is a big decision, and we want you to feel confident and comfortable. Cedro Adventures is a member of the Kenya Association of Tour Operators bonding scheme, which is backed by a leading insurance company, to protect your payments."},
    {title: "TRAVEL AND TOUR GUIDING", content: "We value your feedback. We are always happy and grateful to hear from our customers. Your feedback helps us to improve our performance, maintain our excellence, and innovate our services to meet your needs."},
    {title: "WELFARE, SECURITY AND SAFETY", content: "We ensure your safety and security. We understand that booking a safari in Africa is a big decision, and we want you to feel confident and comfortable. Cedro Adventures is a member of the Kenya Association of Tour Operators bonding scheme, which is backed by a leading insurance company, to protect your payments."}
];
