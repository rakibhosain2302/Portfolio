"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { PiTargetBold } from "react-icons/pi";
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiArrowUpRight, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import AuroraText from "./GradientText/AuroraText";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { fadeInUp, fadeInLeft, fadeInRight } from "../utils/animationVariants";
import { sendContactMessage } from "../app/actions/contact";

import "../styles/Contact.css";

const EMAIL = "rakibhosain.webdev@gmail.com";

const contactItems = [
  {
    Icon: FiMail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    accent: "#6366f1",
  },
  {
    Icon: FiPhone,
    label: "Phone",
    value: "+88 01648306577",
    href: "tel:+8801648306577",
    accent: "#10b981",
  },
  {
    Icon: FiMapPin,
    label: "Location",
    value: "Hajj Camp, Airport, Dhaka, Bangladesh",
    accent: "#f43f5e",
  },
];

const Contact = () => {
  const { ref, isInView } = useScrollAnimation();
  const state = isInView ? "visible" : "hidden";

  // Server Action (src/app/actions/contact.js) emails the message via Resend.
  // On an error it hands the typed values back, so nothing has to be retyped.
  const [form, formAction, pending] = useActionState(sendContactMessage, { status: "idle", values: {} });
  const values = form.values || {};
  const errors = form.fieldErrors || {};
  const fieldError = (name) =>
    errors[name] ? (
      <span className="contact-field__error" id={`contact-${name}-error`}>
        {errors[name]}
      </span>
    ) : null;
  const errorProps = (name) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `contact-${name}-error` } : {};

  return (
    <section className="contact-section" ref={ref} aria-labelledby="contact-heading">
      <div className="container">
        {/* Header */}
        <motion.div className="text-center" initial="hidden" animate={state} variants={fadeInUp}>
          <h2 className="header-title mb-4">
            <PiTargetBold className="me-2 pop-up-icon" size={20} aria-hidden="true" />
            Get in Touch
          </h2>
          <h2 id="contact-heading" className="contact-title head-text">
            Let&apos;s <AuroraText>Work Together</AuroraText>
          </h2>
          <p className="contact-intro p-text">
            Have a project in mind or just want to say hello? Drop me a message and let&apos;s turn
            your idea into a reliable, high-quality digital product.
          </p>
        </motion.div>

        <div className="row g-4 align-items-stretch">
          {/* Info panel */}
          <motion.div
            className="col-12 col-lg-5"
            initial="hidden"
            animate={state}
            variants={fadeInLeft}
          >
            <aside className="contact-panel">
              <h3 className="contact-panel__title">Contact Information</h3>
              <p className="contact-panel__text">
                Prefer to reach out directly? Use any of the channels below &mdash; I&apos;d love
                to hear about your project.
              </p>

              <ul className="contact-list">
                {contactItems.map(({ Icon, label, value, href, accent }) => {
                  const content = (
                    <>
                      <span className="contact-list__icon" style={{ "--accent": accent }}>
                        <Icon className={label === "Email" ? "mail-icon" : undefined} aria-hidden="true" />
                      </span>
                      <span className="contact-list__body">
                        <span className="contact-list__label">{label}</span>
                        <span className="contact-list__value">{value}</span>
                      </span>
                      {href && <FiArrowUpRight className="contact-list__arrow" aria-hidden="true" />}
                    </>
                  );

                  return (
                    <li key={label}>
                      {href ? (
                        <a className="contact-list__item" href={href}>{content}</a>
                      ) : (
                        <div className="contact-list__item">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="contact-panel__footer">
                <span className="contact-panel__footer-label">Find me online</span>
                <a
                  className="contact-social"
                  href="https://github.com/rakibhosain2302"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <FiGithub className="gh-icon" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </aside>
          </motion.div>

          {/* Form */}
          <motion.div
            className="col-12 col-lg-7"
            initial="hidden"
            animate={state}
            variants={fadeInRight}
          >
            <form className="contact-form" action={formAction}>
              <h3 className="contact-form__title">Send a Message</h3>
              <p className="contact-form__text">Fill in the form and I&apos;ll get back to you as soon as possible.</p>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label className="contact-field">
                    <span className="contact-field__label">Full Name</span>
                    <input type="text" name="name" placeholder="Your full name" autoComplete="name" required maxLength={100} defaultValue={values.name} {...errorProps("name")} />
                    {fieldError("name")}
                  </label>
                </div>
                <div className="col-12 col-md-6">
                  <label className="contact-field">
                    <span className="contact-field__label">Email Address</span>
                    <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required maxLength={200} defaultValue={values.email} {...errorProps("email")} />
                    {fieldError("email")}
                  </label>
                </div>
                <div className="col-12">
                  <label className="contact-field">
                    <span className="contact-field__label">Subject</span>
                    <input type="text" name="subject" placeholder="Project enquiry" maxLength={150} defaultValue={values.subject} {...errorProps("subject")} />
                    {fieldError("subject")}
                  </label>
                </div>
                <div className="col-12">
                  <label className="contact-field">
                    <span className="contact-field__label">Message</span>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me a little about your project, goals and timeline..."
                      required
                      minLength={10}
                      maxLength={5000}
                      defaultValue={values.message}
                      {...errorProps("message")}
                    />
                    {fieldError("message")}
                  </label>
                </div>
              </div>

              {/* Honeypot: hidden from people, bots fill it in */}
              <input
                type="text"
                name="company"
                className="contact-form__hp"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="contact-form__actions">
                <button className="contact-submit" type="submit" disabled={pending}>
                  {pending ? "Sending..." : "Send Message"}
                  <FiSend aria-hidden="true" />
                </button>
                <span className="contact-form__note">I usually reply within 24 hours.</span>
              </div>

              <p
                className={`contact-form__status${form.status === "success" ? " is-success" : ""}${form.status === "error" ? " is-error" : ""}`}
                role="status"
                aria-live="polite"
              >
                {form.status === "success" && <FiCheckCircle aria-hidden="true" />}
                {form.status === "error" && <FiAlertCircle aria-hidden="true" />}
                {form.message}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
