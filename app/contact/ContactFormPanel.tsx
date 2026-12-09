"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent, ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  Loader2,
  MessageSquare,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui";
import { parseContactType } from "@/lib/contact";
import type { ContactType } from "@/lib/contact";
import { duration, ease } from "@/lib/motion";

type StatusType = "idle" | "loading" | "success" | "error";

const emptyForm = {
  name: "",
  email: "",
  message: "",
  auditType: "",
  templateType: "",
  budget: "",
  timeline: "",
};

const tabs: { id: ContactType; icon: LucideIcon; label: string }[] = [
  { id: "general", icon: MessageSquare, label: "General Inquiry" },
  { id: "audit", icon: FileText, label: "Audit Request" },
  { id: "template", icon: Zap, label: "Custom Template" },
];

const controlClasses =
  "peer block w-full rounded-xl border border-ink-muted/60 bg-surface-raised/40 px-4 text-ink " +
  "transition-colors placeholder:text-transparent focus:placeholder:text-ink-muted " +
  "focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/40 motion-reduce:transition-none";

const labelBase =
  "pointer-events-none absolute left-4 origin-left text-ink-muted transition-[top,font-size] " +
  "duration-200 motion-reduce:transition-none";
const labelFloated = "top-2 text-xs";
const labelResting = "top-4 text-base peer-focus:top-2 peer-focus:text-xs";

type ControlChange = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

