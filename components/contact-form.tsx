"use client";

import { startTransition, useState } from "react";

import { contactEmail, type ContactFormState } from "@/content/site";

type ContactField = keyof ContactFormState;
type FormErrors = Partial<Record<ContactField, string>>;

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  company: "",
  projectBrief: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: ContactFormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please share your name.";
  }

  if (!values.email.trim()) {
    errors.email = "We need an email to reply.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please use a valid email address.";
  }

  if (!values.company.trim()) {
    errors.company = "Tell us the company or team name.";
  }

  if (!values.projectBrief.trim()) {
    errors.projectBrief = "Add a short idea or project brief.";
  } else if (values.projectBrief.trim().length < 24) {
    errors.projectBrief = "A bit more detail helps. Aim for one or two clear sentences.";
  }

  return errors;
}

function buildMailtoUrl(values: ContactFormState) {
  const subjectBase = values.company.trim()
    ? `Project inquiry - ${values.company.trim()}`
    : "Project inquiry";

  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Company: ${values.company.trim()}`,
    "",
    "Idea / project brief:",
    values.projectBrief.trim(),
  ];

  const searchParams = new URLSearchParams({
    subject: subjectBase,
    body: lines.join("\n"),
  });

  return `mailto:${contactEmail}?${searchParams.toString()}`;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: undefined,
      }));
    }

    if (submitted) {
      setSubmitted(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    const mailtoUrl = buildMailtoUrl(values);

    startTransition(() => {
      setSubmitted(true);
    });

    window.location.href = mailtoUrl;
  }

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField
          error={errors.name}
          label="Name"
          name="name"
          onChange={(value) => updateField("name", value)}
          placeholder="Your name"
          type="text"
          value={values.name}
        />
        <FormField
          error={errors.email}
          label="Email"
          name="email"
          onChange={(value) => updateField("email", value)}
          placeholder="you@company.com"
          type="email"
          value={values.email}
        />
      </div>

      <FormField
        error={errors.company}
        label="Company"
        name="company"
        onChange={(value) => updateField("company", value)}
        placeholder="Company or team"
        type="text"
        value={values.company}
      />

      <FormField
        error={errors.projectBrief}
        label="The idea"
        name="projectBrief"
        onChange={(value) => updateField("projectBrief", value)}
        placeholder="What is the idea, who is it for, and what should exist when we're done?"
        rows={6}
        textarea
        value={values.projectBrief}
      />

      <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            className="solid-button inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium tracking-[0.04em]"
            type="submit"
          >
            Send the idea
          </button>
          <p className="text-sm text-[var(--color-mist)]">
            Or write directly to{" "}
            <a
              className="text-[var(--color-bone)] underline decoration-[var(--color-border)] underline-offset-4 hover:text-[var(--color-accent-strong)]"
              href={`mailto:${contactEmail}`}
            >
              {contactEmail}
            </a>
          </p>
        </div>

        <p className="text-sm text-[var(--color-mist)]">
          The form opens your email client with a prepared project brief. If
          nothing opens, send your idea directly to {contactEmail}.
        </p>

        {submitted ? (
          <p className="rounded-2xl border border-[var(--color-border)] bg-white/4 px-4 py-3 text-sm text-[var(--color-bone)]">
            Your message draft should be opening now. If not, email us directly
            and we will take the product from there.
          </p>
        ) : null}
      </div>
    </form>
  );
}

type SharedFieldProps = {
  error?: string;
  label: string;
  name: string;
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
};

type TextFieldProps = SharedFieldProps & {
  rows?: never;
  textarea?: false;
  type: React.HTMLInputTypeAttribute;
};

type TextareaFieldProps = SharedFieldProps & {
  rows: number;
  textarea: true;
  type?: never;
};

function FormField(props: TextFieldProps | TextareaFieldProps) {
  const { error, label, name, onChange, placeholder, value } = props;
  const errorId = error ? `${name}-error` : undefined;

  return (
    <div className="space-y-2">
      <label className="surface-label block text-[0.78rem]" htmlFor={name}>
        {label}
      </label>
      <div
        className="field-shell rounded-[1.6rem] px-4 py-3"
        data-invalid={Boolean(error)}
      >
        {props.textarea ? (
          <textarea
            aria-describedby={errorId}
            aria-invalid={Boolean(error)}
            className="field-input min-h-36"
            id={name}
            name={name}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            rows={props.rows}
            value={value}
          />
        ) : (
          <input
            aria-describedby={errorId}
            aria-invalid={Boolean(error)}
            className="field-input min-h-10"
            id={name}
            inputMode={props.type === "email" ? "email" : undefined}
            name={name}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            type={props.type}
            value={value}
          />
        )}
      </div>
      {error ? (
        <p className="text-sm text-[#f2b3b3]" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
