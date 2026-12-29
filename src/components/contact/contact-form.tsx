import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  isWeb3FormsConfigured,
  submitContactForm,
  type ContactSubmissionPayload,
} from "@/lib/web3forms";

interface FormErrors {
  name?: string | undefined;
  email?: string | undefined;
  projectType?: string | undefined;
  message?: string | undefined;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({
  projectTypes,
  selectedService,
  fallbackEmail,
}: {
  projectTypes: readonly string[];
  selectedService?: string;
  fallbackEmail?: string;
}) {
  const configured = isWeb3FormsConfigured();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactSubmissionPayload>({
    name: "",
    email: "",
    phone: "",
    projectType:
      selectedService && projectTypes.includes(selectedService)
        ? selectedService
        : (projectTypes[0] ?? "Logo Design"),
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (selectedService && projectTypes.includes(selectedService)) {
      setValues((prev) => ({ ...prev, projectType: selectedService }));
    }
  }, [selectedService, projectTypes]);

  function validate(data: ContactSubmissionPayload): FormErrors {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!data.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.projectType.trim()) {
      next.projectType = "Please select a project type.";
    }
    if (!data.message.trim()) {
      next.message = "Please share a brief description of your project.";
    } else if (data.message.trim().length < 10) {
      next.message = "Please provide a little more detail (at least 10 characters).";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField =
        formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
      firstInvalidField?.focus();
      return;
    }

    setSubmitting(true);
    const result = await submitContactForm({
      name: values.name.trim(),
      email: values.email.trim(),
      ...(values.phone?.trim() ? { phone: values.phone.trim() } : {}),
      projectType: values.projectType.trim(),
      message: values.message.trim(),
    });
    setSubmitting(false);

    if (result.ok) {
      setStatus({ type: "success", text: result.message });
      setValues({
        name: "",
        email: "",
        phone: "",
        projectType: projectTypes[0] ?? "Logo Design",
        message: "",
      });
      setErrors({});
    } else {
      setStatus({ type: "error", text: result.message });
    }
  }

  if (!configured) {
    return (
      <div className="border-t border-border pt-8" role="status">
        <p className="font-display text-xl tracking-tight text-foreground">
          Direct inquiry form awaiting activation
        </p>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
          Online form delivery is currently being connected. In the meantime, you can reach out
          directly via email or any of the active channels listed alongside.
        </p>
        {fallbackEmail?.trim() && (
          <div className="mt-6">
            <Button asChild>
              <a href={`mailto:${fallbackEmail.trim()}`}>
                Email {fallbackEmail.trim()} <span aria-hidden="true">↗</span>
              </a>
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <Label htmlFor="contact-name" className="eyebrow text-muted-foreground">
            Your Name *
          </Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="e.g. Sarah Ahmed"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`h-12 rounded-none border-0 border-b bg-transparent px-0 shadow-none focus-visible:ring-0 ${
              errors.name
                ? "border-destructive focus-visible:border-destructive"
                : "border-input focus-visible:border-primary"
            }`}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
              role="alert"
            >
              <span aria-hidden="true">!</span>
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="contact-email" className="eyebrow text-muted-foreground">
            Email Address *
          </Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`h-12 rounded-none border-0 border-b bg-transparent px-0 shadow-none focus-visible:ring-0 ${
              errors.email
                ? "border-destructive focus-visible:border-destructive"
                : "border-input focus-visible:border-primary"
            }`}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
              role="alert"
            >
              <span aria-hidden="true">!</span>
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2.5">
          <Label htmlFor="contact-project-type" className="eyebrow text-muted-foreground">
            Project Type *
          </Label>
          <select
            id="contact-project-type"
            name="projectType"
            required
            value={values.projectType}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? "contact-type-error" : undefined}
            className="h-12 w-full rounded-none border-0 border-b border-input bg-transparent px-0 text-sm text-foreground outline-none transition-colors focus:border-primary"
            onChange={(e) => {
              setValues((prev) => ({ ...prev, projectType: e.target.value }));
              if (errors.projectType) setErrors((prev) => ({ ...prev, projectType: undefined }));
            }}
          >
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-background text-foreground">
                {type}
              </option>
            ))}
            <option value="Other" className="bg-background text-foreground">
              Other / Custom Inquiry
            </option>
          </select>
          {errors.projectType && (
            <p
              id="contact-type-error"
              className="flex items-center gap-1.5 text-xs font-medium text-destructive"
              role="alert"
            >
              <span aria-hidden="true">!</span>
              <span>{errors.projectType}</span>
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          <Label htmlFor="contact-phone" className="eyebrow text-muted-foreground">
            Phone / WhatsApp (Optional)
          </Label>
          <Input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+20 100 000 0000"
            value={values.phone ?? ""}
            className="h-12 rounded-none border-0 border-b border-input bg-transparent px-0 shadow-none focus-visible:border-primary focus-visible:ring-0"
            onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <Label htmlFor="contact-message" className="eyebrow text-muted-foreground">
          Project Details *
        </Label>
        <Textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell me about your brand, deliverables, and estimated timeline..."
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`min-h-30 resize-y rounded-none border-0 border-b bg-transparent px-0 shadow-none focus-visible:ring-0 ${
            errors.message
              ? "border-destructive focus-visible:border-destructive"
              : "border-input focus-visible:border-primary"
          }`}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="flex items-center gap-1.5 text-xs font-medium text-destructive"
            role="alert"
          >
            <span aria-hidden="true">!</span>
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`border-l-2 py-3 pl-4 text-sm ${
            status.type === "success"
              ? "border-primary bg-secondary text-foreground"
              : "border-destructive bg-secondary text-destructive"
          }`}
        >
          {status.text}
        </div>
      )}

      <div className="pt-2">
        <Button type="submit" disabled={submitting} className="min-h-11 px-8">
          {submitting ? "Sending Inquiry..." : "Send Project Inquiry"}
        </Button>
      </div>
    </form>
  );
}
