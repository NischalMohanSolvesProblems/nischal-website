"use client";

import { motion } from "framer-motion";
import { Mail, ExternalLink, Phone } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const CONTACT_ITEMS = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "nischalmohan1998@gmail.com",
    href: "mailto:nischalmohan1998@gmail.com",
  },
  {
    icon: <ExternalLink size={18} />,
    label: "LinkedIn",
    value: "linkedin.com/in/nischal-mohan-78053513b",
    href: "https://www.linkedin.com/in/nischal-mohan-78053513b/",
  },
  {
    icon: <Phone size={18} />,
    label: "Phone",
    value: "+91 88808 70172",
    href: "tel:+918880870172",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-[120px] md:py-[80px] bg-bg-secondary/30">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-end">
          {/* Left — text */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4"
            >
              06 / Contact
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-5xl lg:text-7xl text-text-primary leading-none tracking-tight mb-6"
            >
              Let&apos;s build
              <br />
              <span className="text-accent-primary">something.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-body text-text-muted text-base max-w-md"
            >
              Reach out if you want to collaborate, exchange ideas, or just talk shop.
            </motion.p>
          </motion.div>

          {/* Right — contact links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={staggerContainer}
            className="flex flex-col gap-4 lg:items-end"
          >
            {CONTACT_ITEMS.map((item) => (
              <motion.a
                key={item.label}
                variants={fadeUp}
                href={item.href}
                target={item.label !== "Phone" && item.label !== "Email" ? "_blank" : undefined}
                rel={item.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                data-cursor="hover"
                className="group flex items-center gap-4 p-4 rounded-xl bg-bg-secondary border border-black/[0.07] hover:border-black/[0.18] transition-colors duration-200 min-w-[280px]"
              >
                <div className="w-9 h-9 rounded-lg bg-bg-tertiary border border-black/[0.07] flex items-center justify-center text-text-muted group-hover:text-accent-primary group-hover:border-accent-primary/30 transition-colors duration-200 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="font-mono text-[10px] text-text-muted uppercase tracking-wider mb-0.5">
                    {item.label}
                  </div>
                  <div className="font-body text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                    {item.value}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20 pt-8 border-t border-black/[0.07] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
        >
          <p className="font-body text-sm text-text-muted">
            Nischal Mohan · Bangalore, India
          </p>
          <p className="font-mono text-xs text-text-muted uppercase tracking-wider">
            Business leader. Builder. Lifelong athlete.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
