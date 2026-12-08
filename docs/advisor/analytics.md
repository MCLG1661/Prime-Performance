# PBA-011 — GA4 measurement
Existing track() enforces production hostname and accepted analytics consent. AI consent is independent. No names, emails, companies, challenge, model output or raw errors in advisor event parameters.
| Event | Meaning | Parameters beyond site_language |
|---|---|---|
| advisor_requested | Opted-in form submission started, not inference | none |
| advisor_generated | Valid assessment accepted by UI | none |
| advisor_failed | Assessment unavailable or form submission failed | reason: rate_limited, invalid_response, disabled, unavailable, unknown, submission_failed |
| advisor_fallback_shown | Fallback state set after successful form response, not confirmed viewport impression | none |
| advisor_cta_click | Commercial mailto clicked, not booked meeting | assessment_status: generated, unavailable |
| generate_lead | Existing successful commercial form response | method: diagnostic_form |
site_language comes from existing document language (pt-BR/en). No new GA property. No new key events configured.
Metrics: generated/requested and fallback/requested are UI funnel rates, not provider success rate. CTA/generated is not meeting conversion; segment by assessment_status and language. Provider latency, tokens, cost, actual meetings and opportunities require separate evidence. Consent-denied traffic is excluded; no baseline targets yet.
Validation: both languages, consent accepted/rejected/unset, AI opt-in/out, generated/fallback/submission failure, CTA, no duplicate events, no PII, existing lead event unchanged. Verify browser network and GA4 DebugView on authorized production test; preview hostname intentionally does not send GA events. No live GA validation performed.
