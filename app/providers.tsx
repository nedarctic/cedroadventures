"use client";

import { createContext, useContext, useState } from "react";

const HomeContext = createContext<{ isHomeActive: boolean; setIsHomeActive: (isHomeActive: boolean) => void } | undefined>(undefined);
const SafarisContext = createContext<{ isSafarisActive: boolean; setIsSafarisActive: (isSafarisActive: boolean) => void } | undefined>(undefined);
const DestinationsContext = createContext<{ isDestinationsActive: boolean; setIsDestinationsActive: (isDestinationsActive: boolean) => void } | undefined>(undefined);
const AboutUsContext = createContext<{ isAboutUsActive: boolean; setIsAboutUsActive: (isAboutUsActive: boolean) => void } | undefined>(undefined);

// Combined Provider Component
export function AppProviders({ children }: { children: React.ReactNode }) {

    const [isHomeActive, setIsHomeActive] = useState(true); // default state
    const [isSafarisActive, setIsSafarisActive] = useState(false);
    const [isDestinationsActive, setIsDestinationsActive] = useState(false);
    const [isAboutUsActive, setIsAboutUsActive] = useState(false);

    return (
        <HomeContext.Provider value={{ isHomeActive, setIsHomeActive }}>
            <SafarisContext.Provider value={{ isSafarisActive, setIsSafarisActive }}>
                <DestinationsContext.Provider value={{ isDestinationsActive, setIsDestinationsActive }}>
                    <AboutUsContext.Provider value={{ isAboutUsActive, setIsAboutUsActive }}>
                        {children}
                    </AboutUsContext.Provider>
                </DestinationsContext.Provider>
            </SafarisContext.Provider>
        </HomeContext.Provider>
    );
}

// Hooks for using contexts
export function useHomeContext() {
    const context = useContext(HomeContext);
    if (!context) {
        throw new Error("useHomeContext must be used within an AppProviders");
    }
    return context;
}

export function useSafarisContext() {
    const context = useContext(SafarisContext);
    if (!context) {
        throw new Error("useSafarisContext must be used within an AppProviders");
    }
    return context;
}

export function useDestinationsContext() {
    const context = useContext(DestinationsContext);
    if (!context) {
        throw new Error("useDestinationsContext must be used within an AppProviders");
    }
    return context;
}

export function useAboutUsContext() {
    const context = useContext(AboutUsContext);
    if (!context) {
        throw new Error("useAboutUsContext must be used within an AppProviders");
    }
    return context;
}
