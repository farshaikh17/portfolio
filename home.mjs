import {playbook} from './playbook.mjs';

export const links = {
  github: 'https://github.com/farshaikh17',
  linkedin: 'https://www.linkedin.com/in/farhan-shaikh-27n11/',
  email: 'farshaikh17@gmail.com',
  cv: '/Farhan_Shaikh_CV.pdf'
};

// The hero canvas is a real booking workflow, the kind Farhan builds in GoHighLevel.
const flow = [
  ['trigger', 'Trigger', 'Booking form submitted'],
  ['action', 'Action', 'Create opportunity in Booked stage'],
  ['action', 'Action', 'Copy date and service to the opportunity'],
  ['wait', 'Wait', 'Until 24 hours before the appointment'],
  ['action', 'Action', 'Send reminder for this booking only'],
  ['goal', 'Goal', 'Client shows up']
];
const canvas = `<figure class="canvas" aria-labelledby="canvas-cap">
  <ol class="flow">${flow.map(([kind, type, text]) => `<li class="flow-node ${kind}"><span class="flow-type">${type}</span><span class="flow-text">${text}</span></li>`).join('')}</ol>
  <figcaption id="canvas-cap">A booking workflow of the kind I build and QA in GoHighLevel. Booking details live on the opportunity, so a repeat client with two bookings gets the right reminder for each.</figcaption>
</figure>`;

const proof = [
  ['2,000+', 'compliance cases resolved at Rippling, 100% CSAT'],
  ['20+', 'technical tickets a day at HighLevel support'],
  ['5', 'people hired and led at Mianro Systems, from 50+ interviews'],
  ['0 to 150', 'paying clients at Glow Up as first employee']
];

const ghlWork = [
  ['Pipelines and data', 'Contacts, opportunities, stages, custom fields and custom values. I decide which record owns each value, so automations read the right one.'],
  ['Capture and automation', 'Forms, funnels, native sites, calendars, triggers, lead routing, reminders and follow-up sequences.'],
  ['Integrations and debugging', 'APIs, webhooks, domains and calling. I trace a failure from the form, through the CRM record, to the downstream tool in Postman.'],
  ['QA and handover', 'Stage-transition tests, duplicate-send checks, field dependencies and operator notes, so the client can run it after I leave.']
];

const featured = [
  {href: '/work/miami-goes-local/', tag: 'Company system at Mianro Systems', title: 'Miami Goes Local', text: 'A live local-business directory on Cloudflare Workers and D1, synced with GoHighLevel CRM workflows.', role: 'Requirements, architecture, AI-assisted build direction, QA and team coordination.', cta: 'Read the case study'},
  {href: '/work/parenthood/', tag: 'Personal product experiment', title: 'Parenthood', text: 'A real-time baby-care simulation with a rules-based core and AI only at the edges.', role: 'Concept, requirements, system design and testing direction.', cta: 'Read the case study'}
];
const more = [
  ['Career Job Engine', 'Job discovery and tracking dashboard: Cloudflare Workers, D1, GitHub Actions. Applications stay under human review.', 'https://github.com/farshaikh17/Codex'],
  ['LeadLeak', 'Compares CRM contact and opportunity exports locally and flags deals that need a follow-up check, with the rule behind each flag.', 'https://github.com/farshaikh17/leadleak'],
  ['CRM Lead Hygiene API', 'Normalises contacts and reviews duplicate candidates before import. Examples in JavaScript, Python and curl.', 'https://github.com/farshaikh17/crm-lead-hygiene-examples'],
  ['Farhan Agent Bridge', 'A Windows MCP bridge that hands tasks between Codex and Claude Code CLIs. v0.2.0, MIT.', 'https://github.com/farshaikh17/farhan-agent-bridge']
];

const jobs = [
  ['Dec 2025 – now', 'GoHighLevel Consultant, freelance', 'US small businesses', 'Booking pipelines, reservation drips and payments for a Las Vegas bridal studio; account audit and phased scope for an aviation training academy.'],
  ['Jul – Nov 2026', 'Technical Team Lead', 'Mianro Systems', 'Built and led a 5-person team. Directed four product initiatives, including Miami Goes Local and CRM review automation.'],
  ['Dec 2025 – Jul 2026', 'Technical Support, CRM & Automation', 'HighLevel', 'Workflows, CRM configuration, API and webhook debugging, domains and calling. Wrote reusable fix guides for the team.'],
  ['Sep 2024 – Nov 2025', 'Product Support Specialist, Compliance', 'Rippling', '2,000+ COBRA and ACA cases at 100% CSAT. Helped build escalation paths and the knowledge base.'],
  ['May 2022 – Aug 2024', 'Founding Operations & Growth Associate', 'Glow Up', 'First employee. Grew from 0 to 150 paying clients, hired 6, built the CRM and onboarding.'],
  ['2017 – 2022', 'Customer-facing retail roles', 'Dufry (US) and Harding Brothers (Europe)', 'On-site luxury and travel retail, then regional operations insights.']
];

