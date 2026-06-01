"use client";
import Image from "next/image";
import Gelombang from "../Gelombang/GelombangAtas";
import Globe from "../Globe/Globe";
import { useWebsite } from "@/contexts/WebsiteContext";
import { useEffect, useState } from "react";

export default function CardErrorPage() {
    const [url, setUrl] = useState("");
    const [returnUrl, setReturnUrl] = useState("/");
    const { currentWebsite } = useWebsite();

    useEffect(() => {
        if (typeof window !== "undefined") {
            setUrl(window.location.pathname);
        }
    }, []);
    useEffect(() => {
        if (url) {
            const yearInPath = url.split("/")[1];
            if (yearInPath && /^\d{4}$/.test(yearInPath)) {
                setReturnUrl(`/${yearInPath}`);
            }
        }
    }, [url]);
    return (
        <>
            <div
                className="relative overflow-hidden h-[100vh] bg-[#762500] bg-center w-full"
                style={{
                    backgroundColor:
                        currentWebsite?.attributes.palet_warna.data.attributes
                            .background_color,
                    color: currentWebsite?.attributes.palet_warna.data
                        .attributes.text_color,
                }}
            >
                <div className="absolute left-0 top-0 w-1/3 overflow-x-hidden">
                    <Gelombang />
                </div>

                <div className="absolute -right-48 -top-64 w-1/3 overflow-x-hidden">
                    <Globe />
                </div>
                <div
                    className="h-[80vh] bg-opacity-80"
                    style={{
                        backgroundColor:
                            currentWebsite?.attributes.palet_warna.data
                                .attributes.background_color,
                    }}
                >
                    <div className=" flex flex-col h-[80vh] text-center justify-center items-center mx-2">
                        <h1 className="font-bold text-4xl md:text-5xl px-5 uppercase">
                            Halaman{" "}
                            <span
                                style={{
                                    color: currentWebsite?.attributes
                                        .palet_warna.data.attributes
                                        .highlight_color,
                                }}
                            >
                                tidak ditemukan
                            </span>
                        </h1>
                        <p className="mt-2 sm:px-2 md:px-3">
                            Mohon maaf, kami tidak dapat menemukan halaman yang
                            anda cari. Silakan kembali ke beranda.
                        </p>
                        <a
                            href={returnUrl}
                            className="text-2xl text-base duration-300 rounded-full hover:bg-secondaryLight bg-secondaryDark border-hijau-200 border-2 px-5 py-2 mt-5 "
                            style={{
                                backgroundColor:
                                    currentWebsite?.attributes.palet_warna.data
                                        .attributes.button_color,
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor =
                                    currentWebsite?.attributes.palet_warna.data
                                        .attributes.button_hover_color || "";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor =
                                    currentWebsite?.attributes.palet_warna.data
                                        .attributes.button_color || "";
                            }}
                        >
                            Beranda <span className="ml-2">&#x27F6;</span>
                        </a>
                    </div>
                </div>
            </div>
            <Image
                src={"/img/Kotak.png"}
                alt="Kotak"
                width={0}
                height={0}
                sizes="100vn"
                className="w-full h-32 absolute md:bottom-0 bottom-0 left-0 lg:h-40 xl:h-48"
            />
        </>
    );
}
