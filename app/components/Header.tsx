"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { mohave, dosis } from "../fonts";
import { useHomeContext, useSafarisContext, useDestinationsContext, useAboutUsContext } from "../providers";

export const Header = () => {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen((prev) => !prev);
    const closeMenu = () => setIsMenuOpen(false);

    const { isHomeActive, setIsHomeActive } = useHomeContext();
    const { isSafarisActive, setIsSafarisActive } = useSafarisContext();
    const { isDestinationsActive, setIsDestinationsActive } = useDestinationsContext();
    const { isAboutUsActive, setIsAboutUsActive } = useAboutUsContext();

    const safarisLinkHandler = () => {
        setIsSafarisActive(true);
        setIsHomeActive(false);
        setIsDestinationsActive(false);
        setIsAboutUsActive(false);
    }

    const destinationsLinkHandler = () => {
        setIsSafarisActive(false);
        setIsHomeActive(false);
        setIsDestinationsActive(true);
        setIsAboutUsActive(false);
    }

    const aboutLinkHandler = () => {
        setIsSafarisActive(false);
        setIsHomeActive(false);
        setIsDestinationsActive(false);
        setIsAboutUsActive(true);
    }

    const homeLinkHandler = () => {
        setIsSafarisActive(false);
        setIsHomeActive(true);
        setIsDestinationsActive(false);
        setIsAboutUsActive(false);
    }

    const bookLinkHandler = () => {
        setIsSafarisActive(false);
        setIsHomeActive(false);
        setIsDestinationsActive(false);
        setIsAboutUsActive(false);
    }

    useEffect(() => {
        if (!isMenuOpen) return;
        setIsHomeActive(true);
        const handleClickOutside = (event: MouseEvent) => {
            if ((event.target as HTMLElement).id === "modal-overlay") {
                closeMenu();
            }
        };

        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, [isMenuOpen, setIsHomeActive]);

    return (
        <div className="flex flex-col justify-center items-center">

            {/* Top banner */}
            <div className="bg-[#603813] space-x-4 top-0 left-0 z-20 right-0 h-[30px] flex fixed justify-center items-center px-1 mx-auto">
                <div className="sm:flex-1 flex justify-center lg:space-x-4 md:space-x-3 space-x-4 items-center">
                    <Link href="mailto:info@cedroadventures.com" target="_blank" rel="noopener noreferrer" className="relative w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/emailicon.svg" alt="Email icon" fill className="object-contain" /></Link>
                    <Link href="mailto:info@cedroadventures.com" target="_blank" rel="noopener noreferrer" className={`${mohave.className} font-light lg:text-[18px] text-[16px] text-white`}>info@cedroadventures.com</Link>
                </div>
                <div className="sm:flex-1 flex justify-center lg:space-x-4 md:space-x-3 sm:space-x-2 space-x-2 items-center">
                    <Link href="tel:+254721174008" className="hidden sm:relative w-3 h-3 sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/phoneicon.svg" alt="Phone icon" fill className="object-contain" /></Link>
                    <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className="relative sm:hidden w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/whatsappicon.svg" alt="WhatsApp icon icon" fill className="object-contain" /></Link>
                    <Link href="tel:+254721174008" className={`${mohave.className} hidden sm:flex font-light text-[16px] text-white`}>+254721174008</Link>
                    <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className={`${mohave.className} flex sm:hidden font-light lg:text-[18px] text-[16px] text-white`}>+254721174008</Link>
                </div>
                <div className="flex-1 sm:flex hidden justify-center space-x-4 items-center">
                    <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className="relative sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/whatsappicon.svg" alt="WhatsApp icon" fill className="object-contain" /></Link>
                    <Link href="https://facebook.com/cedroadventuresEA" target="_blank" rel="noopener noreferrer" className="relative sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/facebookicon.svg" alt="Facebook icon" fill className="object-contain" /></Link>
                    <Link href="https://www.instagram.com/cedroadventures" target="_blank" rel="noopener noreferrer" className="relative sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/instagramicon.svg" alt="Instagram icon" fill className="object-contain" /></Link>
                    <Link href="https://twitter.com/cedroadventures" target="_blank" rel="noopener noreferrer" className="relative sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/xicon.svg" alt="X icon" fill className="object-contain" /></Link>
                    <Link href="https://www.linkedin.com/company/cedro-adventures" target="_blank" rel="noopener noreferrer" className="relative sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/linkedinicon.svg" alt="Linkedin icon" fill className="object-contain" /></Link>
                </div>
            </div>

            {/* Header  */}
            <div className="md:flex hidden fixed z-20 top-[50px] mx-auto lg:h-[120px] md:h-[100px] sm:h-[80px] items-start md:space-x-[100px] lg:space-x-[340px]">

                <div className="relative bg-slate-200 bg-opacity-20 p-1 sm:w-14 sm:h-14 md:w-20 md:h-20 rounded-lg lg:w-24 lg:h-24 xl:w-28 xl:h-28">

                    <Link onClick={homeLinkHandler} href="/" >
                        <Image
                            src="/cedroadventureslogo.svg"
                            alt="Cedro Adventures logo"
                            fill
                            className="object-contain border-white border-2 rounded-md"
                        />
                    </Link>
                </div>

                <div className="lg:space-x-12 md:space-x-10 space-x-6 items-center">
                    <Link onClick={homeLinkHandler} href="/" className={`${dosis.className} font-normal ${isHomeActive ? "border-[#F0A823] border-2" : ""} text-white lg:text-[14px] md:text-[12px] text-[10px] bg-slate-200 bg-opacity-10 backdrop-blur-sm rounded-md lg:p-4 md:p-3`}>Home</Link>
                    <Link onClick={safarisLinkHandler} href="/safaris" className={`${dosis.className} font-normal ${isSafarisActive ? "border-[#F0A823] border-2" : "text-white"} text-white lg:text-[14px] md:text-[12px] text-[10px] bg-slate-200 bg-opacity-10 backdrop-blur-sm rounded-md lg:p-4 md:p-3`}>Safaris</Link>
                    <Link onClick={destinationsLinkHandler} href="/#destinations" className={`${dosis.className} font-normal ${isDestinationsActive ? "border-[#F0A823] border-2" : "text-white"} text-white lg:text-[14px] md:text-[12px] text-[10px] bg-slate-200 bg-opacity-10 backdrop-blur-sm rounded-md lg:p-4 md:p-3`}>Destinations</Link>
                    <Link onClick={aboutLinkHandler} href="/about" className={`${dosis.className} font-normal ${isAboutUsActive ? "border-[#F0A823] border-2" : ""} text-white lg:text-[14px] md:text-[12px] text-[10px] bg-slate-200 bg-opacity-10 backdrop-blur-sm rounded-md lg:p-4 md:p-3`}>About Us</Link>
                    <Link onClick={bookLinkHandler} href="/book" className={`${dosis.className} font-normal text-white lg:text-[14px] md:text-[12px] text-[10px] bg-[#F0A823] rounded-md lg:p-4 md:p-3`}>Book Now</Link>
                </div>
            </div>

            {/* Hamburger Menu Button (Mobile) */}
            <button
                onClick={toggleMenu}
                className="fixed z-50 sm:right-16 right-8 top-10 sm:flex sm:top-16 md:hidden w-12 h-12"
            >
                <Image src="/menuhamburgericon.svg" alt="Menu" fill className="object-contain" />
            </button>

            {/* Cedro Adventures Logo (Mobile) */}
            <div className="fixed z-50 sm:left-16 left-8 top-10 sm:flex sm:top-16 md:hidden bg-slate-200 bg-opacity-20 p-1 w-16 h-16 rounded-lg">
                <Link onClick={homeLinkHandler} href="/"><Image src="/cedroadventureslogo.svg" alt="Cedro Adventures Logo" fill className="object-contain border-white border-2 rounded-md" /></Link>
            </div>

            {/* Mobile Menu Modal */}
            {isMenuOpen && (
                <div
                    id="modal-overlay"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                >
                    <div className={`bg-white rounded-lg shadow-lg w-4/5 max-w-sm p-4 text-center font-semibold ${mohave.className}`}>
                        <ul className="flex flex-col space-y-4">
                            {[
                                { href: "/", label: "Home" },
                                { href: "/safaris", label: "Safaris" },
                                { href: "/#destinations", label: "Destinations" },
                                { href: "/about", label: "About Us" },
                                { href: "/book", label: "Book Now" },
                            ].map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={closeMenu}
                                        className={`block w-full text-lg ${pathname === item.href ? "text-white" : (item.href === "/book" ? "text-[#F0A823]" : "text-[#603813]")} py-2 px-4 rounded-md ${pathname === item.href ? "bg-[#603813]" : "bg-white"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
};