function TextField({
  id,
  label,
  type = "text",
  value,
  placeholder,
  required,
  onChange,
}: {
  id: string;
  label: string;
  type?: "text" | "email";
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (e: ControlChange) => void;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={`${controlClasses} h-14 pb-1 pt-5`}
      />
      <label htmlFor={id} className={`${labelBase} ${value ? labelFloated : labelResting}`}>
        {label}
      </label>
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  required,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  required?: boolean;
  onChange: (e: ControlChange) => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        required={required}
        className={`${controlClasses} h-14 appearance-none pb-1 pr-11 pt-5 [&_option]:bg-surface [&_option]:text-ink`}
      >
        {children}
      </select>
      <label htmlFor={id} className={`${labelBase} ${labelFloated}`}>
        {label}
      </label>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}

function TextAreaField({
  id,
  label,
  value,
  placeholder,
  required,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  required?: boolean;
  onChange: (e: ControlChange) => void;
}) {
  return (
    <div className="relative">
      <textarea
        id={id}
        name={id}
        rows={5}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={`${controlClasses} resize-y pb-3 pt-7`}
      />
      <label htmlFor={id} className={`${labelBase} ${value ? labelFloated : labelResting}`}>
        {label}
      </label>
    </div>
  );
}

const statusStyles: Record<Exclude<StatusType, "idle">, { box: string; icon: LucideIcon }> = {
  loading: { box: "border-brand/40 bg-brand/10 text-ink", icon: Loader2 },
  success: { box: "border-automation/40 bg-automation/10 text-automation", icon: CheckCircle2 },
  error: { box: "border-danger/40 bg-danger/10 text-danger", icon: AlertCircle },
};

export default function ContactFormPanel() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [activeTab, setActiveTab] = useState<ContactType>(() => parseContactType(typeParam));
  const [seenTypeParam, setSeenTypeParam] = useState(typeParam);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<{ type: StatusType; message: string }>({
    type: "idle",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const tabButtons = useRef<Record<ContactType, HTMLButtonElement | null>>({
    general: null,
    audit: null,
    template: null,
  });

  // Same-route navigations (e.g. a CTA to /contact?type=audit) re-select the tab.
  if (typeParam !== seenTypeParam) {
    setSeenTypeParam(typeParam);
    setActiveTab(parseContactType(typeParam));
  }

  const handleChange = (e: ControlChange) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          contactType: activeTab,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      // Reset form on success
      setFormData(emptyForm);

      setStatus({
        type: "success",
        message: "Message sent successfully! We'll get back to you soon.",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Roving tabindex with arrow-key navigation (WAI-ARIA tabs pattern).
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    const id = tabs[next].id;
    setActiveTab(id);
    tabButtons.current[id]?.focus();
  };

  const activeStatus = status.type === "idle" ? null : statusStyles[status.type];

  return (
    <div className="glass rounded-2xl p-5 shadow-[0_24px_64px_-32px_rgba(10,37,64,0.55)] sm:p-6 md:p-8">
      <div
        role="tablist"
        aria-label="Type of enquiry"
        className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface-raised/50 p-1"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === activeTab;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabButtons.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`contact-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls="contact-tabpanel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`relative flex min-h-12 items-center justify-center gap-2 rounded-lg px-2 text-center text-xs font-medium leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus motion-reduce:transition-none sm:px-3 sm:text-sm ${
                selected ? "text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="contact-tab"
                  aria-hidden="true"
                  className="bg-brand-gradient absolute inset-0 rounded-lg shadow-[0_8px_24px_-10px_rgba(37,99,235,0.7)]"
                  transition={{ duration: duration.base, ease: ease.out }}
                />
              )}
              <Icon className="relative hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
              <span className="relative">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id="contact-tabpanel"
        role="tabpanel"
        aria-labelledby={`contact-tab-${activeTab}`}
        className="mt-6"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Common Fields */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <TextField
              id="name"
              label="Your Name *"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
            <TextField
              id="email"
              type="email"
              label="Email Address *"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </div>

          {/* Dynamic Fields Based on Tab */}
          {activeTab === "audit" && (
            <motion.div
              key="audit-fields"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: ease.out }}
              className="space-y-5"
            >
              <SelectField
                id="auditType"
                label="Type of Audit"
                value={formData.auditType}
                onChange={handleChange}
                required
              >
                <option value="">Select an option</option>
                <option value="single">Single Workflow Audit ($75+)</option>
                <option value="complete">Complete Workspace Audit ($250+)</option>
                <option value="enterprise">Enterprise Solution (Custom)</option>
              </SelectField>
              <TextField
                id="timeline"
                label="When do you need this by?"
                value={formData.timeline}
                onChange={handleChange}
                placeholder="e.g., Within 1 week, Flexible, etc."
              />
            </motion.div>
          )}

          {activeTab === "template" && (
            <motion.div
              key="template-fields"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: ease.out }}
              className="space-y-5"
            >
              <SelectField
                id="templateType"
                label="Template Type"
                value={formData.templateType}
                onChange={handleChange}
                required
              >
                <option value="">Select an option</option>
                <option value="startup">Startup Operations Hub</option>
                <option value="content">Content Creator Suite</option>
                <option value="freelance">Freelance Business OS</option>
                <option value="custom">Custom Template</option>
              </SelectField>
              <SelectField
                id="budget"
                label="Budget Range"
                value={formData.budget}
                onChange={handleChange}
                required
              >
                <option value="">Select budget range</option>
                <option value="50-100">$50 - $100</option>
                <option value="100-250">$100 - $250</option>
                <option value="250-500">$250 - $500</option>
                <option value="500+">$500+ (Custom Solution)</option>
              </SelectField>
            </motion.div>
          )}

          {/* Message Field */}
          <TextAreaField
            id="message"
            label={activeTab === "general" ? "How can we help you?" : "Additional Details"}
            value={formData.message}
            onChange={handleChange}
            required
            placeholder={
              activeTab === "general"
                ? "Tell us about your project or questions..."
                : "Any specific requirements or details we should know?"
            }
          />

          {/* Submit Button */}
          <div className="pt-1">
            <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 motion-safe:animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  {activeTab === "audit"
                    ? "Request Audit"
                    : activeTab === "template"
                      ? "Get Custom Quote"
                      : "Send Message"}
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </>
              )}
            </Button>

            <AnimatePresence initial={false} mode="wait">
              {activeStatus && (
                <motion.div
                  key={`${status.type}:${status.message}`}
                  role={status.type === "error" ? "alert" : "status"}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: duration.base, ease: ease.out }}
                  className={`mt-4 flex items-start gap-3 rounded-xl border p-3.5 text-sm ${activeStatus.box}`}
                >
                  <activeStatus.icon
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      status.type === "loading" ? "text-brand motion-safe:animate-spin" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span>{status.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>
    </div>
  );
}
