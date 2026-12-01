import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import { buttonPrimary } from "../ui/styles";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-md border border-[#3a414d] bg-canvas px-3 py-2.5 text-ink placeholder:text-[#6b7280] focus:border-accentSoft";

export default function ContactForm() {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus("sending");
    emailjs
      .sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, formRef.current, EMAILJS_CONFIG.publicKey)
      .then(() => {
        setStatus("success");
        formRef.current?.reset();
      })
      .catch(() => setStatus("error"));
  };

  return (
    <div>
      <h3 className="font-heading text-xl font-bold text-ink">{t.contact.formTitle}</h3>
      <form ref={formRef} onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
              {t.contact.name}
            </label>
            <input id="contact-name" type="text" name="name" required autoComplete="name" className={fieldClass} />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
              {t.contact.email}
            </label>
            <input id="contact-email" type="email" name="email" required autoComplete="email" className={fieldClass} />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-ink">
            {t.contact.message}
          </label>
          <textarea id="contact-message" name="message" required rows={5} className={fieldClass} />
        </div>
        <button type="submit" disabled={status === "sending"} className={`${buttonPrimary} disabled:opacity-60`}>
          {status === "sending" ? t.contact.sending : t.contact.send}
        </button>
        <p role="status" aria-live="polite" className="min-h-6 text-sm">
          {status === "success" && <span className="text-success">{t.contact.success}</span>}
          {status === "error" && <span className="text-accentSoft">{t.contact.error}</span>}
        </p>
      </form>
    </div>
  );
}
