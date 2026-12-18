"use client";

import "@/styles/team-spotlight.css";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { coreLeadsData, type SpotlightTeamRecord } from "@/data/coreLeadsData";
import { AutoScrollCarousel } from "./AutoScrollCarousel";
import { Reveal } from "./Reveal";

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/**
 * Per-lead studio framing adjustments (transformOrigin: bottom center)
 * so all Core Lead portraits share uniform eye level (~23% from top) and head scale.
 */
const LEAD_IMAGE_FRAMING: Record<string, { scale: number; x?: number; y: number }> = {
  divyansh: { scale: 1.32, y: 42 },
  "eshaani sharma": { scale: 1.08, y: 10 },
  "aayush raj": { scale: 1.06, y: 8 },
  "pragalbha padhy": { scale: 1.0, y: 0 },
  "rishabh kapoor": { scale: 1.24, y: 29 },
  manvi: { scale: 1.06, y: 0 },
  "upendra gupta": { scale: 1.22, y: 26 },
  "rohan tripathy": { scale: 1.08, y: 7 },
  "abhay singh": { scale: 1.34, x: -7, y: 21 },
};

function SocialLinks({
  member,
  pillClass = "mini-social-link",
}: {
  member: SpotlightTeamRecord;
  pillClass?: string;
}) {
  const links: Array<{
    href: string;
    label: string;
    kind: "instagram" | "twitter" | "email";
  }> = [];

  if (member.socials?.instagram) {
    links.push({
      href: member.socials.instagram,
      label: `${member.name} on Instagram`,
      kind: "instagram",
    });
  }
  if (member.socials?.twitter) {
    links.push({
      href: member.socials.twitter,
      label: `${member.name} on X`,
      kind: "twitter",
    });
  }
  if (member.email) {
    links.push({
      href: `mailto:${member.email}`,
      label: `Email ${member.name}`,
      kind: "email",
    });
  }

  return (
    <>
      {links.map((item) => (
        <a
          key={`${item.kind}-${item.href}`}
          href={item.href}
          className={pillClass}
          aria-label={item.label}
          title={item.label}
          target={item.kind === "email" ? undefined : "_blank"}
          rel={item.kind === "email" ? undefined : "noopener noreferrer"}
          onClick={(e) => e.stopPropagation()}
        >
          {item.kind === "instagram" && (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          )}
          {item.kind === "twitter" && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          )}
          {item.kind === "email" && (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          )}
        </a>
      ))}
    </>
  );
}