export const home = `<section class="hero" aria-labelledby="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <div class="who"><img class="avatar" src="/avatar.webp" width="64" height="64" alt="Farhan Shaikh"><p>Farhan Shaikh<br><span>GoHighLevel implementation and automation, ex-HighLevel</span></p></div>
      <h1 id="hero">I build GoHighLevel systems that book, remind and follow up without anyone chasing them.</h1>
      <p class="hero-sub">I worked inside HighLevel's technical support team, then built and fixed GHL accounts for US businesses as a freelancer. Pipelines, workflows, integrations and the QA that proves they work.</p>
      <div class="actions"><a class="button primary" href="${links.cv}" download>Download CV (PDF)</a><a class="button" href="mailto:${links.email}">Email me</a></div>
      <p class="status"><span class="dot" aria-hidden="true"></span>Available now for remote full-time, contract or freelance work, any time zone.</p>
    </div>
    ${canvas}
  </div>
</section>
<section class="proof" aria-label="Track record"><ul class="wrap proof-list">${proof.map(([n, t]) => `<li><strong>${n}</strong><span>${t}</span></li>`).join('')}</ul></section>
<div class="wrap">
${playbook}
<section class="section" id="highlevel" aria-labelledby="ghl-h">
  <div class="section-head"><h2 id="ghl-h">What I do inside a GoHighLevel account</h2><p class="muted">HighLevel Certified Admin and HighLevel Support Agent Diploma, 2026.</p></div>
  <div class="ghl-grid">${ghlWork.map(([h, p]) => `<div class="ghl-item"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  <div class="client-notes">
    <div><h3>Booking and follow-up for a bridal studio</h3><p>I rebuilt the pipeline, reservation drip and payments, and moved booking details from contact fields to opportunity fields. A client with two bookings now gets the reminder for the right one. Before handover I traced every stage change and scheduled send against the build list.</p></div>
    <div><h3>Enrollment and renewals for a training academy</h3><p>I audited GHL, GA4, WordPress and Clarity, mapped where forms, products, Stripe and CRM records have to agree, and wrote a phased scope with acceptance criteria for each milestone.</p></div>
  </div>
</section>
<section class="section" id="work" aria-labelledby="work-h">
  <div class="section-head"><h2 id="work-h">Selected work</h2><p class="muted">Built with AI assistance. I own the requirements, the decisions and the checks.</p></div>
  <div class="featured">${featured.map(f => `<article class="feature"><p class="tag">${f.tag}</p><h3><a href="${f.href}">${f.title}</a></h3><p>${f.text}</p><p class="small muted"><strong>My role:</strong> ${f.role}</p><a class="case-link" href="${f.href}">${f.cta}</a></article>`).join('')}</div>
  <ul class="more">${more.map(([h, p, u]) => `<li><a href="${u}">${h}</a><p>${p}</p></li>`).join('')}</ul>
</section>
<section class="section" id="experience" aria-labelledby="exp-h">
  <div class="section-head"><h2 id="exp-h">Experience</h2><p class="muted">9 years of work, 5 of them in SaaS support, customer success and CRM.</p></div>
  <ol class="timeline">${jobs.map(([d, t, o, p]) => `<li><p class="when">${d}</p><div><h3>${t}</h3><p class="org">${o}</p><p>${p}</p></div></li>`).join('')}</ol>
</section>
</div>
<section class="contact" id="contact" aria-labelledby="contact-h">
  <div class="wrap contact-grid">
    <div><h2 id="contact-h">Need someone to build or fix your GHL account?</h2><p class="lead">Email works best. My CV has the full detail.</p></div>
    <div>
      <dl class="terms">
        <div><dt>Start</dt><dd>Immediately</dd></div>
        <div><dt>Hours</dt><dd>Any time zone, 40+ hours a week</dd></div>
        <div><dt>Work type</dt><dd>Full-time, part-time, contract or freelance</dd></div>
        <div><dt>Based in</dt><dd>Kota, India, remote only</dd></div>
      </dl>
      <div class="actions"><a class="button primary" href="mailto:${links.email}">Email ${links.email}</a><a class="button" href="${links.cv}" download>Download CV</a><a class="button" href="${links.linkedin}">LinkedIn</a><a class="button" href="${links.github}">GitHub</a></div>
    </div>
  </div>
</section>`;
