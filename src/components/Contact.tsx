"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, FileText } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.heading}>Let's Connect</h2>
                    <p className={styles.text}>
                        I'm always open to discussing backend architecture, scalability, and new opportunities.
                    </p>

                    <div className={styles.links}>
                        <a href="mailto:farhanjafri8@gmail.com" className={styles.linkItem}>
                            <Mail className={styles.icon} />
                            <span>farhanjafri8@gmail.com</span>
                        </a>
                        <a href="tel:+919582328439" className={styles.linkItem}>
                            <Phone className={styles.icon} />
                            <span>+91-9582328439</span>
                        </a>
                        <div className={styles.linkItem}>
                            <MapPin className={styles.icon} />
                            <span>Bangalore, India</span>
                        </div>
                    </div>

                    <div className={styles.socials}>
                        <a href="#" className={styles.socialBtn} aria-label="GitHub">
                            <Github size={24} />
                        </a>
                        <a href="#" className={styles.socialBtn} aria-label="LinkedIn">
                            <Linkedin size={24} />
                        </a>
                        <a href="#" className={styles.socialBtn} aria-label="Resume">
                            <FileText size={24} />
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
