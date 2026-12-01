import i18next from "i18next"
import { localeResources } from "./locales/index.ts"
import {
  aboutCards,
  featureCards,
  mobileNavigationItems,
  navigationItems,
  segments,
  teamMembers,
  visibilityCards,
} from "./content.js"
import {
  bindContactForm,
  contactEndpoint,
  saveContactDraft,
  selectContactPlan,
} from "./contact.js"
import { fallbackPlans, fetchPlanCatalog, planName } from "./plans.js"
import { applyPageLanguage } from "./seo.js"
import "./index.css"

const storageKey = "qlic-locale"
const seoKeywords = {
  en: "Qlic, smart water monitoring, leak detection, water consumption, home, business",
  "es-419":
    "Qlic, monitoreo inteligente de agua, detección de fugas, consumo de agua, hogar, negocio",
}
let initialLocale = "en"
try {
  if (localStorage.getItem(storageKey) === "es-419") initialLocale = "es-419"
} catch {
  // The language selector also works when browser storage is unavailable.
}

await i18next.init({
  resources: localeResources,
  lng: initialLocale,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
})

const root = document.querySelector("#root")
const openFaqs = new Set()
let plans = fallbackPlans
let catalogUnavailable = false

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

function translate(key, options) {
  return i18next.t(key, options)
}

function icon(name, size = 20) {
  const paths = {
    alert:
      '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="m10.3 3.7-7.8 14.3a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    building:
      '<path d="M4 21h16M6 21V5l6-2v18M12 8h4l2 2v11"/><path d="M9 8v.01M9 12v.01M9 16v.01M15 13v.01M15 17v.01"/>',
    chart: '<path d="M4 19V9M10 19V5M16 19v-7M22 19V2"/><path d="M2 19h22"/>',
    check: '<path d="m5 12 4 4 10-10"/>',
    chevron: '<path d="m7 10 5 5 5-5"/>',
    drop: '<path d="M12 3C9 7 6.5 10 6.5 14a5.5 5.5 0 0 0 11 0C17.5 10 15 7 12 3Z"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    pressure: '<circle cx="12" cy="12" r="9"/><path d="m12 12 4-4M7 17h10"/>',
    report: '<path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h6M9 16h6"/>',
    temperature:
      '<path d="M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0Z"/><path d="M12 8v8"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
  }
  return `<svg aria-hidden="true" fill="none" height="${size}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24" width="${size}">${paths[name] ?? ""}</svg>`
}

function logo() {
  return `<a class="logo" href="#top" aria-label="${translate("nav.home")}">
    <img src="${import.meta.env.BASE_URL}qlic-logo.webp" width="400" height="224" alt="Qlic">
  </a>`
}

function button(label, href = "#", outline = false, extra = "") {
  return `<a class="button ${
    outline ? "button--outline" : "button--primary"
  } ${extra}" href="${href}">${label}</a>`
}

function section({
  eyebrow,
  title,
  intro = "",
  id = "",
  soft = false,
  content,
}) {
  return `<section class="section ${soft ? "section--soft" : ""}"${
    id ? ` id="${id}" tabindex="-1"` : ""
  }><div class="container"><div class="section-heading"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${
    intro ? `<p>${intro}</p>` : ""
  }</div>${content}</div></section>`
}

function hero() {
  return `<section class="hero" id="product">
    <div class="container hero__grid">
      <div class="hero__content">
        <h1>${translate("hero.title")}</h1>
        <p>${translate("hero.description")}</p>
        <div class="hero__buttons">
          ${button(`${translate("hero.primaryCta")} ${icon("arrow", 18)}`, "#pricing")}
          ${button(translate("hero.secondaryCta"), "#about-the-product", true)}
        </div>
      </div>
      <figure class="hero__preview">
        <div class="hero__phone">
          <img src="${import.meta.env.BASE_URL}android-dashboard-demo.webp" width="720" height="1560" alt="${escapeHtml(translate("hero.previewAlt"))}" fetchpriority="high">
        </div>
        <figcaption>${translate("hero.previewCaption")}</figcaption>
      </figure>
    </div>
  </section>`
}

