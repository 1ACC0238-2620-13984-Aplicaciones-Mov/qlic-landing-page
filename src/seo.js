export function applyPageLanguage({ title, description, keywords, locale }) {
  document.title = title
  document.documentElement.lang = locale
  document.head.querySelector('meta[name="description"]').content = description
  document.head.querySelector('meta[name="keywords"]').content = keywords
}
