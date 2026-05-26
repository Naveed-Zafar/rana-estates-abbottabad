"use client";

import { type FormEvent, useEffect, useState } from "react";
import { galleryImages, propertyImages, siteConfig } from "@/lib/site-data";
import {
  languageOptions,
  translations,
  type LanguageCode,
  type Translation
} from "@/lib/translations";

const heroImage =
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=90";

function createWhatsAppHref(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function SectionHeader({
  eyebrow,
  title,
  copy
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#a27d2d]">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-semibold text-[#071527] sm:text-4xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
          {copy}
        </p>
      ) : null}
    </div>
  );
}

function WhatsAppLink({
  children,
  message,
  className = ""
}: {
  children: React.ReactNode;
  message: string;
  className?: string;
}) {
  return (
    <a
      href={createWhatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-[#c8a24a] px-5 py-3 text-sm font-semibold text-[#071527] transition hover:-translate-y-0.5 hover:bg-[#ead9a2] ${className}`}
    >
      {children}
    </a>
  );
}

function LanguageSwitcher({
  language,
  setLanguage,
  copy
}: {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  copy: Translation;
}) {
  return (
    <label className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white/78">
      <span>{copy.languageName}</span>
      <select
        aria-label="Select language"
        value={language}
        onChange={(event) => setLanguage(event.target.value as LanguageCode)}
        className="bg-transparent text-[#ead9a2] outline-none"
      >
        {languageOptions.map((option) => (
          <option key={option.code} value={option.code} className="text-[#071527]">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const copy = translations[language];
  const textAlign = copy.dir === "rtl" ? "text-right" : "text-left";
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    propertyType: copy.contact.form.propertyTypes[0],
    message: ""
  });

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("rana-estates-language");

    if (savedLanguage && savedLanguage in translations) {
      setLanguage(savedLanguage as LanguageCode);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("rana-estates-language", language);
    document.documentElement.dir = copy.dir;
    document.documentElement.lang = language === "en" ? "en" : "ur";
  }, [copy.dir, language]);

  useEffect(() => {
    setFormValues((current) => ({
      ...current,
      propertyType: copy.contact.form.propertyTypes.includes(current.propertyType)
        ? current.propertyType
        : copy.contact.form.propertyTypes[0]
    }));
  }, [copy.contact.form.propertyTypes]);

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = copy.whatsappMessages.form({
      name: formValues.name || copy.contact.form.namePlaceholder,
      phone: formValues.phone || copy.contact.form.phonePlaceholder,
      propertyType: formValues.propertyType,
      message: formValues.message || copy.contact.form.messagePlaceholder
    });

    window.open(createWhatsAppHref(message), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7]" dir={copy.dir}>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#071527]/90 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:flex-nowrap lg:px-8">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-[#c8a24a]/70 bg-white/10 text-lg font-semibold text-[#ead9a2]">
              {copy.brand.logoMark}
            </span>
            <span>
              <span className="block text-base font-semibold tracking-wide">
                {copy.brand.name}
              </span>
              <span className="block text-xs text-white/60">
                {copy.brand.city}, {copy.brand.country}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {copy.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/78 transition hover:text-[#ead9a2]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher
              language={language}
              setLanguage={setLanguage}
              copy={copy}
            />
            <WhatsAppLink
              message={copy.whatsappMessages.general}
              className="hidden px-4 py-2.5 md:inline-flex"
            >
              {copy.common.whatsapp}
            </WhatsAppLink>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-5 overflow-x-auto border-t border-white/10 px-5 py-3 lg:hidden">
          {copy.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 text-xs font-semibold text-white/72 transition hover:text-[#ead9a2]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section
        id="home"
        className="relative isolate flex min-h-[92vh] items-end overflow-hidden text-white"
      >
        <img
          src={heroImage}
          alt={copy.hero.imageAlt}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#071527]/55 via-[#071527]/62 to-[#071527]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#071527] to-transparent" />

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-14 pt-44 sm:pb-20 lg:grid-cols-[1.1fr_0.7fr] lg:px-8 lg:pt-32">
          <div className={textAlign}>
            <p className="mb-5 inline-flex rounded-full border border-[#c8a24a]/50 bg-white/10 px-4 py-2 text-sm font-medium text-[#ead9a2] backdrop-blur">
              {copy.hero.eyebrow}
            </p>
            <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              {copy.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              {copy.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#properties"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#071527] transition hover:-translate-y-0.5 hover:bg-[#f7f1e7]"
              >
                {copy.common.viewProperties}
              </a>
              <WhatsAppLink message={copy.whatsappMessages.general}>
                {copy.common.contactOnWhatsApp}
              </WhatsAppLink>
            </div>
          </div>

          <div className={`luxury-shadow self-end rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur-xl ${textAlign}`}>
            <p className="text-sm uppercase tracking-[0.24em] text-[#ead9a2]">
              {copy.hero.ownerEyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-semibold">{copy.brand.owner}</h2>
            <p className="mt-4 leading-7 text-white/72">{copy.hero.ownerCopy}</p>
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="text-3xl font-semibold text-[#ead9a2]">6+</p>
                <p className="text-sm text-white/65">{copy.hero.propertyTypes}</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-[#ead9a2]">11</p>
                <p className="text-sm text-white/65">{copy.hero.localAreas}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-pad bg-[#fbfaf7]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[#071527] p-3 luxury-shadow">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85"
              alt={copy.about.imageAlt}
              className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className={`flex flex-col justify-center ${textAlign}`}>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#a27d2d]">
              {copy.about.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#071527]">
              {copy.about.title}
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate-600">
              {copy.about.copy}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {copy.about.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#ead9a2]/70 bg-white p-5 text-[#071527] shadow-sm"
                >
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-pad bg-[#071527] text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow={copy.services.eyebrow}
            title={copy.services.title}
            copy={copy.services.copy}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.services.items.map((service, index) => (
              <article
                key={service}
                className={`group rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:border-[#c8a24a]/70 hover:bg-white/[0.09] ${textAlign}`}
              >
                <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-[#c8a24a] text-lg font-semibold text-[#071527]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-xl font-semibold">{service}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {copy.services.itemCopy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="section-pad bg-[#f7f1e7]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow={copy.properties.eyebrow}
            title={copy.properties.title}
            copy={copy.properties.copy}
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {copy.properties.items.map((property, index) => (
              <article
                key={property.title}
                className="group overflow-hidden rounded-[1.75rem] bg-white luxury-shadow transition hover:-translate-y-1"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={propertyImages[index]}
                    alt={property.title}
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#071527]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ead9a2]">
                    {copy.common.priceOnCall}
                  </span>
                </div>
                <div className={`p-6 ${textAlign}`}>
                  <p className="text-sm font-semibold text-[#a27d2d]">
                    {property.location}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-[#071527]">
                    {property.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between gap-4 border-y border-slate-100 py-4 text-sm text-slate-600">
                    <span>{copy.common.area}</span>
                    <strong className="text-[#12382f]">{property.area}</strong>
                  </div>
                  <p className="mt-4 min-h-20 text-sm leading-7 text-slate-600">
                    {property.description}
                  </p>
                  <WhatsAppLink
                    message={copy.whatsappMessages.property(property.title)}
                    className="mt-6 w-full"
                  >
                    {copy.common.whatsappInquiry}
                  </WhatsAppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow={copy.reasons.eyebrow}
            title={copy.reasons.title}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {copy.reasons.items.map((reason) => (
              <div
                key={reason}
                className={`rounded-3xl border border-[#ead9a2]/80 bg-[#fbfaf7] p-6 transition hover:-translate-y-1 hover:border-[#c8a24a] ${textAlign}`}
              >
                <span className="mb-5 block h-1 w-12 rounded-full bg-[#c8a24a]" />
                <h3 className="text-xl font-semibold text-[#071527]">
                  {reason}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="section-pad bg-[#12382f] text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div className={textAlign}>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#ead9a2]">
                {copy.areas.eyebrow}
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight">
                {copy.areas.title}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.areas.items.map((area) => (
                <div
                  key={area}
                  className={`rounded-2xl border border-white/12 bg-white/[0.07] px-5 py-4 text-sm font-medium text-white/86 ${textAlign}`}
                >
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="section-pad bg-[#fbfaf7]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeader
            eyebrow={copy.gallery.eyebrow}
            title={copy.gallery.title}
          />
          <div className="mt-12 grid auto-rows-[220px] gap-5 md:grid-cols-4">
            {galleryImages.map((image, index) => (
              <div
                key={image}
                className={`overflow-hidden rounded-3xl luxury-shadow ${
                  index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`${copy.gallery.imageAlt} ${index + 1}`}
                  className="size-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad bg-[#071527] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className={textAlign}>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#ead9a2]">
              {copy.contact.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">
              {copy.contact.title}
            </h2>
            <p className="mt-5 leading-8 text-white/70">{copy.contact.copy}</p>
            <WhatsAppLink
              message={copy.whatsappMessages.general}
              className="mt-7"
            >
              {copy.common.contactOnWhatsApp}
            </WhatsAppLink>
            <div className="mt-8 space-y-4 text-sm">
              {[
                [copy.contact.details.name, copy.brand.owner],
                [copy.contact.details.phone, copy.brand.phoneDisplay],
                [copy.contact.details.email, copy.brand.email],
                [copy.contact.details.office, copy.brand.officeAddress]
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <p className="text-white/45">{label}</p>
                  <p className="mt-1 font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid min-h-56 place-items-center rounded-3xl border border-[#c8a24a]/35 bg-[#102842] p-6 text-center">
              <div>
                <p className="text-lg font-semibold text-[#ead9a2]">
                  {copy.contact.mapTitle}
                </p>
                <p className="mt-2 text-sm text-white/60">
                  {copy.contact.mapCopy}
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className={`rounded-[2rem] bg-white p-6 text-[#071527] luxury-shadow sm:p-8 ${textAlign}`}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold">{copy.contact.form.name}</span>
                <input
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#c8a24a]"
                  placeholder={copy.contact.form.namePlaceholder}
                  type="text"
                  value={formValues.name}
                  onChange={(event) =>
                    setFormValues((current) => ({
                      ...current,
                      name: event.target.value
                    }))
                  }
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold">{copy.contact.form.phone}</span>
                <input
                  className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#c8a24a]"
                  placeholder={copy.contact.form.phonePlaceholder}
                  type="tel"
                  value={formValues.phone}
                  onChange={(event) =>
                    setFormValues((current) => ({
                      ...current,
                      phone: event.target.value
                    }))
                  }
                />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="text-sm font-semibold">
                {copy.contact.form.propertyType}
              </span>
              <select
                value={formValues.propertyType}
                onChange={(event) =>
                  setFormValues((current) => ({
                    ...current,
                    propertyType: event.target.value
                  }))
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-[#c8a24a]"
              >
                {copy.contact.form.propertyTypes.map((propertyType) => (
                  <option key={propertyType}>{propertyType}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-semibold">
                {copy.contact.form.message}
              </span>
              <textarea
                className="mt-2 min-h-40 w-full resize-none rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#c8a24a]"
                placeholder={copy.contact.form.messagePlaceholder}
                value={formValues.message}
                onChange={(event) =>
                  setFormValues((current) => ({
                    ...current,
                    message: event.target.value
                  }))
                }
              />
            </label>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-[#071527] px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#12382f]"
            >
              {copy.contact.form.submit}
            </button>
            <p className="mt-4 text-center text-xs text-slate-500">
              {copy.contact.form.note}
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-[#050d18] px-5 py-10 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className={textAlign}>
            <p className="text-lg font-semibold">{copy.brand.name}</p>
            <p className="mt-2 text-sm text-white/55">{copy.footer.copy}</p>
          </div>
          <p className="text-sm text-white/45">
            {copy.footer.copyrightPrefix} {new Date().getFullYear()}{" "}
            {copy.brand.name}. {copy.footer.rights}
          </p>
        </div>
      </footer>
    </main>
  );
}