function productWalkthrough() {
  const steps = translate("sections.product.steps", { returnObjects: true })
  return `<section class="section walkthrough" id="about-the-product" tabindex="-1">
    <div class="container">
      <div class="section-heading"><h2>${translate("sections.product.title")}</h2></div>
      <ol class="three-grid walkthrough__steps">
        ${steps.map(({ title, text }) => `<li><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></li>`).join("")}
      </ol>
      <figure class="product-video">
        <figcaption>
          <span class="eyebrow">${translate("sections.product.videoEyebrow")}</span>
          <h3>${translate("sections.product.videoTitle")}</h3>
          <p>${translate("sections.product.videoDescription")}</p>
        </figcaption>
        <iframe
          src="https://www.youtube.com/embed/7ZnbcNBncN8"
          title="${translate("sections.product.videoTitle")}" 
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
          aria-describedby="product-video-description"></iframe>
        <p class="sr-only" id="product-video-description">${translate("sections.product.videoDescription")}</p>
      </figure>
    </div>
  </section>`
}

function infoCards(cards, translationPath) {
  return `<div class="three-grid">${cards.map((card) => `<article class="info-card"><div class="card-top"><span class="icon-tile">${icon(card.icon)}</span></div><h3>${translate(`${translationPath}.${card.id}.title`)}</h3><p>${translate(`${translationPath}.${card.id}.text`)}</p></article>`).join("")}</div>`
}

function teamCards() {
  return `<div class="team-grid">${teamMembers
    .map(
      (member) => `
    <article class="team-card">
      <img class="team-card__photo" src="${import.meta.env.BASE_URL}team/${member.photo}" width="144" height="144" alt="" loading="lazy" decoding="async">
      <h3>${escapeHtml(member.name)}</h3>
      <p>${translate(member.responsibilityKey)}</p>
    </article>`,
    )
    .join("")}</div>`
}

function teamVideo() {
  const videoUrl =
    "https://upcedupe-my.sharepoint.com/personal/u202311077_upc_edu_pe/_layouts/15/stream.aspx?id=%2Fpersonal%2Fu202311077%5Fupc%5Fedu%5Fpe%2FDocuments%2F1130%2Emp4&nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0&ga=1&referrer=StreamWebApp%2EWeb&referrerScenario=AddressBarCopied%2Eview%2E0ea3c2b1%2D330f%2D41bc%2Dbfb4%2D8929f8d7bac9"

  return `<aside class="product-video team-video" aria-label="${translate("sections.team.videoTitle")}">
    <div>
      <span class="eyebrow">${translate("sections.team.videoEyebrow")}</span>
      <h3>${translate("sections.team.videoTitle")}</h3>
      <p>${translate("sections.team.videoDescription")}</p>
    </div>
    <a class="button button--primary" href="${videoUrl}" target="_blank" rel="noopener noreferrer">${translate("sections.team.videoCta")} ${icon("arrow", 18)}</a>
  </aside>`
}

function segmentCards() {
  return `<div class="segment-grid">${segments.map((segment, index) => `<article class="segment-card"><div class="segment-visual segment-visual--${index + 1}"><span class="segment-icon">${icon(segment.icon, 30)}</span><div class="mini-dashboard"><span></span><span></span><span></span><svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 48 C35 48 40 15 70 26 S110 45 137 22 S170 8 200 17"/></svg></div></div><div class="segment-card__body"><h3>${translate(`sections.solutions.${segment.id}.title`)}</h3><p>${translate(`sections.solutions.${segment.id}.text`)}</p><a href="#contact">${translate(`sections.solutions.${segment.id}.link`)} ${icon("arrow", 18)}</a></div></article>`).join("")}</div>`
}

function testimonials() {
  const items = translate("sections.stories.items", { returnObjects: true })
  return `<div class="three-grid">${items.map((item) => `<article class="testimonial"><span class="quote">“</span><blockquote>${escapeHtml(item.quote)}</blockquote><div class="person"><div>${escapeHtml(item.name.charAt(0))}</div><p><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.role)}</span></p></div></article>`).join("")}</div>`
}

function planLimits(plan) {
  const limits = [
    translate("sections.pricing.waterPoints", { count: plan.maxWaterPoints }),
    translate("sections.pricing.authorizedUsers", {
      count: plan.maxAuthorizedUsers,
    }),
  ]
  if (plan.technicalVisitsIncluded)
    limits.push(translate("sections.pricing.visits"))
  return `<ul class="plan-limits">${limits.map((limit) => `<li>${icon("check", 18)}${escapeHtml(limit)}</li>`).join("")}</ul>`
}

