import { Brain, TrendingUp, FlaskConical, CheckCircle2, Users, Activity, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Alzheimer's Disease | Clinical Pipeline",
    description: "Our Phase 2b clinical program for early Alzheimer's Disease.",
};

export default function AlzheimersPage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* Header / Hero */}
            <section className="relative py-20 px-6 border-b border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-2 block">Neurodegenerative Program</span>
                    <h1 className="text-4xl md:text-6xl font-bold text-cyclo-navy mb-6">Alzheimer's Disease</h1>
                    <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
                        Phase 2b study targeting the reduction of amyloid beta and tau.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <StatCard value="Most Common" label="Form of Dementia" />
                        <StatCard value="5 Million+" label="People affected in the U.S." />
                        <StatCard value="6th Leading" label="Cause of death in the U.S." />
                        <StatCard value="8 Million" label="Projected cases by 2050" />
                    </div>
                    <p className="text-xs text-slate-400 font-mono -mt-12 mb-20 text-center lg:text-left">
                        Sources: alz.org/alzheimers-dementia/facts-figures | brightfocus.org/alzheimers
                    </p>

                    <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                        {/* Visual */}
                        <div className="order-2 lg:order-1 relative">
                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
                            <div className="relative z-10 animate-float bg-white/50 backdrop-blur-sm rounded-full p-8 border border-white/50 shadow-2xl">
                                <Image
                                    src="/images/Alz-Float2.png"
                                    alt="Alzheimer's Disease Mechanism - Trappsol Cyclo"
                                    width={500}
                                    height={500}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="order-1 lg:order-2">
                            <h3 className="text-2xl font-bold text-cyclo-navy mb-6">Targeting the Connection: Cholesterol & Alzheimer's</h3>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Many known risk factors for Alzheimer’s are associated with cholesterol metabolism.
                                <strong className="text-cyclo-navy"> Cholesterol imbalance is well known </strong>
                                in Alzheimer’s patients, and research suggests these imbalances contribute to amyloid beta (Aβ) and tau accumulation.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Furthermore, neurons experience increased oxidative stress due to high metabolic demands—stress linked to abnormal cholesterol accumulation.
                            </p>

                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mb-8">
                                <h4 className="font-bold text-cyclo-teal mb-3 uppercase text-xs tracking-widest">Shared Pathology: AD & NPC</h4>
                                <ul className="space-y-2">
                                    <li className="flex items-center gap-2 text-cyclo-navy font-medium"><Brain className="w-4 h-4 text-slate-400" /> Cognitive Decline</li>
                                    <li className="flex items-center gap-2 text-cyclo-navy font-medium"><TrendingUp className="w-4 h-4 text-slate-400" /> Elevated levels of Tau</li>
                                    <li className="flex items-center gap-2 text-cyclo-navy font-medium"><FlaskConical className="w-4 h-4 text-slate-400" /> Amyloid Plaques</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Compassionate Use Card */}
                    <div className="bg-gradient-to-r from-cyclo-navy to-slate-900 rounded-2xl shadow-2xl overflow-hidden text-white relative">
                        <div className="absolute top-0 right-0 p-32 bg-cyclo-teal/10 blur-[100px] rounded-full" />

                        <div className="grid lg:grid-cols-3 gap-8 p-8 md:p-12 relative z-10">
                            <div className="col-span-1 border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-8">
                                <h3 className="text-2xl font-bold mb-4 text-cyclo-teal">Compassionate Use Program</h3>
                                <p className="text-white/70 leading-relaxed mb-4">
                                    Encouraging results observed in a geriatric Alzheimer's patient under FDA authorized compassionate use.
                                </p>
                                <div className="inline-block bg-white/10 px-4 py-2 rounded text-sm font-mono">
                                    18 Months of Monthly IV Infusion
                                </div>
                            </div>

                            <div className="col-span-2">
                                <h4 className="text-lg font-bold mb-6 text-white border-b border-white/10 pb-2 inline-block">Key Outcomes</h4>
                                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-5 h-5 text-green-400" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold">No Disease Progression</h5>
                                            <p className="text-xs text-white/60">During 18-month treatment period</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0">
                                            <Brain className="w-5 h-5 text-yellow-400" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold">Cognitive Stability</h5>
                                            <p className="text-xs text-white/60">MMSE Score maintained (24-26)*</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                                            <Users className="w-5 h-5 text-blue-400" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold">Quality of Life</h5>
                                            <p className="text-xs text-white/60">Family reported less volatility</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                                            <Activity className="w-5 h-5 text-purple-400" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold">Improved Function</h5>
                                            <p className="text-xs text-white/60">Greater word finding ability</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-[10px] text-white/40 mt-8 italic">
                                    *Treating physician reported the 18-month score as a range between 24-26.
                                    1: Rate of MMSE decline in AD patients: Eldholm, RS et al, J. Alz. Disease, 61: 1221, 2018. Suh, GH et al., Intl. J. Geriatric Psychiatry, 19(9): 817, 2004.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function StatCard({ value, label }: { value: string, label: string }) {
    return (
        <div className="bg-slate-50 p-6 rounded-lg border border-slate-100 text-center hover:shadow-md transition-shadow">
            <div className="text-2xl md:text-3xl font-bold text-cyclo-navy mb-1">{value}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-cyclo-teal">{label}</div>
        </div>
    );
}
