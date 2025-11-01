export interface Statement {
    iconPath: string;
    alt: string;
    title: string;
    content: string;
}

export interface Attraction {
    id: string,
    destPath: string;
    path: string;
    country: string;
    destination: string;
    alias: string;
    desc: string;
    tripImgPath: string;
    info: string;
}

export interface FormData {
    name: string;
    email: string;
    fromDate: null | Date;
    toDate: null | Date;
    destinations: string[];  // Define destinations as an array of strings
    customDestination: string;
}

export interface HelpFormData {
    name: string
    email: string
    message: string
}