function planLink(plan, label, name) {
  const accessibleLabel = escapeHtml(`${label} · ${name}`)
  return `<a class="button button--outline" href="#contact" data-plan="${plan}" aria-label="${accessibleLabel}">${label} ${icon("arrow", 17)}</a>`
}

function paidPlanCard(plan) {
  const name = planName(plan.plan, translate)
  const currencyLocale = plan.currency === "PEN" ? "es-PE" : i18next.language
  const price = new Intl.NumberFormat(currencyLocale, {
    style: "currency",
    currency: plan.currency,
    currencyDisplay: "narrowSymbol",
  }).format(plan.monthlyPrice)
  const period =
    plan.billingPeriodDays === 30
      ? translate("sections.pricing.month")
      : `/ ${translate("sections.pricing.days", { count: plan.billingPeriodDays })}`

  return `<article class="plan-card">
    <h4>${escapeHtml(name)}</h4>
    <p class="plan-price">${escapeHtml(price)} <span>${period}</span></p>
    ${planLimits(plan)}
    ${planLink(plan.plan, translate("sections.pricing.choose"), name)}
  </article>`
}

function trialPlanCard(plan) {
  const name = planName(plan.plan, translate)
  return `<article class="plan-trial">
    <div>
      <h3>${escapeHtml(name)}</h3>
      <p>${translate("sections.pricing.days", { count: plan.billingPeriodDays })}</p>
      ${planLimits(plan)}
    </div>
    ${planLink(plan.plan, translate("sections.pricing.trialCta"), name)}
  </article>`
}

function plansMarkup() {
  const trial = plans.find((plan) => plan.segment === "TRIAL")
  const groups = [
    { segment: "HOME", id: "home", title: translate("sections.pricing.homes") },
    {
      segment: "BUSINESS",
      id: "business",
      title: translate("sections.pricing.businesses"),
    },
  ]
  const paidGroups = groups.map(({ segment, id, title }) => {
    const available = plans.filter(
      (plan) => plan.segment === segment && plan.purchasable,
    )
    if (!available.length) return ""
    available.sort((first, second) => first.monthlyPrice - second.monthlyPrice)
    return `<section class="plan-group" id="plans-${id}" aria-labelledby="plans-title-${id}">
      <h3 id="plans-title-${id}">${title}</h3>
      <div class="plan-grid">${available.map(paidPlanCard).join("")}</div>
    </section>`
  })
  return `
    ${
      catalogUnavailable
        ? `<p class="plans-status">${translate("sections.pricing.fallback")}</p>`
        : ""
    }
    ${trial ? trialPlanCard(trial) : ""}
    ${paidGroups.join("")}
  `
}

async function refreshPlans() {
  const catalog = await fetchPlanCatalog()
  if (catalog) plans = catalog
  catalogUnavailable = !catalog

  const pricing = document.querySelector("#plan-catalog")
  const focusedPlan = pricing.contains(document.activeElement)
    ? document.activeElement.dataset.plan
    : null
  pricing.innerHTML = plansMarkup()
  if (focusedPlan) {
    const target =
      pricing.querySelector(`[data-plan="${focusedPlan}"]`) ??
      document.querySelector("#pricing")
    target.focus({ preventScroll: true })
  }
}

function faqMarkup() {
  const items = translate("sections.faq.items", { returnObjects: true })
  return `<div class="accordions">${items
    .map((item, index) => {
      const open = openFaqs.has(index)
      return `<article class="accordion">
      <button type="button" aria-controls="faq-answer-${index}" aria-expanded="${open}" data-faq="${index}">${escapeHtml(item.question)}${icon("chevron")}</button>
      <p id="faq-answer-${index}"${
        open ? "" : " hidden"
      }>${escapeHtml(item.answer)}</p>
    </article>`
    })
    .join("")}</div>`
}

