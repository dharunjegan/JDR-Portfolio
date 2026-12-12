import { useRef, useState } from "react";

const initialValues = { name: "", email: "", subject: "", message: "", website: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter at least two characters.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Add a short subject.";
  if (values.message.trim().length < 20) errors.message = "Please include at least 20 characters.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const lastSubmit = useRef(0);

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    if (errors[target.name]) setErrors((current) => ({ ...current, [target.name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (values.website) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus({ type: "error", message: "Please correct the highlighted fields." });
      return;
    }

    const now = Date.now();
    if (now - lastSubmit.current < 12000) {
      setStatus({ type: "error", message: "Please wait a few seconds before trying again." });
      return;
    }

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey || [serviceId, templateId, publicKey].some((value) => value.startsWith("your_"))) {
      setStatus({ type: "error", message: "Email delivery is not configured yet. Please use the direct email link beside this form." });
      return;
    }

    setStatus({ type: "sending", message: "Sending your message…" });
    lastSubmit.current = now;
    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, {
        name: values.name.trim(),
        email: values.email.trim(),
        title: values.subject.trim(),
        from_name: values.name.trim(),
        reply_to: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        to_email: "thejdr2006@gmail.com"
      }, { publicKey });
      setValues(initialValues);
      setStatus({ type: "success", message: "Message sent. Thank you—I’ll reply as soon as I can." });
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.error(`EmailJS send failed: ${JSON.stringify({ status: error?.status, text: error?.text || error?.message })}`);
      }
      setStatus({ type: "error", message: "The message could not be sent. Your text is still here; please retry or use direct email." });
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? "has-error" : ""}`}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      {name === "message" ? (
        <textarea id={`contact-${name}`} name={name} rows="6" value={values[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `contact-${name}-error` : undefined} {...props} />
      ) : (
        <input id={`contact-${name}`} name={name} value={values[name]} onChange={handleChange} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `contact-${name}-error` : undefined} {...props} />
      )}
      {errors[name] && <span id={`contact-${name}-error`} className="field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        {field("name", "Name", { autoComplete: "name", placeholder: "Your name" })}
        {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
      </div>
      {field("subject", "Subject", { autoComplete: "off", placeholder: "What would you like to discuss?" })}
      {field("message", "Message", { placeholder: "Tell me about the role, project or idea." })}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex="-1" autoComplete="off" value={values.website} onChange={handleChange} />
      </div>
      <button className="button button--yellow submit-button" type="submit" disabled={status.type === "sending"}>
        {status.type === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className={`form-status form-status--${status.type}`} aria-live="polite">{status.message}</p>
    </form>
  );
}
