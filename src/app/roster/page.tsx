"use client";

import "@/styles/team-spotlight.css";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { spotlightTeamData, type SpotlightTeamRecord } from "@/data/teamData";

function memberHasWing(member: SpotlightTeamRecord, wing: string): boolean {
  const wings =
    Array.isArray(member.wings) && member.wings.length > 0
      ? member.wings
      : [member.wing];
  return wings.some((w) => w.toLowerCase() === wing.toLowerCase());
}

function RosterDirectoryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const leadParam = searchParams.get("lead")?.trim() || null;
  const wingParam = searchParams.get("wing")?.trim() || null;

  const selectedLeadRegNo = leadParam;
  const activeWing = !leadParam && wingParam ? wingParam : "All";

  const [searchQuery, setSearchQuery] = useState("");

  const coreLeads = useMemo(
    () => spotlightTeamData.filter((m) => m.isCoreLead && Boolean(m.photo)),
    []
  );

  const matchingLeads = useMemo(() => {
    if (selectedLeadRegNo) {
      return coreLeads.filter(
        (l) => l.reg_no.toLowerCase() === selectedLeadRegNo.toLowerCase()
      );
    }
    if (activeWing !== "All" && activeWing !== "Core Leads") {
      return coreLeads.filter((l) => memberHasWing(l, activeWing));
    }
    return [];
  }, [activeWing, coreLeads, selectedLeadRegNo]);

  const bannerMeta = useMemo(() => {
    if (matchingLeads.length === 0) {
      return {
        showBanner: false,
        eyebrow:
          activeWing === "All" || activeWing === "Core Leads"
            ? "COMMUNITY ROSTER"
            : `${activeWing.toUpperCase()} DEPARTMENT`,
        title:
          activeWing === "All"
            ? "All Team Members"
            : activeWing === "Core Leads"
              ? "Core Leads"
              : `${activeWing} Team`,
        subtitle:
          "Every member of the Hostel Premier League club, listed by name and VIT registration number.",
        bannerEyebrow: "",
        bannerTitle: "",
        bannerRole: "",
      };
    }

    const primaryLead = matchingLeads[0];
    const leadNames = matchingLeads.map((l) => l.name).join(" & ");
    const primaryWings =
      Array.isArray(primaryLead.wings) && primaryLead.wings.length > 0
        ? primaryLead.wings
        : [primaryLead.wing];
    const isMultiWingLead =
      Boolean(selectedLeadRegNo) && primaryWings.length > 1;
    const wingLabel = selectedLeadRegNo
      ? primaryWings.join(" & ")
      : activeWing;

    return {
      showBanner: true,
      bannerEyebrow: `${wingLabel} · FULL DEPARTMENT TEAM`,
      bannerTitle: isMultiWingLead
        ? `${wingLabel} Teams`
        : `${wingLabel} Team`,
      bannerRole: `Led by ${leadNames} · ${primaryLead.role}`,
      eyebrow: `${wingLabel.toUpperCase()} DEPARTMENT`,
      title: isMultiWingLead
        ? `${wingLabel} Members`
        : `${wingLabel} Team Members`,
      subtitle: isMultiWingLead
        ? `Full ${wingLabel} teams led by ${leadNames}.`
        : `Full ${wingLabel} team led by ${leadNames}.`,
    };
  }, [activeWing, matchingLeads, selectedLeadRegNo]);

  const uniqueFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeLead = selectedLeadRegNo
      ? coreLeads.find(
          (l) => l.reg_no.toLowerCase() === selectedLeadRegNo.toLowerCase()
        )
      : null;

    const filtered = spotlightTeamData.filter((member) => {
      if (activeLead) {
        const activeLeadWings =
          Array.isArray(activeLead.wings) && activeLead.wings.length > 0
            ? activeLead.wings
            : [activeLead.wing];
        const belongsToLead =
          member.reg_no.toLowerCase() === activeLead.reg_no.toLowerCase() ||
          (member.lead_reg_no &&
            member.lead_reg_no.toLowerCase() ===
              activeLead.reg_no.toLowerCase()) ||
          (!member.isCoreLead &&
            activeLeadWings.some((w) => memberHasWing(member, w)));
        if (!belongsToLead) return false;
      } else {
        if (activeWing === "Core Leads" && !member.isCoreLead) return false;
        if (
          activeWing !== "All" &&
          activeWing !== "Core Leads" &&
          !memberHasWing(member, activeWing)
        ) {
          return false;
        }
      }

      if (!q) return true;
      return (
        member.name.toLowerCase().includes(q) ||
        member.reg_no.toLowerCase().includes(q)
      );
    });

    const seenKeys = new Set<string>();
    return filtered.filter((member) => {
      const key = member.reg_no
        ? member.reg_no.toLowerCase()
        : member.name.toLowerCase();
      if (seenKeys.has(key)) return false;
      seenKeys.add(key);
      return true;
    });
  }, [activeWing, coreLeads, searchQuery, selectedLeadRegNo]);

  const resetToAllMembers = () => {
    setSearchQuery("");
    router.replace("/roster");
  };

  return (
    <main className="hpl-roster-main" id="roster-directory">
      <div className="hpl-spotlight-container">
        <Link href="/#team" className="roster-breadcrumb">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Core Leads
        </Link>

        {bannerMeta.showBanner && (
          <section className="lead-context-banner" aria-live="polite">
            <div className="lead-context-left">
              <div className="lead-context-photos">
                {matchingLeads
                  .filter((l) => Boolean(l.photo))
                  .map((l) => (
                    <img
                      key={`${l.reg_no}-${l.name}`}
                      src={l.photo}
                      alt={`${l.name} — ${l.role}`}
                      className="lead-context-photo"
                      decoding="async"
                    />
                  ))}
              </div>
              <div>
                <span className="lead-context-eyebrow">
                  {bannerMeta.bannerEyebrow}
                </span>
                <h2 className="lead-context-title">{bannerMeta.bannerTitle}</h2>
                <p className="lead-context-role">{bannerMeta.bannerRole}</p>
              </div>
            </div>
            <button
              type="button"
              className="hpl-btn hpl-btn-hairline hpl-btn-sm"
              onClick={resetToAllMembers}
            >
              View All Club Members
            </button>
          </section>
        )}

        <div className="directory-top">
          <div>
            <span className="section-eyebrow">{bannerMeta.eyebrow}</span>
            <h1 className="directory-title">{bannerMeta.title}</h1>
            <p className="directory-subtitle">{bannerMeta.subtitle}</p>
          </div>

          <div className="directory-search-wrap">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              id="directory-search"
              className="directory-search"
              placeholder="Search name or registration number..."
              aria-label="Search team members by name or registration number"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="roster-grid">
          {uniqueFiltered.map((member) => (
            <div
              key={`${member.reg_no || member.name}-${member.displayOrder}`}
              className="roster-item-card"
            >
              <h3 className="roster-item-name">{member.name}</h3>
              {member.reg_no && (
                <span className="roster-reg-badge">{member.reg_no}</span>
              )}
            </div>
          ))}
        </div>

        {uniqueFiltered.length === 0 && (
          <div className="directory-empty">
            <p>No team members matched your filter.</p>
            <button
              type="button"
              className="hpl-btn hpl-btn-white hpl-btn-sm"
              onClick={resetToAllMembers}
            >
              Show Full Roster
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function RosterPage() {
  return (
    <Suspense
      fallback={
        <main className="hpl-roster-main">
          <div className="hpl-spotlight-container">
            <p className="directory-subtitle">Loading team roster...</p>
          </div>
        </main>
      }
    >
      <RosterDirectoryContent />
    </Suspense>
  );
}
