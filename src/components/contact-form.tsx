"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, Check, CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Record<string, string[] | undefined>;
};

const initialContactState: ContactState = {
  status: "idle",
  message: "",
};

const interestMap: Record<string, string> = {
  consultation: "A consultation",
  programme: "A wellness programme",
  "day-therapies": "Day therapies",
  panchakarma: "Panchakarma",
  hotel: "A partner hotel enquiry",
  "travel-agent": "Travel agent or group booking",
  pharmacy: "Herbal pharmacy",
};

const interests = [
  "A consultation",
  "A wellness programme",
  "Day therapies",
  "Panchakarma",
  "A partner hotel enquiry",
  "Travel agent or group booking",
  "Herbal pharmacy",
  "Something else",
];

const branches = [
  { value: "Ayu Lanka Wattala", shortLabel: "Wattala" },
  { value: "Ayu Lanka Sigiriya", shortLabel: "Sigiriya" },
  { value: "Ayu Lanka Kottawa", shortLabel: "Kottawa" },
  { value: "Not sure yet", shortLabel: "Not sure" },
];

function FieldError({ state, name }: { state: ContactState; name: string }) {
  const error = state.errors?.[name]?.[0];
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brick">
      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {error}
    </p>
  );
}

const inputClass =
  "mt-1.5 min-h-14 w-full rounded-xl border border-forest/10 bg-sand/60 px-4 text-[0.95rem] text-ink placeholder:text-muted/60 focus:border-forest/40 focus:bg-ivory focus:outline-none focus:ring-2 focus:ring-gold/30";

