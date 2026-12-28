/**
 * Placeholder Frappe Framework API client for Open Source AI Summit (Vizag).
 *
 * Replace the simulated responses below with live fetch() calls to your Frappe
 * custom app (`aisummit_app`) whitelisted endpoints when the backend is ready.
 * Example: `${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/method/aisummit_app.api.submit_registration`
 */

export interface FrappeSubmissionResult {
  status: "ok";
  referenceId: string;
  message: string;
}

function makeReference(prefix: string): string {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `${prefix}-VIZ-${rand}`;
}

async function simulateRequest(prefix: string, message: string): Promise<FrappeSubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    status: "ok",
    referenceId: makeReference(prefix),
    message,
  };
}

export async function submitRegistration(payload: Record<string, unknown>) {
  // TODO: POST to Frappe `aisummit_app.api.submit_registration`
  void payload;
  return simulateRequest("REG", "Your Vizag summit registration has been recorded.");
}

export async function submitProposal(payload: Record<string, unknown>) {
  // TODO: POST to Frappe `aisummit_app.api.submit_proposal`
  void payload;
  return simulateRequest("CFP", "Your proposal has been received for open community review.");
}

export async function submitVolunteer(payload: Record<string, unknown>) {
  // TODO: POST to Frappe `aisummit_app.api.submit_volunteer`
  void payload;
  return simulateRequest("VOL", "Thank you for volunteering! The Vizag organizing team will reach out.");
}

export async function submitOrganizationInquiry(payload: Record<string, unknown>) {
  // TODO: POST to Frappe `aisummit_app.api.submit_organization_inquiry`
  void payload;
  return simulateRequest("ORG", "Your organization inquiry has been logged with our partnerships desk.");
}

export async function submitContactMessage(payload: Record<string, unknown>) {
  // TODO: POST to Frappe `aisummit_app.api.submit_contact`
  void payload;
  return simulateRequest("MSG", "Message received. We typically respond within 2 working days.");
}

export async function subscribeNewsletter(email: string) {
  // TODO: POST to Frappe `aisummit_app.api.subscribe_newsletter`
  void email;
  return simulateRequest("SUB", "Subscribed to Open Source AI Summit (Vizag) updates.");
}