function contactForm() {
  return `<form class="contact-form" id="contact-form" action="${contactEndpoint}" method="post" novalidate>
    <input type="hidden" name="plan">
    <div class="form-plan" hidden>
      <div>
        <span>${translate("form.selectedPlan")}</span>
        <strong data-selected-plan></strong>
      </div>
      <button type="button" data-clear-plan>${translate("form.removePlan")}</button>
    </div>
    <div class="form-field">
      <label for="contact-name">${translate("form.name")}</label>
      <input id="contact-name" name="name" placeholder="${translate("form.namePlaceholder")}" autocomplete="name" required>
      <span class="field-error" id="name-error" hidden>${icon("alert", 14)}${translate("form.errors.name")}</span>
    </div>
    <div class="form-field">
      <label for="contact-email">${translate("form.email")}</label>
      <input id="contact-email" name="email" placeholder="${translate("form.emailPlaceholder")}" type="email" autocomplete="email" required>
      <span class="field-error" id="email-error" hidden>${icon("alert", 14)}${translate("form.errors.email")}</span>
    </div>
    <div class="form-field">
      <label for="contact-message">${translate("form.message")}</label>
      <textarea id="contact-message" name="message" placeholder="${translate("form.messagePlaceholder")}" rows="4" required></textarea>
      <span class="field-error" id="message-error" hidden>${icon("alert", 14)}${translate("form.errors.message")}</span>
    </div>
    <p class="form-disclosure">${translate("form.disclosure")}</p>
    <p class="form-feedback" role="status"></p>
    <button class="button button--primary" type="submit"><span data-submit-label>${translate("form.submit")}</span>${icon("arrow")}</button>
  </form>`
}

function footer() {
  const groups = [
    {
      title: "company",
      links: [
        ["about", "about-us"],
        ["team", "team"],
        ["contact", "contact"],
      ],
    },
    { title: "help", links: [["faq", "faq"]] },
    { title: "community", links: [["stories", "testimonies"]] },
  ]
  const language = i18next.language.startsWith("es") ? "es" : "en"
  const termsUrl = `${import.meta.env.BASE_URL}terms/${language}.html`

  return `<footer><div class="container">
    <div class="footer-top">
      <div class="footer-brand">${logo()}<p>${translate("footer.description")}</p></div>
      <div class="footer-links">${groups
        .map(
          ({ title, links }) => `<div>
        <h3>${translate(`footer.${title}`)}</h3>
        ${links.map(([label, target]) => `<a href="#${target}">${translate(`footer.${label}`)}</a>`).join("")}
      </div>`,
        )
        .join("")}</div>
    </div>
    <div class="footer-bottom"><span>${translate("footer.rights")}</span><a href="${termsUrl}">${translate("footer.terms")}</a></div>
  </div></footer>`
}

function navbar() {
  const locale = i18next.language.startsWith("es") ? "es-419" : "en"
  return `<header class="navbar">
    <div class="container navbar__inner">
      ${logo()}
      <nav aria-label="${translate("nav.label")}" class="desktop-nav">
        ${navigationItems.map(({ id, href }) => `<a href="${href}">${translate(`nav.${id}`)}</a>`).join("")}
      </nav>
      <div class="navbar__actions">
        <label class="language">
          <span class="sr-only">${translate("nav.language")}</span>
          <select id="language-select">
            <option value="en" lang="en" ${
              locale === "en" ? "selected" : ""
            }>EN</option>
            <option value="es-419" lang="es-419" ${
              locale === "es-419" ? "selected" : ""
            }>ES</option>
          </select>
        </label>
        ${button(translate("nav.contact"), "#contact")}
        <button type="button" aria-controls="mobile-navigation" aria-expanded="false" aria-label="${translate("nav.openMenu")}" class="mobile-menu-toggle" id="mobile-menu-toggle">${icon("menu")}</button>
      </div>
    </div>
    <nav aria-label="${translate("nav.label")}" class="mobile-nav" id="mobile-navigation" hidden>
      ${mobileNavigationItems
        .map(({ id, href }) =>
          id === "contact"
            ? `<a href="${href}" class="mobile-nav__cta">${translate("nav.contact")} ${icon("arrow", 17)}</a>`
            : `<a href="${href}">${translate(`nav.${id}`)}</a>`,
        )
        .join("")}
    </nav>
  </header>`
}

