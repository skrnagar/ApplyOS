"use client";
import React from "react";
import MarketingShell from "@/components/marketing/MarketingShell";
import Pricing from "@/components/Pricing";
import { Link } from "react-router";
import { metaForPath } from "@/utils/seo";

export function meta() {
  return metaForPath("/pricing");
}

export default function PricingPage() {
  return (
    <MarketingShell>
      <div className="pt-28 pb-4">
        <Pricing asPage />
      </div>

      <section className="pb-20 pt-4 container mx-auto px-5 sm:px-6 max-w-5xl">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-3">
            How every HireOrbital plan works
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
            You do not have to fill out long job forms every night. Your team sets up your target
            roles, fixes your resume for job portals, and sends real job applications each week. You
            can see every job we apply to inside your dashboard.
          </p>
          <div className="grid sm:grid-cols-3 gap-5 text-sm text-neutral-600 leading-relaxed">
            <div>
              <h3 className="font-semibold text-neutral-900 mb-1">1. Upload your resume</h3>
              <p>
                Start with a{" "}
                <Link to="/resume-checker" className="font-semibold text-emerald-700 hover:underline">
                  free ATS resume check
                </Link>
                . We fix weak keywords and layout issues so recruiters can read your resume clearly.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-1">2. Pick your target jobs</h3>
              <p>
                Tell us your job titles, pay range, and preferred cities. We only apply to roles that
                fit your background and career goals.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-1">3. Track every step</h3>
              <p>
                Log in anytime to check daily updates, message your assistant, or{" "}
                <Link to="/contact" className="font-semibold text-emerald-700 hover:underline">
                  talk to our team
                </Link>{" "}
                about your plan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
