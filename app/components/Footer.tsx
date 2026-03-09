"use client";

import Link from "next/link";
import Image from "next/image";
import { mohave, dosis } from "../fonts";
import React, { useState } from "react";
import { useHomeContext, useSafarisContext, useDestinationsContext, useAboutUsContext } from "../providers";


export const Footer = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const { setIsHomeActive } = useHomeContext();
    const { setIsSafarisActive } = useSafarisContext();
    const { setIsDestinationsActive } = useDestinationsContext();
    const { setIsAboutUsActive } = useAboutUsContext();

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

    const handleSubscribe = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        try {
            const response = await fetch("/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) {
                throw new Error("Failed to subscribe. Please try again.");
            }

            // ✅ Reset state to trigger a re-render
            setEmail("");
            setSuccess(true);
            setError("");
        } catch (err) {
            if (err instanceof Error) {
                console.log(err);
                setSuccess(false);
                setError("This email is already subscribed.");
            } else {
                setSuccess(false);
                setError("An unknown error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    const date = new Date();
    const currentYear = date.getFullYear();

    return (
        <div className="">
            {/* Footer  */}
            <div className="bg-cover bg-center w-full h-full flex flex-col justify-center px-2 md:px-10 py-4 items-center mx-auto bg-[#603813] space-y-4">

                {/* Google Map  */}
                <h1 className={`${mohave.className} font-normal md:text-[22px] text-[20px] lg:text-[24px] text-white`}>Find Us</h1>
                <div className="w-full h-[450px] lg:mr-40px lg:ml-40px xl:mr-60px xl:ml-60px rounded-lg overflow-hidden">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8169034.347173656!2d27.61888117500001!3d-1.3032089999999872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xaf2d07f4ff29e597%3A0xc69dd77fb5e8001b!2sCedro%20Adventures!5e0!3m2!1sen!2ske!4v1749144234094!5m2!1sen!2ske"
                        width="100%"
                        height="100%"
                        style={{ border: 0, borderRadius: "8px" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-2 md:gap-x-4 lg:gap-x-6 lg:justify-items-center gap-y-4 place-items-start">

                    {/* Group 1  */}
                    <div className="flex flex-col justify-center items-start space-y-2 lg:space-y-3">
                        <p className={`${mohave.className} font-normal underline underline-offset-8 lg:text-[22px] text-[20px] text-white`}>Main Menu</p>
                        <Link onClick={homeLinkHandler} href="/" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Home</Link>
                        <Link onClick={destinationsLinkHandler} href="/#destinations" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Destinations</Link>
                        <Link onClick={safarisLinkHandler} href="/safaris" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Safaris</Link>
                        <Link onClick={aboutLinkHandler} href="/about" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>About Us</Link>
                        <Link onClick={bookLinkHandler} href="/book" className={`${dosis.className} font-normal text-white lg:text-[16px] text-[14px] bg-[#F0A823] rounded-lg lg:p-4 p-2`}>Book Now</Link>
                    </div>

                    {/* Group 2  */}
                    <div className="flex flex-col justify-center items-start space-y-2 lg:space-y-3">
                        <p className={`${mohave.className} font-normal underline underline-offset-8 text-[20px] lg:text-[22px] text-white`}>Additional Information</p>
                        <Link href="/#ourClients" className={`${mohave.className} font-light text-[18px] lg:text-[20px] text-white`}>Our Clients</Link>
                        <Link href="/#whyUs" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Why Us?</Link>
                        <Link href="/about/#ourEdge" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Our Edge</Link>
                        <Link href="/about/#contributingToTheCommunity" className={`${mohave.className} font-light lg:text-[20px] text-[18px] text-white`}>Contributing to the Community</Link>
                        <p className={`${mohave.className} font-normal underline underline-offset-8 text-[20px] lg:text-[22px] text-white`}>Contact Us</p>
                        <div className="flex-1 flex justify-center space-x-2 lg:space-x-4 items-center">
                            <Link href="https://wa.me/+254721174008" target='_blank' rel='noopener noreferrer' className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/whatsappicon.svg" alt="WhatsApp icon" width={24} height={24} /></Link>
                            <Link href="https://facebook.com/cedroadventuresEA" target="_blank" rel="noopener noreferrer" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/facebookicon.svg" alt="Facebook icon" width={24} height={24} /></Link>
                            <Link href="https://www.instagram.com/cedroadventures" target="_blank" rel="noopener noreferrer" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/instagramicon.svg" alt="Instagram icon" width={24} height={24} /></Link>
                            <Link href="https://twitter.com/cedroadventures" target="_blank" rel="noopener noreferrer" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/xicon.svg" alt="X icon" width={24} height={24} /></Link>
                            <Link href="https://www.linkedin.com/company/cedro-adventures" target="_blank" rel="noopener noreferrer" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/linkedinicon.svg" alt="Linkedin icon" width={24} height={24} /></Link>
                        </div>
                    </div>

                    {/* Group 3  */}
                    <div className="flex flex-col justify-center items-start space-y-2">

                        <p className={`${mohave.className} font-bold text-white lg:text-[20px] text-[18px]`}>Bazaar Plaza, Moi Avenue, Nairobi</p>
                        <div className="flex-1 flex justify-center space-x-4 items-center">
                            <Link href="mailto:info@cedroadventures.com" target="_blank" rel="noopener noreferrer" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/emailicon.svg" alt="Email icon" width={24} height={24} /></Link>
                            <Link href="mailto:info@cedroadventures.com" target="_blank" rel="noopener noreferrer" className={`${mohave.className} font-light text-[16px] lg:text-[18px] text-white`}>info@cedroadventures.com</Link>
                        </div>
                        <div className="flex-1 flex justify-center space-x-4 items-center">
                            <Link href="tel:+254721174008" className="sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6"><Image src="/phoneicon.svg" alt="Phone icon" width={24} height={24} /></Link>
                            <Link href="tel:+254721174008" className={`${mohave.className} font-light lg:text-[18px] text-[16px] text-white`}>+254721174008</Link>
                            <Link href="tel:+254712872764" className={`${mohave.className} font-light lg:text-[18px] text-[16px] text-white`}>+254712872764</Link>
                        </div>
                    </div>

                    {/* Group 4 Subscribe to NewsLetter */}
                    <form onSubmit={handleSubscribe}>
                        <div className="flex flex-col justify-center items-start space-y-3">
                            <p className={`font-normal underline underline-offset-8 text-white text-[20px] lg:text-[22px] ${mohave.className}`}>Subscribe To Our Newsletter</p>

                            <input
                                type="email"
                                placeholder="Email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`rounded-lg bg-white text-[#603813] px-4 py-2 w-full text-lg ${mohave.className}`}
                                disabled={loading}
                            />
                            <button
                                type="submit"
                                className={`text-white text-lg bg-[#F0A823] w-full rounded-md p-2 disabled:bg-[#A66D18] ${mohave.className}`}
                                disabled={loading}
                            >
                                {loading ? "Subscribing..." : "Subscribe Now"}
                            </button>

                            {success && <p className={`text-green-500 text-md ${mohave.className}`}>✅ Subscription successful!</p>}
                            {error && <p className={`text-red-500 text-md ${mohave.className}`}>{error}</p>}
                        </div>
                    </form>

                </div>
                <Image src="/cedroadventureslogo.svg" alt="Cedro Adventures Logo" width={200} height={0} className="lg:flex hidden" />
                <Image src="/cedroadventureslogo.svg" alt="Cedro Adventures Logo" width={100} height={0} className="lg:hidden" />

                <p className={`${mohave.className} italic lg:text-[16px] md:text-[14px] sm:text-[12px] text-[10px] text-white text-center`}>&copy;{currentYear} Company. All rights reserved. Designed & developed by <Link href="https://justuskimtai.com/" className="underline text-[#F0A823]" target="_blank">Justus Kimtai</Link></p>

            </div>
        </div>
    );
}