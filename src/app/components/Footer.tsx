import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
    return (
        <div className="mt-16 flex flex-col items-center gap-8 md:flex-row md:justify-between md:gap-0 md:items-start bg-gray-800 p-8 rounded-lg">
            <div className="flex flex-col gap-4 items-center md:items-start">
                <Link href="/" className="flex items-center ">
                    <Image
                        src="/logo.png"
                        alt="TrendLama"
                        width={36}
                        height={36}
                        className="w-6 h-6 md:w-9 md:h-9"
                    />
                    <p className="hidden md:block text-md font-medium tracking-wider text-white">TRENDLAMA.</p>
                </Link>
                <p className="text-sm text-gray-400">@ 2025 Trendlama.</p>
                <p className="text-sm text-gray-400">All rights reserved</p>
            </div>

            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Links</p>
                <Link href="/about" className="hover:underline">Homepage</Link>
                <Link href="/contact" className="hover:underline">Contact</Link>
                <Link href="/terms" className="hover:underline">Terms of Service</Link>
                <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            </div>

            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Products</p>
                <Link href="/about" className="hover:underline">All Products</Link>
                <Link href="/contact" className="hover:underline">New Arrivals</Link>
                <Link href="/privacy" className="hover:underline">Best Sellers</Link>
                <Link href="/terms" className="hover:underline">Sale</Link>
            </div>

            <div className="flex flex-col gap-4 text-sm text-gray-400 items-center md:items-start">
                <p className="text-sm text-amber-50">Company</p>
                <Link href="/about" className="hover:underline">About</Link>
                <Link href="/contact" className="hover:underline">Contact</Link>
                <Link href="/privacy" className="hover:underline">Blog</Link>
                <Link href="/terms" className="hover:underline">Affiliate Program</Link>
            </div>
        </div>
    );
};

export default Footer;
