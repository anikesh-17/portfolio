"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certs = [
    {
        title: "Siemens Teamcenter X Certified Associate",
        issuer: "Siemens",
        date: "2026",
        desc: "PLM (Product Lifecycle Management) / Teamcenter X.",
        color: "from-teal-500 to-cyan-600",
        verifyUrl: "https://www.credly.com/badges/b6f5d7a2-f4e1-429e-aab1-30ab743bab93/public_url",
    },
    {
        title: "Salesforce Certified Platform Developer I",
        issuer: "Salesforce",
        date: "2026",
        desc: "Skills in building custom applications on the Salesforce platform using Apex and Visualforce.",
        color: "from-sky-500 to-blue-600",
        verifyUrl: "https://www.salesforce.com/trailblazer/anikesh17/",
    },
    {
        title: "Microsoft Certified: Azure Fundamentals",
        issuer: "Microsoft",
        date: "2026",
        desc: "Foundational knowledge of cloud concepts, core Azure services, security, privacy, and compliance.",
        color: "from-blue-500 to-sky-500",
        verifyUrl: "https://www.credly.com/badges/9267d413-d7a3-4ef8-ba49-b5abebb633dd/public_url",
    },
    {
        title: "CIS - Data Foundations (CMDB and CSDM)",
        issuer: "ServiceNow",
        date: "2026",
        desc: "Core implementation skills for ServiceNow Configuration Management Database and Common Service Data Model.",
        color: "from-emerald-500 to-green-600",
        verifyUrl: "https://www.credly.com/badges/01df0f49-bd39-4b80-9209-a8b3a996ac63/public_url",
    },
    {
        title: "SAP Certified - Back-End Developer - ABAP Cloud",
        issuer: "SAP",
        date: "2026",
        desc: "Expertise in building cloud-ready business apps and backend logic using ABAP Cloud.",
        color: "from-blue-600 to-indigo-800",
        verifyUrl: "https://www.credly.com/badges/83736e6d-c667-4a3b-a654-156282b79c91/public_url",
    },
    {
        title: "Google Cloud Computing Foundations",
        issuer: "Google Cloud",
        date: "2025",
        desc: "Core principles of cloud computing, infrastructure, analytics, and security on Google Cloud Platform.",
        color: "from-red-500 to-yellow-500",
        verifyUrl: "https://www.credly.com/badges/0a303ee5-67fe-42dd-b1e3-4dd4499b55e6/public_url",
    },
    {
        title: "OCI Generative AI Professional",
        issuer: "Oracle",
        date: "2025",
        desc: "Expertise in LLMs, prompt engineering, and OCI AI services.",
        color: "from-red-500 to-orange-500",
    },
    {
        title: "OCI Data Science Professional",
        issuer: "Oracle",
        date: "2025",
        desc: "End-to-end machine learning lifecycle management on OCI.",
        color: "from-red-600 to-red-800",
    },
    {
        title: "IBM AI Fundamentals",
        issuer: "IBM",
        date: "2025",
        desc: "Core concepts of Artificial Intelligence and its business applications.",
        color: "from-blue-600 to-indigo-600",
    },
    {
        title: "Cisco C++ Essentials",
        issuer: "Cisco Networking Academy",
        date: "2023",
        desc: "Advanced programming concepts and memory management in C++.",
        color: "from-cyan-500 to-blue-500",
    },
];


const CertCard = ({ cert, index }: { cert: any; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            whileHover={{
                scale: 1.05,
                rotateX: 5,
                boxShadow: "0 0 30px rgba(6,182,212,0.3)"
            }}
            transition={{ delay: index * 0.1 }}
            className="relative group w-full p-1 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 backdrop-blur-xl border border-white/10 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

            <div className="p-6 h-full flex flex-col justify-between bg-black/60 rounded-xl relative z-10">
                <div>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${cert.color} flex items-center justify-center mb-4 text-white shadow-lg`}>
                        <Award size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {cert.title}
                    </h3>
                    <p className="text-sm text-cyan-200/80 mb-4">{cert.issuer}</p>
                    <p className="text-gray-400 text-sm">{cert.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-500 font-mono">
                    <span>{cert.date}</span>
                    {cert.verifyUrl ? (
                        <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 group-hover:text-cyan-400 cursor-pointer hover:underline"
                        >
                            Verify <ExternalLink size={10} />
                        </a>
                    ) : (
                        <span className="flex items-center gap-1 opacity-45 cursor-not-allowed">
                            Verify <ExternalLink size={10} />
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const Certifications = () => {
    return (
        <section id="certifications" className="relative w-full py-24 bg-zinc-950 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-center text-white mb-16"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Certifications</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
                    {certs.map((c, i) => (
                        <CertCard key={c.title} cert={c} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
