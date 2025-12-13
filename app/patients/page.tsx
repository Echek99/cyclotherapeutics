"use client";

import { Heart, Users, Mail } from "lucide-react";

export default function PatientsPage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Patients & <br />
                    <span className="text-cyclo-teal">Families</span>
                </h1>
                <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed mb-8">
                    We are committed to supporting the NPC and Alzheimer's communities through every step of the journey.
                </p>
            </section>

            {/* Resources Grid */}
            <section className="px-6 max-w-7xl mx-auto pb-24 grid md:grid-cols-2 gap-12">
                {/* Advocacy */}
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-cyclo-teal/10 flex items-center justify-center">
                            <Heart className="w-6 h-6 text-cyclo-teal" />
                        </div>
                        <h2 className="text-3xl font-bold text-white">Patient Advocacy</h2>
                    </div>
                    <p className="text-cyclo-white/80 mb-6 leading-relaxed">
                        We work closely with patient advocacy groups to ensure the voices of patients and families are heard.
                        Our partnerships help us design better trials and provide meaningful support.
                    </p>
                    <ul className="space-y-4">
                        <li className="bg-white/5 border border-white/10 p-4 rounded-lg flex justify-between items-center hover:bg-white/10 transition-colors cursor-pointer">
                            <span className="font-semibold text-white">National Niemann-Pick Disease Foundation</span>
                            <ArrowUpRight className="w-4 h-4 text-cyclo-white/50" />
                        </li>
                        <li className="bg-white/5 border border-white/10 p-4 rounded-lg flex justify-between items-center hover:bg-white/10 transition-colors cursor-pointer">
                            <span className="font-semibold text-white">Alzheimer's Association</span>
                            <ArrowUpRight className="w-4 h-4 text-cyclo-white/50" />
                        </li>
                    </ul>
                </div>

                {/* Expanded Access */}
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-full bg-cyclo-teal/10 flex items-center justify-center">
                            <Users className="w-6 h-6 text-cyclo-teal" />
                        </div>
                        <h2 className="text-3xl font-bold text-white">Expanded Access</h2>
                    </div>
                    <p className="text-cyclo-white/80 mb-6 leading-relaxed">
                        Cyclo Therapeutics understands the urgent need for treatment options. We have an Expanded Access Program
                        (Compassionate Use) for eligible patients who cannot participate in our clinical trials.
                    </p>
                    <div className="bg-cyclo-teal/10 border border-cyclo-teal/30 p-6 rounded-lg">
                        <h3 className="text-lg font-bold text-cyclo-teal mb-2">Contact Us</h3>
                        <p className="text-sm text-cyclo-white/70 mb-4">
                            For more information about clinical trials or expanded access, please contact our medical team.
                        </p>
                        <a href="mailto:info@cyclotherapeutics.com" className="flex items-center gap-2 text-white font-medium hover:text-cyclo-teal transition-colors">
                            <Mail className="w-4 h-4" /> info@cyclotherapeutics.com
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

import { ArrowUpRight } from "lucide-react";
