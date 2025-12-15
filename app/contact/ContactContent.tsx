"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Printer, User } from "lucide-react";

export default function ContactContent() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Get in <span className="text-cyclo-teal">Touch</span>
                    </h1>
                    <p className="text-xl text-cyclo-white/70 max-w-2xl mx-auto leading-relaxed">
                        We are dedicated to supporting patients, families, healthcare professionals, and investors.
                    </p>
                </motion.div>
            </section>

            <div className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-2 gap-16">

                {/* Contact Info */}
                <div className="space-y-12">
                    {/* HQ */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <MapPin className="text-cyclo-teal" /> Corporate Headquarters
                        </h3>
                        <address className="not-italic text-cyclo-white/80 space-y-2 text-lg">
                            <p>Cyclo Therapeutics, Inc.</p>
                            <p>PO Box 1180</p>
                            <p>Alachua, FL 32616-1180</p>
                        </address>
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center gap-4 text-cyclo-white/80">
                                <Phone className="text-cyclo-teal w-5 h-5" />
                                <span>386-418-8060</span>
                            </div>
                            <div className="flex items-center gap-4 text-cyclo-white/80">
                                <Printer className="text-cyclo-teal w-5 h-5" />
                                <span>386-418-2936 (Fax)</span>
                            </div>
                        </div>
                    </div>

                    {/* Department Contacts */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-cyclo-navy border border-white/10 rounded-xl p-6 hover:border-cyclo-teal/50 transition-colors">
                            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-cyclo-teal" /> Investor Relations
                            </h4>
                            <a href="mailto:cyth@jtcir.com" className="text-cyclo-teal hover:underline flex items-center gap-2">
                                <Mail className="w-4 h-4" /> cyth@jtcir.com
                            </a>
                        </div>
                        <div className="bg-cyclo-navy border border-white/10 rounded-xl p-6 hover:border-cyclo-teal/50 transition-colors">
                            <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                                <User className="w-5 h-5 text-cyclo-teal" /> Medical Info
                            </h4>
                            <a href="mailto:medicalinformation@cyclotherapeutics.com" className="text-cyclo-teal hover:underline flex items-center gap-2 text-sm">
                                <Mail className="w-4 h-4" /> Medical Info Team
                            </a>
                        </div>
                    </div>
                </div>

                {/* Contact Form Placeholder */}
                <div className="bg-white text-cyclo-navy rounded-2xl p-8 lg:p-12 shadow-2xl">
                    <h3 className="text-3xl font-bold mb-8">Send us a Message</h3>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wide">First Name</label>
                                <input type="text" className="w-full bg-gray-100 border border-gray-200 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-cyclo-teal" placeholder="Jane" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold uppercase tracking-wide">Last Name</label>
                                <input type="text" className="w-full bg-gray-100 border border-gray-200 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-cyclo-teal" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-wide">Email Address</label>
                            <input type="email" className="w-full bg-gray-100 border border-gray-200 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-cyclo-teal" placeholder="jane@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold uppercase tracking-wide">Message</label>
                            <textarea className="w-full bg-gray-100 border border-gray-200 rounded-lg p-4 h-32 focus:outline-none focus:ring-2 focus:ring-cyclo-teal" placeholder="How can we help you?" />
                        </div>
                        <button type="button" className="w-full bg-cyclo-teal text-cyclo-navy font-bold text-lg py-4 rounded-lg hover:bg-cyclo-blue hover:text-white transition-colors">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