function CoreLeadCard({
  member,
  onSelect,
}: {
  member: SpotlightTeamRecord;
  onSelect: () => void;
}) {
  const pointerDownXRef = useRef<number | null>(null);
  const framing = LEAD_IMAGE_FRAMING[member.name.trim().toLowerCase()] ?? {
    scale: 1,
    x: 0,
    y: 0,
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      onPointerDown={(e) => {
        pointerDownXRef.current = e.clientX;
      }}
      onClick={(e) => {
        const dx =
          pointerDownXRef.current !== null
            ? Math.abs(e.clientX - pointerDownXRef.current)
            : 0;
        pointerDownXRef.current = null;
        if (dx < 8) {
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      aria-label={`${member.name} — ${member.role}. Click for details and team roster.`}
      className="group h-full overflow-hidden rounded-[18px] sm:rounded-[20px] border border-neutral-200 dark:border-white/10 bg-[#F8F9FA] dark:bg-[#17181E] p-2 sm:p-2.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0D] dark:focus-visible:ring-[#C8F26B]"
    >
      <div className="relative aspect-[438/600] w-full overflow-hidden rounded-[12px] sm:rounded-[14px] bg-[#EBEDF0]">
        <div
          className="h-full w-full"
          style={{
            transform: `translate(${framing.x ?? 0}%, ${framing.y}%) scale(${framing.scale})`,
            transformOrigin: "50% 100%",
          }}
        >
          <img
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            width={280}
            height={384}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="px-1 sm:px-1.5 pt-2 sm:pt-2.5 pb-1">
        <span className="inline-flex items-center rounded-full bg-[#C8F26B] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0B0B0D]">
          {member.wing}
        </span>
        <h3 className="mt-1.5 text-sm font-semibold text-[#0B0B0D] dark:text-white leading-snug">
          {member.name}
        </h3>
        <p className="mt-0.5 text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          {member.role}
        </p>
        {member.tagline && (
          <p className="mt-1 text-[11px] text-neutral-600 dark:text-neutral-300 leading-snug">
            {member.tagline}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export function TeamSection() {
  const coreLeads = useMemo(
    () =>
      coreLeadsData
        .filter(
          (m) =>
            m.isCoreLead &&
            Boolean(m.photo) &&
            m.role.trim().toLowerCase() !== "fr sports"
        )
        .sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  const [modalLeadIndex, setModalLeadIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (modalLeadIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalLeadIndex(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [modalLeadIndex]);

  const modalLead =
    modalLeadIndex !== null
      ? coreLeads[mod(modalLeadIndex, coreLeads.length)]
      : null;

  const modalRoute = useMemo(() => {
    if (!modalLead) return { href: "/roster", label: "Meet the Team →" };
    const leadWings =
      Array.isArray(modalLead.wings) && modalLead.wings.length > 0
        ? modalLead.wings
        : [modalLead.wing];
    const hasCustomManagedTeams =
      leadWings.length > 1 ||
      leadWings[0].toLowerCase() !== modalLead.wing.toLowerCase();

    if (hasCustomManagedTeams) {
      return {
        href: `/roster?lead=${encodeURIComponent(modalLead.reg_no)}`,
        label: `Meet ${leadWings.join(" & ")} →`,
      };
    }

    return {
      href: `/roster?wing=${encodeURIComponent(modalLead.wing)}`,
      label: `Meet ${modalLead.wing} Team →`,
    };
  }, [modalLead]);

  const modalChipHostelOrPhone =
    modalLead?.hostel ||
    (modalLead?.phone ? `Phone · ${modalLead.phone}` : "");
  const modalChipBatch = modalLead?.batch || "";
  const showMetaChips = Boolean(modalChipHostelOrPhone || modalChipBatch);

  return (
    <>
      <section
        id="team"
        aria-labelledby="team-heading"
        className="bg-white dark:bg-[#0F1014] pt-6 pb-20 text-[#0B0B0D] dark:text-white transition-colors duration-300"
      >
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="border-t border-neutral-200 dark:border-white/10 pt-14 md:pt-16">
            <Reveal>
              <h2
                id="team-heading"
                className="font-display text-4xl sm:text-5xl md:text-[54px] uppercase leading-none"
              >
                CORE LEADS
              </h2>
              <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                The student leads powering operations, tech, media, design, and
                campus sports execution across HPL VIT Bhopal.
              </p>
              <p className="mt-1 text-[11px] font-medium text-neutral-400 dark:text-neutral-500">
                Click any card to see the full roster.
              </p>
            </Reveal>

            <div className="mt-8">
              <AutoScrollCarousel
                items={coreLeads}
                getKey={(member) =>
                  `${member.reg_no || member.name}-${member.displayOrder}`
                }
                speed={36}
                cardClassName="w-[185px] sm:w-[218px] lg:w-[238px] shrink-0"
                prevLabel="Scroll core leads left"
                nextLabel="Scroll core leads right"
                headerLeft={
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-neutral-300">
                      Student Organizing Council
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                      • {coreLeads.length} Core Leads
                    </span>
                  </div>
                }
                renderItem={(member) => {
                  const memberIndex = coreLeads.findIndex(
                    (item) =>
                      item.displayOrder === member.displayOrder &&
                      item.name === member.name
                  );
                  return (
                    <CoreLeadCard
                      member={member}
                      onSelect={() =>
                        setModalLeadIndex(memberIndex >= 0 ? memberIndex : 0)
                      }
                    />
                  );
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CORE LEAD DETAIL MODAL */}
      <div
        className={`hpl-modal-overlay${modalLead ? " is-open" : ""}`}
        id="member-modal"
        aria-hidden={modalLead ? "false" : "true"}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-member-name"
      >
        <div
          className="hpl-modal-backdrop"
          onClick={() => setModalLeadIndex(null)}
        />
        <div className="hpl-modal-panel member-modal-panel">
          <button
            ref={closeBtnRef}
            type="button"
            className="hpl-modal-close-btn"
            aria-label="Close member details"
            onClick={() => setModalLeadIndex(null)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>

          {modalLead && (
            <div className="member-modal-grid">
              <div className="member-modal-photo-col">
                <div className="member-modal-photo-wrap">
                  <img
                    src={modalLead.photo}
                    alt={`${modalLead.name} — ${modalLead.role}`}
                    width={320}
                    height={360}
                    decoding="async"
                  />
                </div>
                <div className="member-modal-socials">
                  <SocialLinks member={modalLead} pillClass="mini-social-link" />
                </div>
              </div>

              <div className="member-modal-info-col">
                <span className="modal-wing-badge" id="modal-member-wing">
                  {modalLead.reg_no
                    ? `${modalLead.wing} · ${modalLead.reg_no}`
                    : modalLead.wing}
                </span>
                <h3 id="modal-member-name">{modalLead.name}</h3>
                <p className="modal-member-role" id="modal-member-role">
                  {modalLead.role}
                </p>

                {showMetaChips && (
                  <div className="modal-meta-chips">
                    {modalChipHostelOrPhone && (
                      <span className="meta-chip">{modalChipHostelOrPhone}</span>
                    )}
                    {modalChipBatch && (
                      <span className="meta-chip">{modalChipBatch}</span>
                    )}
                  </div>
                )}

                {modalLead.quote && (
                  <blockquote className="modal-quote">
                    “{modalLead.quote}”
                  </blockquote>
                )}

                <div className="modal-team-routes">
                  <Link
                    href={modalRoute.href}
                    className="hpl-btn hpl-btn-lime hpl-btn-sm"
                    onClick={() => setModalLeadIndex(null)}
                  >
                    {modalRoute.label}
                  </Link>
                </div>

                <div className="modal-footer-nav">
                  {modalLead.email ? (
                    <a
                      href={`mailto:${modalLead.email}`}
                      className="hpl-btn hpl-btn-dark hpl-btn-sm"
                    >
                      Contact via Email
                    </a>
                  ) : modalLead.phone ? (
                    <a
                      href={`tel:${modalLead.phone}`}
                      className="hpl-btn hpl-btn-dark hpl-btn-sm"
                    >
                      Call {modalLead.phone}
                    </a>
                  ) : (
                    <span />
                  )}

                  <div className="modal-step-btns">
                    <button
                      type="button"
                      className="hpl-circle-nav-btn sm"
                      aria-label="Previous team lead"
                      onClick={() =>
                        setModalLeadIndex((prev) =>
                          prev === null ? 0 : mod(prev - 1, coreLeads.length)
                        )
                      }
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="hpl-circle-nav-btn sm"
                      aria-label="Next team lead"
                      onClick={() =>
                        setModalLeadIndex((prev) =>
                          prev === null ? 0 : mod(prev + 1, coreLeads.length)
                        )
                      }
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
