import { useState, type FC, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

import { submitRegistration } from "@/lib/registration.functions";
import {
  ORGANIZATION_TYPE_OPTIONS,
  VERTICAL_OPTIONS,
  registrationSchema,
  type RegistrationInput,
} from "@/lib/registration-schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EMPTY_FORM: RegistrationInput = {
  name: "",
  organizationName: "",
  organizationType: "" as RegistrationInput["organizationType"],
  vertical: "" as RegistrationInput["vertical"],
  phone: "",
  email: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3.5 text-base text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition";

const selectTriggerClass =
  "mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3.5 h-auto text-base shadow-none data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet transition";

type Errors = Partial<Record<keyof RegistrationInput, string>>;

export function RegistrationForm() {
  const [form, setForm] = useState<RegistrationInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function setField<K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsed = registrationSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof RegistrationInput;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      await submitRegistration({ data: parsed.data });
      setStatus("success");
      setForm(EMPTY_FORM);
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card-premium p-10 sm:p-14 flex flex-col items-center gap-4 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-ink">Registration received</h3>
        <p className="text-muted-foreground text-lg max-w-md">
          Thanks for registering interest in AI Literacy Conclave 2027 — our team will be in touch shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-primary hover:underline"
        >
          Submit another registration
        </button>
      </div>
    );
  }

  return (
    <form className="card-premium p-8 sm:p-12 space-y-7  " onSubmit={handleSubmit} noValidate>
      <div className="grid sm:grid-cols-2 gap-6">
        <TextField
          label="Name"
          placeholder="Jane Doe"
          value={form.name}
          onChange={(v) => setField("name", v)}
          error={errors.name}
        />
        <TextField
          label="Organization Name"
          placeholder="Your institution or company"
          value={form.organizationName}
          onChange={(v) => setField("organizationName", v)}
          error={errors.organizationName}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <SelectField
          label="Type of Organization"
          placeholder="Select type"
          value={form.organizationType}
          onChange={(v) => setField("organizationType", v as RegistrationInput["organizationType"])}
          options={ORGANIZATION_TYPE_OPTIONS}
          error={errors.organizationType}
        />
        <SelectField
          label="Signature Vertical"
          placeholder="Select a vertical"
          value={form.vertical}
          onChange={(v) => setField("vertical", v as RegistrationInput["vertical"])}
          options={VERTICAL_OPTIONS}
          error={errors.vertical}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <TextField
          label="Contact No."
          placeholder="+91 00000 00000"
          type="tel"
          value={form.phone}
          onChange={(v) => setField("phone", v)}
          error={errors.phone}
        />
        <TextField
          label="Email Id"
          placeholder="you@company.com"
          type="email"
          value={form.email}
          onChange={(v) => setField("email", v)}
          error={errors.email}
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <p>
            Something went wrong sending your registration. Please try again, or email us directly at{" "}
            <a href="mailto:info@ailiteracyconclave.com" className="font-semibold underline">
              info@ailiteracyconclave.com
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-hero btn-hero-hover w-full py-4 text-base"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
          </>
        ) : (
          "Register Now"
        )}
      </button>
    </form>
  );
}

const TextField: FC<{
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}> = ({ label, placeholder, type = "text", value, onChange, error }) => (
  <div>
    <label className="text-sm font-semibold text-ink">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`${inputClass} ${error ? "border-destructive/50 focus:ring-destructive/40" : ""}`}
    />
    {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
  </div>
);

const SelectField: FC<{
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  error?: string;
}> = ({ label, placeholder, value, onChange, options, error }) => (
  <div>
    <label className="text-sm font-semibold text-ink">{label}</label>
    <Select value={value || undefined} onValueChange={onChange}>
      <SelectTrigger
        className={`${selectTriggerClass} ${error ? "border-destructive/50 focus:ring-destructive/40" : ""}`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt} className="text-base py-2.5">
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    {error && <p className="mt-1.5 text-sm text-destructive">{error}</p>}
  </div>
);