function render() {
  root.innerHTML = `<div id="top">
    <a class="skip-link" href="#main-content">${translate("nav.skip")}</a>
    ${navbar()}
    <main id="main-content" tabindex="-1">
      ${hero()}
      ${productWalkthrough()}
      ${section({ eyebrow: translate("sections.visibility.eyebrow"), title: translate("sections.visibility.title"), intro: translate("sections.visibility.intro"), content: infoCards(visibilityCards, "sections.visibility.cards") })}
      ${section({ eyebrow: translate("sections.about.eyebrow"), title: translate("sections.about.title"), id: "about-us", content: infoCards(aboutCards, "sections.about.cards") })}
      ${section({ eyebrow: translate("sections.team.eyebrow"), title: translate("sections.team.title"), intro: translate("sections.team.intro"), id: "team", content: teamCards() + teamVideo() })}
      ${section({ eyebrow: translate("sections.solutions.eyebrow"), title: translate("sections.solutions.title"), id: "solutions", soft: true, content: segmentCards() })}
      ${section({ eyebrow: translate("sections.features.eyebrow"), title: translate("sections.features.title"), id: "features", content: infoCards(featureCards, "sections.features.cards") })}
      ${section({ eyebrow: translate("sections.stories.eyebrow"), title: translate("sections.stories.title"), id: "testimonies", content: testimonials() })}
      ${section({ eyebrow: translate("sections.pricing.eyebrow"), title: translate("sections.pricing.title"), id: "pricing", content: `<div class="plan-catalog" id="plan-catalog">${plansMarkup()}</div>` })}
      ${section({ eyebrow: translate("sections.faq.eyebrow"), title: translate("sections.faq.title"), id: "faq", content: faqMarkup() })}
      <section class="contact-section" id="contact" tabindex="-1">
        <div class="container contact-grid">
          <div>
            <span class="eyebrow">${translate("form.eyebrow")}</span>
            <h2>${translate("form.title")}</h2>
            <p>${translate("form.intro")}</p>
          </div>
          ${contactForm()}
        </div>
      </section>
    </main>
    ${footer()}
  </div>`
  applyPageLanguage({
    title: translate("meta.title"),
    description: translate("meta.description"),
    keywords: seoKeywords[i18next.language],
    locale: i18next.language,
  })
  bindEvents()
}

function bindEvents() {
  document
    .querySelector("#language-select")
    .addEventListener("change", async (event) => {
      const locale = event.currentTarget.value
      saveContactDraft()
      try {
        localStorage.setItem(storageKey, locale)
      } catch {
        // Apply the language for this visit even if the preference cannot be stored.
      }
      await i18next.changeLanguage(locale)
      render()
      document.querySelector("#language-select").focus({ preventScroll: true })
    })

  const menuButton = document.querySelector("#mobile-menu-toggle")
  const mobileNav = document.querySelector("#mobile-navigation")
  const header = menuButton.closest("header")
  function setMobileMenu(open) {
    mobileNav.hidden = !open
    menuButton.setAttribute("aria-expanded", String(open))
    menuButton.setAttribute(
      "aria-label",
      translate(open ? "nav.closeMenu" : "nav.openMenu"),
    )
    menuButton.innerHTML = icon(open ? "x" : "menu")
  }

  menuButton.addEventListener("click", () => setMobileMenu(mobileNav.hidden))
  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || mobileNav.hidden) return
    setMobileMenu(false)
    menuButton.focus()
  })
  header.addEventListener("focusout", (event) => {
    if (!mobileNav.hidden && !header.contains(event.relatedTarget))
      setMobileMenu(false)
  })
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMobileMenu(false)
      document.getElementById(link.hash.slice(1)).focus({ preventScroll: true })
    })
  })

  document.querySelectorAll("[data-faq]").forEach((buttonElement) => {
    buttonElement.addEventListener("click", () => {
      const answer = document.querySelector(
        `#${buttonElement.getAttribute("aria-controls")}`,
      )
      const open = buttonElement.getAttribute("aria-expanded") === "true"
      const faq = Number(buttonElement.dataset.faq)
      if (open) openFaqs.delete(faq)
      else openFaqs.add(faq)
      buttonElement.setAttribute("aria-expanded", String(!open))
      answer.hidden = open
    })
  })

  document.querySelector("#plan-catalog").addEventListener("click", (event) => {
    const link = event.target.closest("[data-plan]")
    if (
      !link ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    selectContactPlan(link.dataset.plan, translate)
    document.getElementById("contact").focus({ preventScroll: true })
  })

  bindContactForm(document.querySelector("#contact-form"), translate)
}

render()
void refreshPlans()
