"use client";

import { motion } from "framer-motion";
import { Terminal, ArrowDown } from "lucide-react";
import styles from "./Hero.module.css";

const codeSnippet = `const engineer = {
  name: "Mohd Farhan Jafri",
  role: "Backend Engineer",
  skills: ["Node.js", "AWS", "Scalability"],
  mission: "Building robust systems."
};`;

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className={styles.badge}>
                        <Terminal size={16} />
                        <span>Backend Specialist</span>
                    </div>
                    <h1 className={styles.title}>
                        Architecting <span className={styles.highlight}>Scalable</span> <br />
                        Backend Systems
                    </h1>
                    <p className={styles.subtitle}>
                        Hi, I'm <span className={styles.name}>Farhan Jafri</span>. I build high-performance
                        APIs and infrastructure that power seamless user experiences.
                    </p>

                    <div className={styles.actions}>
                        <a href="#projects" className={styles.primaryBtn}>View Work</a>
                        <a href="#contact" className={styles.secondaryBtn}>Contact Me</a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className={styles.visual}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
            >
                <div className={styles.codeWindow}>
                    <div className={styles.windowHeader}>
                        <div className={styles.dot} style={{ background: "#ff5f56" }} />
                        <div className={styles.dot} style={{ background: "#ffbd2e" }} />
                        <div className={styles.dot} style={{ background: "#27c93f" }} />
                    </div>
                    <pre className={styles.code}>
                        <code>
                            {codeSnippet.split("\n").map((line, i) => (
                                <div key={i} className={styles.line}>
                                    <span className={styles.lineNumber}>{i + 1}</span>
                                    {line}
                                </div>
                            ))}
                        </code>
                    </pre>
                </div>
            </motion.div>

            <motion.div
                className={styles.scrollIndicator}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ArrowDown size={24} />
            </motion.div>
        </section>
    );
}
