"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-cyclo-navy border-t border-white/5 text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand & Address */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <span className="text-2xl font-bold tracking-tighter text-white">
                                CYCLO <span className="text-cyclo-teal">THERAPEUTICS</span>
                            </span>
                        </Link>
                        <p className="text-cyclo-white/60 text-sm leading-relaxed">
                            Dedicated to developing life-changing therapeutics for rare diseases and beyond.
                        </p>
                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-3 text-sm text-cyclo-white/70">
                                <MapPin className="w-5 h-5 text-cyclo-teal shrink-0" />
                                <span>
                                    P.O. Box 1180<br />
                                    Alachua, FL 32616-1180
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-cyclo-white/70">
                                <Phone className="w-5 h-5 text-cyclo-teal shrink-0" />
                                <span>386-418-8060</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Explore</h4>
                        <ul className="space-y-4 text-sm text-cyclo-white/70">
                            <li>
                                <Link href="/trappsol" className="hover:text-cyclo-teal transition-colors">Trappsol® Cyclo™</Link>
                            </li>
                            <li>
                                <Link href="/science" className="hover:text-cyclo-teal transition-colors">Our Science</Link>
                            </li>
                            <li>
                                <Link href="/pipeline" className="hover:text-cyclo-teal transition-colors">Clinical Pipeline</Link>
                            </li>
                            <li>
                                <Link href="/patients" className="hover:text-cyclo-teal transition-colors">Patients & Families</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company & Investors */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Company</h4>
                        <ul className="space-y-4 text-sm text-cyclo-white/70">
                            <li>
                                <Link href="/company" className="hover:text-cyclo-teal transition-colors">Leadership</Link>
                            </li>
                            <li>
                                <Link href="/investors" className="hover:text-cyclo-teal transition-colors">Investors</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-cyclo-teal transition-colors">Contact Us</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Connect</h4>
                        <div className="flex gap-4 mb-8">
                            <a href="https://www.linkedin.com/company/cyclotherapeutics/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyclo-teal hover:text-cyclo-navy transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="https://twitter.com/Cyclodexpert" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyclo-teal hover:text-cyclo-navy transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="https://www.facebook.com/CycloTherapeutics" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyclo-teal hover:text-cyclo-navy transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                        <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                            <p className="text-xs text-cyclo-white/50 mb-2 font-bold uppercase tracking-wider">Investor Relations</p>
                            <a href="mailto:cyth@jtcir.com" className="flex items-center gap-2 text-sm text-cyclo-teal hover:text-white transition-colors">
                                <Mail className="w-4 h-4" /> cyth@jtcir.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-cyclo-white/40">
                        &copy; {currentYear} Cyclo Therapeutics, Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-cyclo-white/40">
                        <Link href="https://cyclotherapeutics.com/privacy-policy-2/" target="_blank" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="https://cyclotherapeutics.com/disclaimer/" target="_blank" className="hover:text-white transition-colors">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
