import type { AgentRequestInput, ClubRequestInput } from "./validation";

type HubSpotResult =
  | { ok: true; id?: string }
  | { ok: false; error: string };

function sanitizeForLog(kind: string) {
  return `[southbridge] accepted ${kind} submission`;
}

async function createHubSpotContact(properties: Record<string, string>) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) return null;

  const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ properties }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HubSpot contact error: ${res.status} ${text.slice(0, 180)}`);
  }

  return (await res.json()) as { id: string };
}

async function createHubSpotDeal(properties: Record<string, string>, contactId?: string) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) return null;

  const associations = contactId
    ? [
        {
          to: { id: contactId },
          types: [
            {
              associationCategory: "HUBSPOT_DEFINED",
              associationTypeId: 3,
            },
          ],
        },
      ]
    : undefined;

  const res = await fetch("https://api.hubapi.com/crm/v3/objects/deals", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ properties, associations }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HubSpot deal error: ${res.status} ${text.slice(0, 180)}`);
  }

  return (await res.json()) as { id: string };
}

async function notifyInternal(subject: string, summary: string) {
  const webhook = process.env.INTERNAL_NOTIFY_WEBHOOK;
  if (!webhook) return;
  await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, summary, at: new Date().toISOString() }),
  });
}

function allowSilentAccept() {
  return (
    !process.env.HUBSPOT_ACCESS_TOKEN || process.env.FORM_DEMO_MODE === "true"
  );
}

export async function submitClubRequest(data: ClubRequestInput): Promise<HubSpotResult> {
  if (allowSilentAccept()) {
    console.info(sanitizeForLog("club-request"));
    await notifyInternal(
      "Club scouting request",
      `locale=${data.locale}; position=${data.position}; market=${data.market}`
    );
    return { ok: true };
  }

  try {
    const contact = await createHubSpotContact({
      email: data.email,
      firstname: data.name,
      company: data.club,
      jobtitle: data.role,
      phone: data.whatsapp || "",
      lifecyclestage: "lead",
      hs_lead_status: "NEW",
      southbridge_request_type: "club_scouting",
    });

    const deal = await createHubSpotDeal(
      {
        dealname: `Club scouting — ${data.club}`,
        pipeline: process.env.HUBSPOT_CLUB_PIPELINE || "default",
        dealstage: process.env.HUBSPOT_CLUB_STAGE || "appointmentscheduled",
        southbridge_request_type: "club_scouting",
        description: [
          `Position: ${data.position}`,
          `Age: ${data.ageMin}-${data.ageMax}`,
          `Foot: ${data.foot}`,
          `Market: ${data.market}`,
          `Deal: ${data.dealType}`,
          `Budget: ${data.confidentialBudget ? "confidential" : data.budget}`,
          `Window: ${data.window}`,
          `Traits: ${data.traits}`,
        ].join("\n"),
      },
      contact?.id
    );

    console.info(sanitizeForLog("club-request"));
    await notifyInternal(
      "New club scouting request",
      `locale=${data.locale}; position=${data.position}; market=${data.market}`
    );

    return { ok: true, id: deal?.id || contact?.id };
  } catch (error) {
    console.error("[southbridge] club submission failed");
    return { ok: false, error: error instanceof Error ? error.message : "unknown" };
  }
}

export async function submitAgentRequest(data: AgentRequestInput): Promise<HubSpotResult> {
  if (allowSilentAccept()) {
    console.info(sanitizeForLog("agent-request"));
    await notifyInternal(
      "Agent partnership interest",
      `locale=${data.locale}; country=${data.country}; markets=${data.markets}`
    );
    return { ok: true };
  }

  try {
    const contact = await createHubSpotContact({
      email: data.email,
      firstname: data.name,
      company: data.agency,
      phone: data.whatsapp,
      website: data.website || "",
      lifecyclestage: "lead",
      hs_lead_status: "NEW",
      southbridge_request_type: "agent_partnership",
    });

    const deal = await createHubSpotDeal(
      {
        dealname: `Agent partnership — ${data.agency}`,
        pipeline: process.env.HUBSPOT_AGENT_PIPELINE || "default",
        dealstage: process.env.HUBSPOT_AGENT_STAGE || "appointmentscheduled",
        southbridge_request_type: "agent_partnership",
        description: [
          `Country: ${data.country}`,
          `FIFA licence info: ${data.fifaLicence}`,
          `Markets: ${data.markets}`,
          `Portfolio: ${data.portfolio}`,
          `Interest: ${data.interest}`,
          `LinkedIn: ${data.linkedin || "n/a"}`,
        ].join("\n"),
      },
      contact?.id
    );

    console.info(sanitizeForLog("agent-request"));
    await notifyInternal(
      "New agent partnership interest",
      `locale=${data.locale}; country=${data.country}; markets=${data.markets}`
    );

    return { ok: true, id: deal?.id || contact?.id };
  } catch (error) {
    console.error("[southbridge] agent submission failed");
    return { ok: false, error: error instanceof Error ? error.message : "unknown" };
  }
}
