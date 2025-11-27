"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import styles from "./Experience.module.css";

const experiences = [
    {
        company: "AqueraLabs Pvt Ltd",
        role: "Software Engineer - Backend",
        period: "07/2024 – Present",
        location: "Bangalore, India",
        achievements: [
            "Collaborated on generative AI integration, reducing connector build time by 40%.",
            "Optimized pipelines using Node.js & AWS S3, reducing manual coding by 25%.",
            "Built SCIM-compliant API wrappers for 10+ integrations (Okta, etc).",
            "Achieved 90% client satisfaction across 20+ projects."
        ]
    },
    {
        company: "Hoodlive Internet Private Limited",
        role: "Software Engineer",
        period: "05/2022 – 06/2024",
        location: "Gurugram, India",
        achievements: [
            "Managed 150k concurrent requests/sec during SharkTank India event.",
            "Conceptualized Redis bloom filter, optimizing memory efficiency by 20%.",
            "Architected video upload feature with FFMPEG, improving engagement by 10%.",
            "Reduced cloud costs by 60% via scalable Redis bloom filter & DB optimization."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className={styles.section}>
            <div className={styles.container}>
                <motion.h2
                    className={styles.heading}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Professional <span className={styles.highlight}>Experience</span>
                </motion.h2>

                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className={styles.item}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className={styles.marker} />
                            <div className={styles.content}>
                                <div className={styles.header}>
                                    <h3 className={styles.role}>{exp.role}</h3>
                                    <span className={styles.company}>{exp.company}</span>
                                </div>
                                <div className={styles.meta}>
                                    <span className={styles.date}>
                                        <Calendar size={14} /> {exp.period}
                                    </span>
                                    <span className={styles.location}>{exp.location}</span>
                                </div>
                                <ul className={styles.list}>
                                    {exp.achievements.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
