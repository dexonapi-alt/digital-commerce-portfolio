import { useState, type FormEvent } from "react";
import { Check, Copy, Send } from "lucide-react";
import { owner } from "@/lib/portfolio";
import { Reveal } from "./Reveal";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      <a
        href={`mailto:${owner.email}`}
        className="inline-flex items-center gap-2.5 text-sm text-foreground transition-opacity hover:opacity-75"
      >
        <img src="/assets/social/gmail.svg" alt="" className="size-4 shrink-0" />
        <span>{owner.email}</span>
      </a>
      <a
        href={owner.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <img src="/assets/social/github.svg" alt="" className="size-4 shrink-0" />
        <span>GitHub ↗</span>
      </a>
      <a
        href={owner.linkedin}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <img src="/assets/social/linkedin.svg" alt="" className="size-4 shrink-0" />
        <span>LinkedIn ↗</span>
      </a>
    </div>
  );
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<{
    subjectText: string;
    bodyText: string;
    gmailUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);

    const subjectText = subject.trim() || `Project inquiry from ${trimmedName}`;
    const bodyText = `Hi Dexon,\n\n${trimmedMessage}\n\n—\nFrom: ${trimmedName}\nReply-to: ${trimmedEmail}`;

    const mailtoUrl = `mailto:${owner.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(owner.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    setPrepared({ subjectText, bodyText, gmailUrl });
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (prepared) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
        <p className="eyebrow">Ready to send</p>
        <h3 className="mt-3 font-display text-3xl text-foreground">
          Your email draft is prepared.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Your default mail app should open with your message addressed to{" "}
          <span className="font-medium text-foreground">{owner.email}</span>. If you prefer webmail,
          open it directly in Gmail below.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={prepared.gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            <img src="/assets/social/gmail.svg" alt="" className="size-4 shrink-0" />
            <span>Open in Gmail ↗</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setPrepared(null);
              setName("");
              setEmail("");
              setSubject("");
              setMessage("");
            }}
            className="inline-flex rounded-full border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
          >
            Write another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-medium text-foreground">
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-medium text-foreground">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-subject" className="block text-xs font-medium text-foreground">
          What are we building?
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Storefront, internal tool, or workflow integration"
          className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me a little about your project, timeline, or what isn't syncing properly right now."
          className="mt-2 w-full resize-y rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-4 text-xs font-medium text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          <Send className="size-3.5" />
          <span>Send message</span>
        </button>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          <span>{copied ? "Email copied" : `Copy ${owner.email}`}</span>
        </button>
      </div>
    </form>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 md:py-36 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <Reveal>
          <p className="eyebrow">08 — Contact</p>
          <h2 className="mt-4 font-display text-5xl leading-[0.98] tracking-tight text-foreground md:text-7xl">
            Send a note, <em className="text-muted-foreground">straight to my inbox.</em>
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
