"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import clsx from "clsx";

import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Trappsol", href: "/trappsol" },
    { name: "Science", href: "/science" },
    {
        name: "Pipeline",
        href: "/pipeline",
        children: [
            { name: "Overview", href: "/pipeline" },
            { name: "Niemann-Pick Type C", href: "/pipeline/npc" },
            { name: "Alzheimer's Disease", href: "/pipeline/alzheimers" },
        ]
    },
    { name: "Company", href: "/company" },
    { name: "Patients", href: "/patients" },
    { name: "Investors", href: "/investors" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
    const pathname = usePathname();

    const isHome = pathname === "/";
    const isDarkHero = isHome && !isScrolled;

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    // Stagger animation for mobile menu items
    const menuVariants = {
        hidden: { opacity: 0, height: 0 },
        show: {
            opacity: 1,
            height: "100vh",
            transition: {
                staggerChildren: 0.1,
                when: "beforeChildren"
            }
        },
        exit: {
            opacity: 0,
            height: 0,
            transition: {
                when: "afterChildren",
                staggerChildren: 0.05,
                staggerDirection: -1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    };

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                isScrolled
                    ? "py-3 bg-white/80 backdrop-blur-xl shadow-sm border-b border-white/20"
                    : "py-6 bg-transparent border-b border-transparent"
            )}
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 relative z-50 group">
                    <div className={clsx("relative transition-all duration-500 ease-out origin-left", isScrolled ? "scale-90" : "scale-100")}>
                        <Image
                            src="/logo.svg"
                            alt="Cyclo Therapeutics Logo"
                            width={220}
                            height={60}
                            className={clsx(
                                "w-auto h-10 md:h-12 object-contain drop-shadow-sm transition-all duration-500",
                                isDarkHero ? "brightness-0 invert opacity-90" : ""
                            )}
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group h-full"
                            onMouseEnter={() => setHoveredLink(link.name)}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            <Link
                                href={link.href}
                                className={clsx(
                                    "flex items-center gap-1 text-sm font-bold tracking-wide uppercase transition-all relative py-2",
                                    isDarkHero ? "text-white/90 hover:text-white" : "text-cyclo-navy/80 hover:text-cyclo-teal"
                                )}
                            >
                                {link.name}
                                {link.children && <ChevronDown className={clsx("w-3 h-3 transition-transform duration-300 group-hover:rotate-180", isDarkHero ? "text-white/70" : "text-cyclo-teal/70")} />}
                                <span className={clsx("absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300 ease-out", isDarkHero ? "bg-white" : "bg-cyclo-teal", hoveredLink === link.name ? "w-full" : "w-0")} />
                            </Link>

                            {/* Dropdown Menu */}
                            {link.children && (
                                <AnimatePresence>
                                    {hoveredLink === link.name && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-white/50 ring-1 ring-slate-900/5 p-2 overflow-hidden transform-gpu"
                                        >
                                            <div className="flex flex-col gap-1">
                                                {link.children.map((child) => (
                                                    <Link
                                                        key={child.name}
                                                        href={child.href}
                                                        className="px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 hover:text-cyclo-teal font-bold rounded-lg transition-all text-left flex items-center justify-between group/item"
                                                    >
                                                        {child.name}
                                                        <span className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-cyclo-teal">→</span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            )}
                        </div>
                    ))}
                    <Link
                        href="/investors"
                        className={clsx(
                            "relative overflow-hidden px-6 py-2.5 text-sm tracking-wide uppercase font-bold transition-all rounded-full shadow-lg group",
                            isDarkHero
                                ? "bg-white text-cyclo-navy hover:bg-white/90 hover:shadow-white/20"
                                : "bg-cyclo-teal text-white hover:bg-cyclo-navy hover:shadow-cyclo-teal/20"
                        )}
                    >
                        <span className="relative z-10">Invest</span>
                        <div className={clsx("absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent to-transparent", isDarkHero ? "via-cyclo-navy/10" : "via-white/20")} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={clsx("md:hidden transition-colors relative z-50 p-2", isDarkHero ? "text-white hover:text-white/80" : "text-cyclo-navy hover:text-cyclo-teal")}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} className={isMobileMenuOpen ? "text-cyclo-navy" : ""} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="fixed inset-0 bg-white z-40 md:hidden flex flex-col pt-24 px-6 overflow-hidden"
                    >
                        <div className="flex flex-col space-y-2 h-full overflow-y-auto pb-20">
                            {navLinks.map((link) => (
                                <motion.div key={link.name} variants={itemVariants} className="border-b border-slate-50 last:border-0">
                                    <div className="flex items-center justify-between">
                                        <Link
                                            href={link.href}
                                            className="text-2xl font-bold text-cyclo-navy hover:text-cyclo-teal py-4 block flex-1 tracking-tight"
                                            onClick={() => !link.children && setIsMobileMenuOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                        {link.children && (
                                            <button
                                                onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                                                className="p-4 text-cyclo-navy"
                                            >
                                                <ChevronDown className={clsx("w-6 h-6 transition-transform", mobileExpanded === link.name ? "rotate-180" : "")} />
                                            </button>
                                        )}
                                    </div>

                                    <AnimatePresence>
                                        {link.children && mobileExpanded === link.name && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden bg-slate-50 rounded-xl mb-4"
                                            >
                                                <div className="py-2">
                                                    {link.children.map((child) => (
                                                        <Link
                                                            key={child.name}
                                                            href={child.href}
                                                            className="block px-6 py-4 text-base font-bold text-slate-500 hover:text-cyclo-teal border-b border-slate-100 last:border-0"
                                                            onClick={() => setIsMobileMenuOpen(false)}
                                                        >
                                                            {child.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                            <motion.div variants={itemVariants} className="pt-8 mt-auto">
                                <Link
                                    href="/investors"
                                    className="block text-center w-full py-5 bg-cyclo-teal text-white font-bold rounded-xl shadow-xl text-xl hover:bg-cyclo-navy transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Invest in Cyclo
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}


