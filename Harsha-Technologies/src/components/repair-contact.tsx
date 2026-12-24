"use client";

import { useState } from "react";
import { business } from "@/content/site";
import { CTAButtons } from "./cta-buttons";

const issues = ["Paper jam", "Faded prints", "Not printing", "Error code", "Other"];

export function RepairContact() {
  const [issue, setIssue] = useState("");
  const chat = new URL(business.whatsappHref);
  if (issue) {
    chat.searchParams.set("text", `Hi Harsha Technologies, I need doorstep printer repair. ${issue === "Other" ? "Issue: ___" : issue}. Model: ___. Area: ___. When can a technician visit?`);
  }
  return (
    <div className="mt-5">
      <CTAButtons whatsappHref={chat.href} />
      <fieldset className="mt-6 border-t border-line pt-3">
        <legend className="pr-3 text-sm font-bold text-brand-navy">Add a problem to your WhatsApp message</legend>
        <div className="flex flex-wrap gap-2">
          {issues.map(item => (
            <button key={item} type="button" aria-pressed={issue === item}
              onClick={() => setIssue(issue === item ? "" : item)}
              className="min-h-11 rounded-md border border-line bg-white px-3 text-sm font-semibold text-brand-navy hover:border-brand-blue aria-pressed:border-brand-blue aria-pressed:bg-brand-blue aria-pressed:text-white">
              {item}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-sm text-slate-700">
          {issue ? "Tap WhatsApp Now above, then add your model and area before sending." : "Have your printer model and area ready when you call."}
        </p>
      </fieldset>
    </div>
  );
}
