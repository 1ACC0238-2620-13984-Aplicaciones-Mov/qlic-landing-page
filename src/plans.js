const catalogEndpoint = "https://qlic-backend-api.onrender.com/api/v1/plans"

// Last verified catalog, used while the request is pending or when the API is unavailable.
export const fallbackPlans = [
  { plan: "TRIAL", segment: "TRIAL", monthlyPrice: 0, currency: "PEN", billingPeriodDays: 14, maxWaterPoints: 2, maxAuthorizedUsers: 1, technicalVisitsIncluded: true, purchasable: false },
  { plan: "HOME_BASIC", segment: "HOME", monthlyPrice: 29.90, currency: "PEN", billingPeriodDays: 30, maxWaterPoints: 3, maxAuthorizedUsers: 1, technicalVisitsIncluded: true, purchasable: true },
  { plan: "HOME_PRO", segment: "HOME", monthlyPrice: 49.90, currency: "PEN", billingPeriodDays: 30, maxWaterPoints: 6, maxAuthorizedUsers: 3, technicalVisitsIncluded: true, purchasable: true },
  { plan: "PYME_BUSINESS", segment: "BUSINESS", monthlyPrice: 99.90, currency: "PEN", billingPeriodDays: 30, maxWaterPoints: 15, maxAuthorizedUsers: 5, technicalVisitsIncluded: true, purchasable: true },
  { plan: "PYME_ENTERPRISE", segment: "BUSINESS", monthlyPrice: 199.90, currency: "PEN", billingPeriodDays: 30, maxWaterPoints: 50, maxAuthorizedUsers: 10, technicalVisitsIncluded: true, purchasable: true },
]

function isCatalogPlan(plan) {
  return plan
    && typeof plan.plan === "string" && /^[A-Z][A-Z0-9_]*$/.test(plan.plan)
    && ["TRIAL", "HOME", "BUSINESS"].includes(plan.segment)
    && Number.isFinite(plan.monthlyPrice) && plan.monthlyPrice >= 0
    && typeof plan.currency === "string" && /^[A-Z]{3}$/.test(plan.currency)
    && Number.isSafeInteger(plan.billingPeriodDays) && plan.billingPeriodDays > 0
    && Number.isSafeInteger(plan.maxWaterPoints) && plan.maxWaterPoints >= 0
    && Number.isSafeInteger(plan.maxAuthorizedUsers) && plan.maxAuthorizedUsers >= 0
    && typeof plan.technicalVisitsIncluded === "boolean"
    && typeof plan.purchasable === "boolean"
}

export async function fetchPlanCatalog() {
  try {
    const response = await fetch(catalogEndpoint, { signal: AbortSignal.timeout(5000) })
    if (!response.ok) return null

    const plans = await response.json()
    if (!Array.isArray(plans) || !plans.length || !plans.every(isCatalogPlan)) return null
    if (new Set(plans.map(({ plan }) => plan)).size !== plans.length) return null
    return plans
  } catch {
    return null
  }
}

export function planName(code, translate) {
  return translate(`sections.pricing.names.${code}`, { defaultValue: code.replaceAll("_", " ") })
}