export function ContactForm({
  defaultInterest,
  defaultBranch,
  showBranchSelector = true,
  compact = false,
  className,
}: {
  defaultInterest?: string;
  defaultBranch?: string;
  showBranchSelector?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<ContactState>(initialContactState);
  const [pending, setPending] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState(defaultInterest ?? "");
  const [selectedBranch, setSelectedBranch] = useState(defaultBranch ?? "");
  const formRef = useRef<HTMLFormElement>(null);
  const formId = useId();
  const fieldId = (name: string) => `${formId}-${name}`;

  useEffect(() => {
    if (defaultInterest) return;
    const raw = new URLSearchParams(window.location.search).get("interest");
    if (raw && interestMap[raw]) {
      setSelectedInterest(interestMap[raw]);
    }
  }, [defaultInterest]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const parsed = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      country: formData.get("country"),
      branch: formData.get("branch"),
      interest: formData.get("interest"),
      message: formData.get("message"),
      consent: formData.get("consent"),
      company: formData.get("company"),
    });

    if (!parsed.success) {
      setState({
        status: "error",
        message: "Please check the highlighted fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const data = parsed.data;

    if (data.company) {
      setState({
        status: "success",
        message: "Thank you. Your message has been received.",
      });
      formRef.current?.reset();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (!endpoint) {
      const branchTag = data.branch ? ` [${data.branch}]` : "";
      const subject = `Website enquiry${branchTag}: ${data.interest || "General"}`;
      const bodyLines = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone / WhatsApp: ${data.phone || "—"}`,
        `Country: ${data.country || "—"}`,
        `Preferred branch: ${data.branch || "—"}`,
        `Interest: ${data.interest || "—"}`,
        "",
        "Message:",
        data.message,
      ];
      const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
      window.location.href = mailtoUrl;

      setState({
        status: "success",
        message: `Your email app has been opened with your enquiry addressed to ${site.email}. You can also call ${site.phoneDisplay} directly.`,
      });
      return;
    }

    setPending(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          country: data.country || "",
          branch: data.branch || "",
          interest: data.interest || "",
          message: data.message,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setState({
        status: "success",
        message:
          "Thank you. Your enquiry has reached our team. We aim to reply within one business day.",
      });
      formRef.current?.reset();
    } catch {
      setState({
        status: "error",
        message: `We could not send your message just now. Please email ${site.email} or call ${site.phoneDisplay}.`,
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className={cn("space-y-5", className)}
      noValidate
    >
      {state.status !== "idle" && (
        <div
          role={state.status === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 rounded-xl border p-4 text-[0.9rem] leading-relaxed",
            state.status === "success"
              ? "border-forest/20 bg-sage-soft/60 text-forest"
              : "border-brick/25 bg-brick/5 text-brick"
          )}
        >
          {state.status === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <p>{state.message}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
            aria-describedby={state.errors?.name ? "name-error" : undefined}
          />
          <FieldError state={state} name="name" />
        </div>
        <div>
          <label htmlFor={fieldId("email")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            aria-describedby={state.errors?.email ? "email-error" : undefined}
          />
          <FieldError state={state} name="email" />
        </div>
        <div>
          <label htmlFor={fieldId("phone")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
            Phone or WhatsApp
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Include your country code"
            className={inputClass}
            aria-describedby={state.errors?.phone ? "phone-error" : undefined}
          />
          <FieldError state={state} name="phone" />
        </div>
        <div>
          <label htmlFor={fieldId("country")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
            Country
          </label>
          <input
            id={fieldId("country")}
            name="country"
            type="text"
            autoComplete="country-name"
            placeholder="Where are you travelling from?"
            className={inputClass}
            aria-describedby={state.errors?.country ? "country-error" : undefined}
          />
          <FieldError state={state} name="country" />
        </div>
      </div>

      <div className={cn("grid gap-5", showBranchSelector && "sm:grid-cols-2")}>
        {showBranchSelector && (
          <fieldset className="sm:col-span-2">
            <legend className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
              Preferred branch
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {branches.map((branch) => {
                const isSelected = selectedBranch === branch.value;

                return (
                  <label
                    key={branch.value}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center justify-center rounded-xl border px-3 text-center text-[0.76rem] font-bold transition-colors",
                      isSelected
                        ? "border-forest bg-forest text-ivory"
                        : "border-forest/10 bg-sand/60 text-forest hover:border-forest/30 hover:bg-sand"
                    )}
                  >
                    <input
                      type="radio"
                      name="branch"
                      value={branch.value}
                      checked={isSelected}
                      onChange={() => setSelectedBranch(branch.value)}
                      className="sr-only"
                    />
                    {branch.shortLabel}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}
        <div>
          <label htmlFor={fieldId("interest")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
            What are you interested in?
          </label>
          <InterestSelect
            id={fieldId("interest")}
            value={selectedInterest}
            onChange={setSelectedInterest}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("message")} className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-forest">
          Tell us a little more <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          rows={compact ? 4 : 5}
          placeholder="Your dates, the programme you are considering, and anything our doctor should know. Please do not send medical records through this form."
          className={cn(inputClass, "min-h-[7rem] py-3 leading-relaxed")}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
        />
        <FieldError state={state} name="message" />
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={fieldId("company")}>Company</label>
        <input id={fieldId("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={fieldId("consent")} className="flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-muted">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            required
            className="mt-1 h-4 w-4 shrink-0 rounded border-forest/30 accent-forest"
            aria-describedby={state.errors?.consent ? "consent-error" : undefined}
          />
          <span>
            I agree to the{" "}
            <Link href="/legal/privacy-policy" className="font-semibold text-forest underline decoration-gold">
              privacy policy
            </Link>{" "}
            and understand that this enquiry does not create a doctor-patient relationship or a booking.
          </span>
        </label>
        <FieldError state={state} name="consent" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-[0.72rem] leading-relaxed text-muted">
          We usually reply within one business day.
          <br />
          No payment is taken on this website.
        </p>
      </div>
    </form>
  );
}

function InterestSelect({
  id,
  value,
  onChange,
  className,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <input type="hidden" name="interest" value={value} />
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          className,
          "flex w-full items-center justify-between text-left",
          !value && "text-forest/45"
        )}
      >
        <span className="truncate">{value || "Select an option"}</span>
        <ChevronDown
          className={cn(
            "ml-2 h-4 w-4 shrink-0 text-forest/60 transition-transform",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute z-30 mt-2 max-h-60 w-full overflow-auto rounded-xl border border-forest/15 bg-ivory p-1.5 shadow-soft"
        >
          {interests.map((interest) => {
            const isSelected = value === interest;
            return (
              <li key={interest}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(interest);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[0.88rem] transition-colors",
                    isSelected
                      ? "bg-forest font-semibold text-ivory"
                      : "text-forest hover:bg-forest/10"
                  )}
                >
                  <span>{interest}</span>
                  {isSelected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
