"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

const navLinks = [
    { name: "Trappsol", href: "/trappsol" },
    { name: "Science", href: "/science" },
    { name: "Pipeline", href: "/pipeline" },
    { name: "Company", href: "/company" },
    { name: "Patients", href: "/patients" },
    { name: "Investors", href: "/investors" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
                isScrolled
                    ? "py-2 bg-white/80 backdrop-blur-xl shadow-lg border-white/20"
                    : "py-6 bg-transparent"
            )}
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <div className={clsx("relative transition-all duration-500", isScrolled ? "w-40" : "w-56")}>
                        <Image
                            src="/logo.svg"
                            alt="Cyclo Therapeutics Logo"
                            width={220}
                            height={60}
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={clsx(
                                "text-sm font-semibold tracking-wide uppercase transition-colors relative group",
                                isScrolled ? "text-cyclo-navy/80 hover:text-cyclo-blue" : "text-white/90 hover:text-cyclo-teal"
                            )}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyclo-teal transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className={clsx(
                            "px-6 py-2.5 text-sm tracking-wide uppercase font-bold transition-all rounded-full border",
                            isScrolled
                                ? "border-cyclo-blue text-cyclo-blue hover:bg-cyclo-blue hover:text-white"
                                : "border-cyclo-teal text-cyclo-navy bg-cyclo-teal hover:bg-white hover:text-cyclo-navy hover:border-white"
                        )}
                    >
                        Contact
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={clsx(
                        "md:hidden transition-colors",
                        isScrolled ? "text-cyclo-navy" : "text-white"
                    )}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-100 p-6 md:hidden flex flex-col space-y-4 shadow-xl"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-cyclo-navy hover:text-cyclo-teal border-b border-gray-100 pb-2 last:border-0"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="text-lg font-bold text-cyclo-teal pt-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Contact Us
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}


