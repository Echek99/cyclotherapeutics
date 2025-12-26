

import { Heart, Users, Calendar, Mail, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Patients & Families | Resources & Advocacy",
    description: "Support resources, advocacy connections, and information for patients and families living with Niemann-Pick Disease Type C.",
};

export default function PatientsPage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Patients & <br />
                    <span className="text-cyclo-teal">Families</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-3xl leading-relaxed mb-8">
                    We are committed to supporting the NPC and Alzheimer's communities through every step of the journey.
                </p>
            </section>

            {/* Resources Grid */}
            <section className="bg-slate-50 py-24 border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
                    {/* Advocacy */}
                    <div className="bg-white border border-slate-200 rounded-sm overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 overflow-hidden">
                            <Image
                                src="/images/CYTH_GranandChild_Cover.png"
                                alt="Patient Advocacy"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/80 to-transparent opacity-90" />
                            <div className="absolute bottom-6 left-6 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                                    <Heart className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-white">Patient Advocacy</h2>
                            </div>
                        </div>

                        <div className="p-8">
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                We work closely with patient advocacy groups to ensure the voices of patients and families are heard.
                                Our partnerships help us design better trials and provide meaningful support.
                            </p>
                            <ul className="space-y-4">
                                <li className="bg-slate-50 border border-slate-100 p-4 rounded-sm flex justify-between items-center hover:bg-slate-100 transition-colors cursor-pointer group/item">
                                    <span className="font-bold text-cyclo-navy group-hover/item:text-cyclo-teal transition-colors">National Niemann-Pick Disease Foundation</span>
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/item:text-cyclo-teal" />
                                </li>
                                <li className="bg-slate-50 border border-slate-100 p-4 rounded-sm flex justify-between items-center hover:bg-slate-100 transition-colors cursor-pointer group/item">
                                    <span className="font-bold text-cyclo-navy group-hover/item:text-cyclo-teal transition-colors">Alzheimer's Association</span>
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover/item:text-cyclo-teal" />
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Expanded Access */}
                    <div className="bg-white border border-slate-200 rounded-sm overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 overflow-hidden">
                            <Image
                                src="/images/CYTH_kid_Bear_Cover.png"
                                alt="Compassionate Use Program"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/80 to-transparent opacity-90" />
                            <div className="absolute bottom-6 left-6 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
                                    <Users className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-white">Expanded Access</h2>
                            </div>
                        </div>

                        <div className="p-8">
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Cyclo Therapeutics understands the urgent need for treatment options. We have an Expanded Access Program
                                (Compassionate Use) for eligible patients who cannot participate in our clinical trials.
                            </p>
                            <div className="bg-cyclo-teal/5 border border-cyclo-teal/20 p-6 rounded-sm">
                                <h3 className="text-lg font-bold text-cyclo-teal mb-2">Contact Us</h3>
                                <p className="text-sm text-slate-500 mb-4">
                                    For more information about clinical trials or expanded access, please contact our medical team.
                                </p>
                                <a href="mailto:info@cyclotherapeutics.com" className="flex items-center gap-2 text-cyclo-navy font-bold hover:text-cyclo-teal transition-colors">
                                    <Mail className="w-4 h-4" /> info@cyclotherapeutics.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}


