"use client";

import { motion } from "framer-motion";
import { Server, Database, Cpu, ExternalLink } from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "No Money Loss Gaming App",
        tech: ["NestJS", "Redis", "MongoDB", "PostgreSQL"],
        description: "Scalable gaming platform handling 50,000+ active users and 1,000 concurrent users with 99.9% uptime. Features include Level Up, Spin, and Inventory management.",
        icon: <Server size={40} />
    },
    {
        title: "Redis Bloom Filter Variant",
        tech: ["Node.js", "Redis", "Redis Pipeline"],
        description: "Engineered a new variant of Redis Bloom Filter supporting scalability, deletion, and fast hash computations. Optimized space usage by 20% compared to standard implementations.",
        icon: <Database size={40} />
    },
    {
        title: "High-Scale Backend Architecture",
        tech: ["Node.js", "Microservices", "AWS"],
        description: "Orchestrated backend for 150k concurrent requests/sec. Implemented TCP sockets reducing latency by 200ms and optimized cloud costs by 60%.",
        icon: <Cpu size={40} />
    }
];

export default function Projects() {
    return (
        <section id="projects" className={styles.section}>
            <div className={styles.container}>
                <motion.h2
                    className={styles.heading}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Featured <span className={styles.highlight}>Projects</span>
                </motion.h2>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={styles.cardHeader}>
                                <div className={styles.iconBox}>{project.icon}</div>
                                <div className={styles.links}>
                                    {/* Placeholder for links if available later */}
                                    {/* <ExternalLink size={20} /> */}
                                </div>
                            </div>
                            <h3 className={styles.title}>{project.title}</h3>
                            <p className={styles.description}>{project.description}</p>
                            <div className={styles.tags}>
                                {project.tech.map((t, i) => (
                                    <span key={i} className={styles.tag}>{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
