"use client";

import { FormEvent } from "react";
import {
  FiArrowUpRight,
} from "react-icons/fi";
import Reveal from "@/_components/effects/Reveal";
import Header from "@/_components/headers/Header";
import { APPDATA } from "@/_data/APPDATA";
import ContactVisual from "@/_components/sections/ContactVisual";










export default function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const organisation = String(form.get("organisation") || "Not provided");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "Not provided");
    const brief = String(form.get("brief") || "");
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganisation: ${organisation}\nEmail: ${email}\nPhone: ${phone}\n\nProject brief:\n${brief}`
    );
    window.location.href = `mailto:info@charmteq.com?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <Header />
      <main className="fabrication-page contact-page">
        <section className="contact-hero fab-wrap">
          <div className="fab-breadcrumb">
            <a href="/">HOME</a><span>/</span><span>CONTACT</span>
          </div>
          <Reveal>
            <h1>Tell us the problem. We’ll<br className="contact-title-break" /> build the solution.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="contact-intro">
              Send the constraint, the operating environment and the duty cycle.
              We’ll come back with an approach, a build route and a realistic timeline.
            </p>
          </Reveal>
        </section>

        <section className="contact-content">
          <div className="fab-wrap contact-layout">
            <Reveal className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>YOUR NAME</span>
                  <input name="name" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>ORGANISATION</span>
                  <input name="organisation" type="text" autoComplete="organization" />
                  <small>Optional — helps us understand the operating context.</small>
                </label>
                <label>
                  <span>EMAIL</span>
                  <input name="email" type="email" autoComplete="email" required />
                </label>
                <label>
                  <span>PHONE</span>
                  <input name="phone" type="tel" autoComplete="tel" />
                  <small>Optional.</small>
                </label>
                <label>
                  <span>WHAT DO YOU NEED BUILT?</span>
                  <textarea name="brief" rows={4} required />
                  <small>The problem, the environment it operates in, and any constraints you already know.</small>
                </label>
                <button className="contact-submit" type="submit">SEND ENQUIRY <FiArrowUpRight /></button>
              </form>
            </Reveal>

            <Reveal className="contact-details" delay={0.12}>
              <div className="contact-detail">
                <h2>COMPANY</h2>
                <p>{APPDATA.name}</p>
              </div>
              <div className="contact-detail">
                <h2>ADDRESS</h2>
                <p>{APPDATA.address}</p>
              </div>
              <div className="contact-detail">
                <h2>TELEPHONE</h2>
                <p>
                  {APPDATA.phone}
                </p>
              </div>
              <div className="contact-detail">
                <h2>EMAIL</h2>
                <p><a href="mailto:info@charmteq.com">info@charmteq.com</a></p>
              </div>
              <div className="contact-detail contact-promise">
                <h2>INDUSTRIAL PROMISE</h2>
                <p>
                  “We are committed to using engineering, innovation and technology
                  to solve practical problems, create employment, develop young innovators,
                  and contribute to Zimbabwe’s industrial growth.”
                </p>
              </div>
              <ContactVisual />
            </Reveal>
          </div>
        </section>
      </main>



    </>
  );
}
