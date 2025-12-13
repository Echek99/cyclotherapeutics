"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Printer, User } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-cyclo-teal font-mono text-sm tracking-widest uppercase mb-4">Get in Touch</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8">Contact Us</h1>
                    <p className="text-xl text-cyclo-white/70 max-w-2xl mx-auto">
                        Cyclo Therapeutics, LLC is dedicated to developing life-changing therapies.
                        Reach out to our team for more information.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Corporate HQ Info */}
                    <div className="space-y-8">
                        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <MapPin className="text-cyclo-teal" /> Corporate Headquarters
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-sm font-bold text-cyclo-teal uppercase tracking-wider mb-2">Physical Address</h4>
                                    <p className="text-lg text-cyclo-white/80">
                                        6714 NW 16th Street, Suite B<br />
                                        Gainesville, FL 32653
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-cyclo-teal uppercase tracking-wider mb-2">Mailing / Ordering</h4>
                                    <p className="text-lg text-cyclo-white/80">
                                        P.O. Box 1180<br />
                                        Alachua, FL 32616-1180
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">General Inquiries</h3>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-4">
                                    <Phone className="text-cyclo-teal w-5 h-5" />
                                    <span className="text-lg">386-418-8060</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <Printer className="text-cyclo-teal w-5 h-5" />
                                    <span className="text-lg">321-244-8351 (Fax)</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <Mail className="text-cyclo-teal w-5 h-5" />
                                    <a href="mailto:info@cyclotherapeutics.com" className="text-lg hover:text-cyclo-teal transition-colors">info@cyclotherapeutics.com</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Form & IR */}
                    <div className="space-y-8">
                        {/* Investor Relations Card */}
                        <div className="bg-gradient-to-br from-cyclo-blue to-cyclo-navy p-8 rounded-2xl border border-white/20 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-cyclo-teal/10 rounded-bl-full -mr-8 -mt-8" />

                            <h3 className="text-2xl font-bold mb-6 relative z-10">Investor Relations</h3>
                            <div className="space-y-4 relative z-10">
                                <p className="font-bold text-xl">Jenene Thomas</p>
                                <p className="text-cyclo-white/60">JTC Team</p>

                                <div className="pt-4 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <Phone className="text-cyclo-teal w-4 h-4" />
                                        <span>908-824-0775</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Mail className="text-cyclo-teal w-4 h-4" />
                                        <a href="mailto:cyth@jtcir.com" className="hover:text-white transition-colors">cyth@jtcir.com</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Simple placeholder form */}
                        <form className="bg-white text-cyclo-navy p-8 rounded-2xl space-y-4">
                            <h3 className="text-2xl font-bold mb-4">Send a Message</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full bg-gray-100 border-0 rounded p-3 focus:ring-2 focus:ring-cyclo-teal" />
                                <input type="email" placeholder="Email" className="w-full bg-gray-100 border-0 rounded p-3 focus:ring-2 focus:ring-cyclo-teal" />
                            </div>
                            <input type="text" placeholder="Subject" className="w-full bg-gray-100 border-0 rounded p-3 focus:ring-2 focus:ring-cyclo-teal" />
                            <textarea rows={4} placeholder="Message" className="w-full bg-gray-100 border-0 rounded p-3 focus:ring-2 focus:ring-cyclo-teal" />
                            <button type="button" className="w-full bg-cyclo-teal text-white font-bold py-3 rounded hover:bg-cyclo-blue transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
