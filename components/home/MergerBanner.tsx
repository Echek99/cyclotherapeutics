"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function MergerBanner() {
    return (
        <section className="bg-white border-b border-gray-100 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[200px] md:h-[140px] w-full"
                    >
                        <Image
                            src="/images/CYTH_MergerBanner_03.19.25_CYTH_Version.png"
                            alt="Rafael Holdings and Cyclo Therapeutics Merger"
                            fill
                            className="object-contain object-center md:object-left"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-2 text-cyclo-navy/60 font-bold uppercase tracking-widest text-xs mb-3">
                            <span className="w-2 h-2 rounded-full bg-cyclo-teal animate-pulse" />
                            Corporate Announcement
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-cyclo-navy mb-4">
                            Rafael Holdings Completes Merger with Cyclo Therapeutics
                        </h2>
                        <p className="text-cyclo-navy/70 mb-6">
                            A major step forward in our strategy to develop clinical stage assets in areas of high unmet medical need.
                        </p>
                        <Link
                            href="/rafael-holdings"
                            className="inline-flex items-center gap-2 text-cyclo-blue font-bold hover:gap-4 transition-all group"
                        >
                            Read Full Announcement <ArrowRight className="w-5 h-5 group-hover:text-cyclo-teal transition-colors" />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
