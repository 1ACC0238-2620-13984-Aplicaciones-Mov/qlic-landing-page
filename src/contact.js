export const contactEndpoint = "https://formspree.io/f/mqpqjdpw"

const fields = ["name", "email", "message"]
const feedbackKeys = {
  sending: "form.sending",
  success: "form.success",
  error: "form.error",
  rateLimited: "form.rateLimited",
}

let activeForm
let draft
let status = "idle"
let invalidFields = []

function showFeedback(translate) {
  const pending = status === "sending"
  for (const field of fields) {
    const invalid = invalidFields.includes(field)
    const input = activeForm.elements[field]
    const errorId = field + "-error"
    input.setAttribute("aria-invalid", String(invalid))
    if (invalid) input.setAttribute("aria-describedby", errorId)
    else input.removeAttribute("aria-describedby")
    input.readOnly = pending
    activeForm.querySelector("#" + errorId).hidden = !invalid
  }

  const button = activeForm.querySelector('button[type="submit"]')
  button.disabled = pending
  button.querySelector("[data-submit-label]").textContent = translate(pending ? "form.sending" : "form.submit")
  const feedback = activeForm.querySelector(".form-feedback")
  feedback.dataset.state = status
  feedback.textContent = feedbackKeys[status] ? translate(feedbackKeys[status]) : ""
}

function isValid(field, value) {
  const cleaned = value.trim()
  return field === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned) : cleaned.length > 0
}

export function saveContactDraft() {
  draft = new FormData(activeForm)
}

export function bindContactForm(form, translate) {
  activeForm = form
  for (const field of fields) {
    form.elements[field].value = draft?.get(field) ?? ""
  }
  showFeedback(translate)

  form.addEventListener("input", ({ target }) => {
    if (status === "sending" || !fields.includes(target.name)) return
    status = "idle"
    if (isValid(target.name, target.value)) {
      invalidFields = invalidFields.filter((field) => field !== target.name)
    }
    showFeedback(translate)
  })

  form.addEventListener("submit", async (event) => {
    event.preventDefault()
    if (status === "sending") return

    const data = new FormData(form)
    invalidFields = fields.filter((field) => !isValid(field, data.get(field)))
    if (invalidFields.length) {
      status = "idle"
      showFeedback(translate)
      form.elements[invalidFields[0]].focus()
      return
    }

    for (const field of fields) data.set(field, data.get(field).trim())
    status = "sending"
    showFeedback(translate)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15_000)
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: controller.signal,
      })
      if (response.ok) {
        activeForm.reset()
        draft = undefined
        status = "success"
      } else {
        status = response.status === 429 ? "rateLimited" : "error"
      }
    } catch {
      status = "error"
    } finally {
      clearTimeout(timeout)
      showFeedback(translate)
    }
  })
}
