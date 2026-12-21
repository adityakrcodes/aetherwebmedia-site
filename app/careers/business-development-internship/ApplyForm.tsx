"use client";

import { useEffect, useId, useRef, useState } from "react";
import { IconAlertCircle, IconCheck } from "@tabler/icons-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const url = "https://workspace.aetherwebmedia.com/api/public/hiring-forms/business-development-intern";

type Status = "idle" | "sending" | "sent";
type Issue = { path?: (string | number)[]; message?: string };
type Field = {
  name: string;
  label: string;
  hint?: string;
  kind?: "text" | "textarea" | "file" | "yesno";
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  optional?: boolean;
  half?: boolean;
};

// Field names are the workspace hiring form's keys; keep them as they are.
const steps: { title: string; fields: Field[] }[] = [
  {
    title: "About you",
    fields: [
      { name: "name", label: "Full name", autoComplete: "name" },
      { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", half: true },
      { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", placeholder: "+91", half: true },
      { name: "profile", label: "LinkedIn or portfolio link", type: "url", autoComplete: "url", placeholder: "https://linkedin.com/in/…" },
      { name: "cv", label: "CV", hint: "PDF or Word, up to 10 MB.", kind: "file" },
    ],
  },
  {
    title: "Your experience",
    fields: [
      { name: "why", label: "Why are you interested in this role?", kind: "textarea" },
      {
        name: "have_you_done_any_sales_telecalling_mark",
        label: "Sales or customer-facing experience",
        hint: "Have you done any sales, telecalling, marketing or customer-facing work before? Briefly describe it, or write ‘Fresher’.",
        kind: "textarea",
      },
      {
        name: "which_languages_are_you_comfortable_spea",
        label: "Languages",
        hint: "Which languages are you comfortable speaking with clients in?",
        placeholder: "e.g. English, Hindi, Kannada",
      },
    ],
  },
  {
    title: "Availability",
    fields: [
      { name: "start", label: "When can you start?", placeholder: "e.g. 5 January 2027" },
      {
        name: "how_many_hours_per_day_can_you_dedicate_",
        label: "Hours per day",
        hint: "How many hours a day can you give this part-time internship, and at what time of day?",
        placeholder: "e.g. 4 hours, 10 am to 2 pm",
      },
      {
        name: "this_role_involves_regular_follow_ups_an",
        label: "This role involves regular follow-ups and updating the CRM every day. Are you comfortable with that?",
        kind: "yesno",
      },
      { name: "can_you_start_immediately_and_commit_to_", label: "Can you start immediately and commit to the full 3-month duration?", kind: "yesno" },
      {
        name: "link_to_a_60_second_audio_or_video_intro",
        label: "60-second introduction",
        hint: "A link to a short audio or video of you introducing yourself.",
        type: "url",
        placeholder: "https://",
        optional: true,
      },
    ],
  },
];

const control =
  "mt-2.5 w-full bg-white px-5 text-base text-ink ring-1 ring-inset ring-ink/15 transition-shadow duration-200 placeholder:text-ember-3/70 hover:ring-ink/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-accent";
const chip =
  "inline-flex h-12 min-w-24 cursor-pointer select-none items-center justify-center rounded-full bg-white px-6 text-base font-bold text-ink ring-1 ring-inset ring-ink/15 transition-colors duration-200 hover:ring-ink/40 has-checked:bg-ink has-checked:text-white has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent";
const labelText = "block text-base font-bold leading-snug text-ink";
const hintText = "mt-1 block text-sm leading-snug text-ember-3";

/**
 * The internship application. Posts multipart (for the CV) to the workspace hiring form and shows its field errors in place.
 * Without JavaScript it is a plain form post to the same endpoint.
 */
export default function ApplyForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [alert, setAlert] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const contact = `or email your CV to ${site.careersEmail}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setAlert("");
    setErrors({});
    try {
      const res = await fetch(url, { method: "POST", body: data });
      if (res.ok) {
        setStatus("sent");
        (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", { form: "internship-application" });
        return;
      }

      setStatus("idle");
      if (res.status === 400) {
        const body = (await res.json().catch(() => null)) as { error?: string; issues?: Issue[] } | null;
        const next: Record<string, string> = {};
        for (const issue of body?.issues ?? []) {
          const key = String(issue.path?.[0] ?? "");
          if (key && !next[key]) next[key] = issue.message ?? "Check this field";
        }
        setErrors(next);
        setAlert(body?.error ?? "Please check the highlighted fields.");
        const first = Object.keys(next)[0];
        if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      } else if (res.status === 413) {
        setErrors({ cv: "This file is over 10 MB." });
        setAlert(`Your CV is too large. Upload a smaller file, ${contact}.`);
      } else if (res.status === 429) {
        setAlert(`Too many attempts. Wait a minute and try again, ${contact}.`);
      } else {
        setAlert(`Something went wrong on our side. Try again, ${contact}.`);
      }
    } catch {
      setStatus("idle");
      setAlert(`We couldn't send that. Check your connection and try again, ${contact}.`);
    }
  }

  // Changing a field clears its error.
  const onChange = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (!errors[name]) return;
    setErrors(({ [name]: _, ...rest }) => rest);
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start">
        <span className="grid size-12 place-items-center rounded-full bg-ember text-furnace">
          <IconCheck size={22} stroke={2.25} aria-hidden />
        </span>
        <h3 ref={doneRef} tabIndex={-1} className="t-h4 mt-6 text-ink focus:outline-none">
          Application sent.
        </h3>
        <p className="mt-3 max-w-md">Thanks for applying. We’ll review it and get back to you by email.</p>
      </div>
    );
  }

  const errorId = (key: string) => (errors[key] ? `${id}-${key}-error` : undefined);
  const describedBy = (f: Field) => cn(f.hint && `${id}-${f.name}-hint`, errorId(f.name)) || undefined;

  const field = (f: Field) => {
    const fid = `${id}-${f.name}`;
    const a11y = { "aria-invalid": !!errors[f.name] || undefined, "aria-describedby": describedBy(f) };
    const heading = (
      <>
        <span className={labelText}>
          {f.label}
          {f.optional && <span className="font-normal text-ember-3"> (optional)</span>}
        </span>
        {f.hint && (
          <span id={`${fid}-hint`} className={hintText}>
            {f.hint}
          </span>
        )}
      </>
    );
    const error = errors[f.name] && (
      <p id={errorId(f.name)} className="mt-2 flex items-center gap-1.5 text-sm font-bold text-accent">
        <IconAlertCircle size={16} stroke={2} aria-hidden className="shrink-0" />
        {errors[f.name]}
      </p>
    );

    if (f.kind === "yesno")
      return (
        <fieldset key={f.name} aria-describedby={describedBy(f)} className="sm:col-span-2">
          <legend className={labelText}>{f.label}</legend>
          <div className="mt-3 flex gap-3">
            {["yes", "no"].map((v) => (
              <label key={v} className={chip}>
                <input type="radio" name={f.name} value={v} required className="sr-only" />
                {v === "yes" ? "Yes" : "No"}
              </label>
            ))}
          </div>
          {error}
        </fieldset>
      );

    return (
      <div key={f.name} className={cn(!f.half && "sm:col-span-2")}>
        <label htmlFor={fid}>{heading}</label>
        {f.kind === "textarea" ? (
          <textarea id={fid} name={f.name} required rows={4} className={cn(control, "rounded-3xl py-3.5 leading-relaxed")} {...a11y} />
        ) : f.kind === "file" ? (
          <input
            id={fid}
            name={f.name}
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className={cn(
              control,
              "cursor-pointer rounded-full py-1.5 pl-1.5 text-ember-2 file:mr-4 file:h-10 file:cursor-pointer file:rounded-full file:border-0 file:bg-ink file:px-5 file:font-bold file:text-white hover:file:bg-accent",
            )}
            {...a11y}
          />
        ) : (
          <input
            id={fid}
            name={f.name}
            type={f.type ?? "text"}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            required={!f.optional}
            className={cn(control, "h-13 rounded-full")}
            {...a11y}
          />
        )}
        {error}
      </div>
    );
  };

  return (
    <form
      action={url}
      method="post"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      onChange={onChange}
      aria-busy={status === "sending"}
      className="relative grid gap-5"
    >
      {steps.map((step, i) => (
        <section key={step.title} aria-labelledby={`${id}-step-${i}`} className="rounded-card bg-white/60 p-5 ring-1 ring-inset ring-line sm:p-8">
          <h3 id={`${id}-step-${i}`} className="flex items-center gap-3 text-ink">
            <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-wide text-xs text-white">
              {i + 1}
            </span>
            <span className="t-h4">{step.title}</span>
            <span className="ml-auto text-sm text-ember-3">
              Step {i + 1} of {steps.length}
            </span>
          </h3>
          <div className="mt-7 grid gap-x-4 gap-y-7 sm:grid-cols-2">{step.fields.map(field)}</div>
        </section>
      ))}

      <div className="rounded-card bg-white/60 p-5 ring-1 ring-inset ring-line sm:p-8">
        <label className="flex cursor-pointer items-start gap-3 text-base text-ink">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            aria-invalid={!!errors.consent || undefined}
            aria-describedby={errorId("consent")}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-[var(--color-ember)]"
          />
          I agree that my details may be kept to assess my application.
        </label>
        {errors.consent && (
          <p id={errorId("consent")} className="mt-2 flex items-center gap-1.5 text-sm font-bold text-accent">
            <IconAlertCircle size={16} stroke={2} aria-hidden className="shrink-0" />
            {errors.consent}
          </p>
        )}

        {/* Spam trap: hidden from people, left empty. */}
        <input type="text" name="_hp" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-6 inline-flex h-13 w-full items-center justify-center whitespace-nowrap rounded-full bg-ink px-8 font-wide text-[0.78rem] font-medium uppercase tracking-[0.16em] text-white shadow-[0_10px_30px_-14px_rgb(24_26_47/0.6)] transition-[transform,box-shadow,background-color] duration-300 ease-expo hover:-translate-y-0.5 hover:bg-accent hover:shadow-[0_18px_40px_-14px_rgb(180_24_45/0.6)] active:scale-[0.98] disabled:cursor-wait sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send application"}
        </button>
        {/* Always rendered, so screen readers announce what is put in it. */}
        <p role="alert" className="mt-4 flex items-start gap-2 text-base font-bold text-accent empty:mt-0">
          {alert && <IconAlertCircle size={18} stroke={2} aria-hidden className="mt-0.5 shrink-0" />}
          {alert}
        </p>
      </div>
    </form>
  );
}
