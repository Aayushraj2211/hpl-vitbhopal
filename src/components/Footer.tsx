"use client";

import { motion } from "framer-motion";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { hplData } from "@/data/hplData";
import { ActionPillButton } from "./ActionPillButton";
import { HplCrest } from "./Navbar";

export function Footer() {
  return (
    <footer
      id="contact"
      className="rounded-t-[32px] md:rounded-t-[40px] bg-[#0B0B0D] dark:border-t dark:border-white/10 text-white pt-16 pb-10"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & CTA */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <HplCrest className="h-12 w-12" />
              <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
                VIT Bhopal University
              </span>
            </div>

            <h2 className="font-display mt-6 text-5xl sm:text-6xl uppercase leading-none">
              {hplData.contact.heading}
            </h2>
            <p className="mt-3 max-w-sm text-xs sm:text-sm leading-relaxed text-white/70">
              {hplData.contact.subheading}
            </p>

            <div className="mt-6">
              <ActionPillButton
                label="Back to Top"
                href="#home"
                variant="white"
              />
            </div>
          </div>

          {/* Contact details */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C8F26B]">
                Contact Desk
              </h3>
              <ul className="mt-4 space-y-3.5 text-xs sm:text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F26B]" />
                  <a
                    href={`mailto:${hplData.contact.email}`}
                    className="transition-colors hover:text-[#C8F26B]"
                  >
                    {hplData.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F26B]" />
                  <div className="flex flex-col gap-1">
                    {hplData.contact.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:+91${num}`}
                        className="w-fit tabular-nums transition-colors hover:text-[#C8F26B]"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F26B]" />
                  <span>{hplData.contact.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#C8F26B]" />
                  <a
                    href={hplData.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#C8F26B]"
                  >
                    {hplData.contact.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C8F26B]">
                Quick Links
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs sm:text-sm text-white/75">
                {hplData.navLinks.map((link) => (
                  <li key={link.href}>
                    <motion.a
                      href={link.href}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block transition-colors hover:text-[#C8F26B]"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Hostel Premier League (HPL) — VIT Bhopal.
          </p>
          <p>Placeholder copy marked for replacement from content.md &amp; /assets.</p>
        </div>
      </div>
    </footer>
  );
}
