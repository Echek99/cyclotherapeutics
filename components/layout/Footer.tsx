"use client";

import Link from "next/link";
import CorporateSeal from "./CorporateSeal";
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (

        <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand & Address */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <span className="text-2xl font-bold tracking-tighter text-cyclo-navy">
                                CYCLO <span className="text-cyclo-teal">THERAPEUTICS</span>
                            </span>
                        </Link>

                        {/* Corporate Seal - Light Theme Adaptation */}
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 py-8 border-t border-slate-200 opacity-90 transition-opacity">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold shrink-0">
                                A Wholly Owned Subsidiary of
                            </span>
                            <div className="flex items-center gap-6">
                                <Link href="https://rafaelholdings.com" target="_blank" className="flex items-center gap-3 group">
                                    <div className="flex flex-col">
                                        <span className="text-xl font-bold text-cyclo-navy group-hover:text-cyclo-teal transition-colors">
                                            Rafael <span className="font-light">Holdings</span>
                                        </span>
                                    </div>
                                </Link>
                                <div className="h-8 w-px bg-slate-300" />
                                <div className="flex flex-col">
                                    <span className="text-[9px] uppercase tracking-widest text-slate-400">NYSE</span>
                                    <span className="text-sm font-bold font-mono text-cyclo-navy">RFL</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            Dedicated to developing life-changing therapeutics for rare diseases and beyond.
                        </p>
                        <div className="space-y-4 pt-4">
                            <div className="flex items-start gap-3 text-sm text-slate-500">
                                <MapPin className="w-5 h-5 text-cyclo-teal shrink-0" />
                                <span>
                                    P.O. Box 1180<br />
                                    Alachua, FL 32616-1180
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-500">
                                <Phone className="w-5 h-5 text-cyclo-teal shrink-0" />
                                <span>386-418-8060</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-cyclo-navy">Explore</h4>
                        <ul className="space-y-4 text-sm text-slate-600">
                            <li>
                                <Link href="/trappsol" className="hover:text-cyclo-teal transition-colors">Trappsol® Cyclo™</Link>
                            </li>
                            <li>
                                <Link href="/science" className="hover:text-cyclo-teal transition-colors">Our Science</Link>
                            </li>
                            <li>
                                <Link href="/pipeline" className="hover:text-cyclo-teal transition-colors font-bold text-cyclo-navy">Clinical Pipeline</Link>
                                <ul className="pl-4 mt-2 space-y-2 border-l border-slate-200">
                                    <li>
                                        <Link href="/pipeline/npc" className="hover:text-cyclo-teal transition-colors block">Niemann-Pick Type C</Link>
                                    </li>
                                    <li>
                                        <Link href="/pipeline/alzheimers" className="hover:text-cyclo-teal transition-colors block">Alzheimer's Disease</Link>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <Link href="/patients" className="hover:text-cyclo-teal transition-colors">Patients & Families</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company & Investors */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-cyclo-navy">Company</h4>
                        <ul className="space-y-4 text-sm text-slate-600">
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
                        <h4 className="text-lg font-bold mb-6 text-cyclo-navy">Connect</h4>
                        <div className="flex gap-4 mb-8">
                            <a href="https://www.linkedin.com/company/cyclotherapeutics/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-cyclo-teal hover:text-cyclo-navy hover:border-cyclo-teal transition-all shadow-sm">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="https://twitter.com/Cyclodexpert" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-cyclo-teal hover:text-cyclo-navy hover:border-cyclo-teal transition-all shadow-sm">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="https://www.facebook.com/CycloTherapeutics" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-cyclo-teal hover:text-cyclo-navy hover:border-cyclo-teal transition-all shadow-sm">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                            <p className="text-xs text-slate-400 mb-2 font-bold uppercase tracking-wider">Investor Relations</p>
                            <a href="mailto:cyth@jtcir.com" className="flex items-center gap-2 text-sm text-cyclo-teal hover:text-cyclo-navy transition-colors font-bold">
                                <Mail className="w-4 h-4" /> cyth@jtcir.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-slate-400">
                        &copy; {currentYear} Cyclo Therapeutics, Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-slate-400">
                        <Link href="https://cyclotherapeutics.com/privacy-policy-2/" target="_blank" className="hover:text-cyclo-teal transition-colors">Privacy Policy</Link>
                        <Link href="https://cyclotherapeutics.com/disclaimer/" target="_blank" className="hover:text-cyclo-teal transition-colors">Disclaimer</Link>
                    </div>
                </div>
            </div>
        </footer>
    );

}
