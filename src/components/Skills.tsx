"use client";

import { motion } from "framer-motion";
import styles from "./Skills.module.css";

const skillCategories = [
    {
        title: "Languages",
        skills: ["Node.js", "TypeScript", "JavaScript", "Python"]
    },
    {
        title: "Frameworks",
        skills: ["NestJS", "Express.js", "React.js"]
    },
    {
        title: "Databases",
        skills: ["Redis", "MongoDB", "PostgreSQL", "DynamoDB", "Neo4j"]
    },
    {
        title: "Cloud & DevOps",
        skills: ["AWS", "ElasticSearch", "Docker", "Microservices"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className={styles.section}>
            <div className={styles.container}>
                <motion.h2
                    className={styles.heading}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Technical <span className={styles.highlight}>Arsenal</span>
                </motion.h2>

                <div className={styles.grid}>
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className={styles.category}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <h3 className={styles.categoryTitle}>{category.title}</h3>
                            <div className={styles.skillList}>
                                {category.skills.map((skill, i) => (
                                    <span key={i} className={styles.skill}>{skill}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
