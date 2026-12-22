/* All site content lives here. Add a question to QA and it appears in both the FAQ
   list and the AI assistant. Nothing else needs editing. */

const SITE = {
  name: "Shodunke Samuel",
  email: "shodunkesamuel4@gmail.com",
  phone: "+234 708 311 4946",
  whatsapp: "2347083114946",
  calendar: "https://calendly.com/shodunkesamuel4/30min",   // booking link (Calendly)
  resume: "resume.pdf",
  photo: "images/samuel.jpg",
  /* Every assistant conversation is posted here and emailed to the address above.
     Leave empty to keep transcripts in the browser only. */
  transcript: "https://formsubmit.co/ajax/shodunkesamuel4@gmail.com"
};

/* ---------- tools slideshow ---------- */
const TOOLS_A = [["GoHighLevel","GHL","#38bdf8","images/icons/gohighlevel.png"],["Make.com","MK","#a855f7","images/icons/make.svg"],["Zapier","ZP","#ff4a00","images/icons/zapier.svg"],["n8n","n8n","#ea4b71","images/icons/n8n.svg"],["Stripe","ST","#635bff","images/icons/stripe.svg"],["Lovable","LV","#7c3aed","images/icons/lovable.png"],["Webhooks","WH","#c084fc","images/icons/lu-webhook.svg"]];
const TOOLS_B = [["Conversation AI","AI","#22c55e","images/icons/lu-message-square.svg"],["Voice AI","VX","#f59e0b","images/icons/lu-phone.svg"],["APIs","API","#3b82f6","images/icons/lu-plug.svg"],["Google Drive","GD","#1fa463","images/icons/googledrive.svg"],["OpenAI Whisper","OW","#10a37f","images/icons/openai.svg"],["JSON2Video","J2V","#ec4899","images/icons/lu-clapperboard.svg"],["Metricool","MC","#0ea5e9","images/icons/lu-chart-bar.svg"]];

/* ---------- what I fix ---------- */
const FIXES = [
  ["Automation","Leads go cold before anyone follows up","Automated follow-up that texts and emails new leads straight away and keeps going until they reply."],
  ["AI agents","Calls and chats go unanswered after hours","AI chat and voice agents that answer questions, qualify leads and book appointments around the clock."],
  ["Automation","Onboarding new clients is manual","Automated onboarding that collects details, sends the right messages and sets up the next steps."],
  ["CRM","Leads are scattered across forms and platforms","One CRM with pipelines, tags and forms that keeps every lead in one place."],
  ["Funnels","No page turns visitors into enquiries","Landing pages and websites with clear calls to action, forms and booking calendars."],
  ["Integrations","Your tools do not talk to each other","Integrations through Make, Zapier, n8n and webhooks, so data moves without copy and paste."]
];

/* ---------- projects ---------- */
const PROJECTS = [
  {cat:"funnels", slug:"munoz-construction-website", img:"images/munoz-construction-website.jpg", video:"videos/munoz-construction-website.mp4", poster:"images/munoz-construction-website-poster.jpg", t:"Munoz Construction — contractor website", tag:"Website",
   d:"Lead-focused website for a general contractor in Bayard, NM, with call and free-estimate buttons, services and reviews.",
   ov:"A website for Munoz Construction, a family-operated general contractor in Bayard, New Mexico, built with Lovable. Home, About, Services and Contact pages. The home page opens with a hero that leads with Call and Request Free Estimate buttons, followed by services, customer reviews and a closing call-to-action.",
   impl:["Designed the home hero with Call and Request Free Estimate calls-to-action","Built the About and Services pages — remodeling, additions and carpentry","Built a Contact page with a project request form, business hours and payment methods","Linked the business address to Google Maps for directions","Added a trust bar, a reviews section and a closing call-to-action"],
   out:"A four-page site where every page ends in a way to enquire."},
  {cat:"funnels", slug:"dermatology-clinic-landing-page", img:"images/dermatology-landing-page-cover.jpg", video:"videos/dermatology-landing-page.mp4", poster:"images/dermatology-landing-page.jpg", t:"Dermatology clinic — offer page & booking calendar", tag:"Landing page",
   d:"GoHighLevel landing page with a 10% offer popup form, services, FAQ and an embedded booking calendar.",
   ov:"A landing page for a dermatology clinic built in GoHighLevel. The hero leads with a \"Claim 10% Off Any Service\" call-to-action that opens a popup lead form collecting first name, last name, phone and email. Below it: the clinic's services, an FAQ, and a booking calendar for consultations.",
   impl:["Built the hero section with the 10% offer call-to-action","Set up a popup lead-capture form opened from the offer buttons","Laid out service sections: medical dermatology, cosmetic dermatology, skin rejuvenation and hair restoration","Added an FAQ answering common skin-care questions","Added a booking calendar for scheduling consultations"],
   out:"One page that captures the lead and books the consultation without leaving it."},
  {cat:"funnels", slug:"eye-care-clinic-website", img:"images/eyecare-website-cover.jpg", video:"videos/eyecare-website.mp4", poster:"images/eyecare-website.jpg", t:"Eye care clinic — multi-section website", tag:"Website",
   d:"Multi-section GoHighLevel website for an eye-care clinic with services, eyewear, gallery and a contact form.",
   ov:"A multi-section website for an eye-care clinic built in GoHighLevel. It opens with a \"See the World Clearly With Expert Care\" hero and a Get in Touch button, then moves through key figures, services (eye exams, vision testing and prescription glasses), premium eyewear, an optical gallery and an Instagram section.",
   impl:["Designed the hero section with calls-to-action","Built the services section for eye exams, vision testing and prescription glasses","Added a premium eyewear section and an optical photo gallery","Added an About Us section and an Instagram section","Added a contact form and site navigation"],
   out:"A full clinic site that works as marketing and as a booking funnel."},
  {cat:"funnels", slug:"roofing-company-website", img:"images/apex-roofing-website-cover.jpg", video:"videos/apex-roofing-website.mp4", poster:"images/apex-roofing-website.jpg", t:"Apex Roofing — roofing company website", tag:"Website",
   d:"Roofing company website built around a free-inspection offer, with services, process steps and a request form.",
   ov:"A website for Apex Roofing Solutions built around a free-inspection offer. The page opens with a \"Your Roof. Done Right.\" hero and a Free Inspection button, then shows trust figures, services (including emergency service, gutter systems and solar-ready roofing), a four-step process, the roofing materials used, and a request form.",
   impl:["Designed the hero with a Free Inspection call-to-action and the phone number in the navigation","Added a trust-figures bar and a services section","Laid out the four-step process: free inspection, estimate, installation, walkthrough","Added a materials section","Built a free-inspection request form with contact details and service hours"],
   out:"An offer-led site that turns a visit into an inspection request."},
  {cat:"automation", slug:"customer-followup-email-nurturing", img:"images/customer-followup-email-nurturing.jpg", video:"videos/customer-followup-email-nurturing.mp4", poster:"images/customer-followup-email-nurturing.jpg", t:"Automated customer follow-up & email nurturing", tag:"Workflow",
   d:"Email follow-up workflow with timed delays, reply-based branching and internal notifications.",
   ov:"An automated email follow-up workflow in GoHighLevel to manage contact communication and improve follow-up consistency. The workflow uses timed delays and conditional logic to evaluate contacts and decide the next action — different automation paths depending on whether the contact replied, with scheduled email follow-ups or an internal alert to the team.",
   impl:["Configured workflow triggers and timed delays","Built conditional branches to evaluate contact conditions","Set up automated email follow-up actions","Created separate workflow paths based on conditions","Configured additional waiting periods between follow-ups"],
   out:"A structured follow-up system that automates communication, reduces manual intervention and keeps engagement consistent."},
  {cat:"automation", slug:"conditional-followup-email-nurturing", img:"images/conditional-followup-email-nurturing.jpg", video:"videos/conditional-followup-email-nurturing.mp4", poster:"images/conditional-followup-email-nurturing.jpg", t:"Conditional follow-up & email nurturing", tag:"Workflow",
   d:"Conditional nurturing workflow using timed delays and branching logic to decide each contact's next step.",
   ov:"A conditional email nurturing workflow in GoHighLevel. After an initial 24-hour wait, contacts are evaluated against specific conditions and directed into different paths — an email, a further follow-up interval, or removal from the workflow when they meet the criteria.",
   impl:["Configured timed delays using GoHighLevel Wait actions","Built conditional branches to segment contacts","Set up automated email follow-up actions","Configured additional waiting periods between follow-ups","Implemented workflow removal actions to prevent unnecessary automation","Created separate paths for different contact conditions"],
   out:"Follow-up that adapts to each contact instead of sending everyone the same sequence."},
  {cat:"automation", slug:"automated-lead-capture-nurturing", img:"images/automated-lead-capture-nurturing.jpg", video:"videos/lead-nurture-workflow.mp4", poster:"images/automated-lead-capture-nurturing.jpg", t:"Automated lead capture & nurturing system", tag:"CRM",
   d:"Facebook Lead Ads and website forms feeding one GoHighLevel CRM, with tagging, pipelines and email/SMS follow-up.",
   ov:"An automated lead management and nurturing system in GoHighLevel, integrating Facebook Lead Ads and website contact forms with a centralised CRM. Incoming leads create or update contact records, are organised with tags and pipelines, and trigger email and SMS sequences that acknowledge the enquiry and nurture the prospect.",
   impl:["Facebook Lead Ads and website form integration","Automated lead capture and CRM contact management","Contact tagging and pipeline organisation","Automated email and SMS follow-up sequences","Lead nurturing and engagement workflows","Structured follow-up to reduce missed opportunities"],
   out:"Streamlined lead management, no manual data entry, faster response and a consistent follow-up process."},
  {cat:"ai", slug:"hvac-ai-lead-qualification", img:"images/hvac-ai-lead-qualification.jpg", video:"videos/hvac-ai-agent-demo.mp4", poster:"images/hvac-ai-agent-demo.jpg", sound:true, t:"HVAC AI lead qualification & appointment automation", tag:"AI agent",
   d:"Qualification covering service type, issue, urgency, emergency handling, booking and follow-up.",
   ov:"An HVAC lead-qualification system covering service type, issue, urgency, emergency handling, appointment booking, pipeline movement and follow-up automation.",
   impl:["Qualification logic for emergency cases and standard repairs","Custom fields for the details that matter","Appointment-status conditions","Automated customer and internal notifications"],
   out:"Safe to run unattended: configured never to quote or guess prices, and to respect opt-out and do-not-contact requirements."},
  {cat:"automation", slug:"coaching-onboarding-automation", img:"images/coaching-onboarding-automation.jpg", t:"Coaching onboarding automation", tag:"Workflow",
   d:"Onboarding automation that reduced manual onboarding workload by approximately 50%.",
   ov:"Onboarding automation for a coaching business, reducing manual onboarding workload by approximately 50%.",
   impl:["Structured the CRM stages","Built the follow-up workflows","Set up client communications","Automated task progression"],
   out:"Onboarding steps were handled manually; moving them into structured CRM stages took about half of that manual work off the team."},
  {cat:"ai", slug:"conversational-ai-lead-engagement", img:"images/conversational-ai-lead-engagement.jpg", t:"Conversational AI lead engagement", tag:"AI agent",
   d:"Conversational automation built to improve lead engagement, with a reported ~40% increase.",
   ov:"Conversational automation designed to improve lead engagement for a client workflow.",
   impl:["Implemented the conversational automation","Built the engagement flow the client workflow needed"],
   out:"The client workflow reported an increase of approximately 40% in lead engagement."},
  {cat:"ai", slug:"voice-ai-roofing", img:"images/voice-ai-roofing.jpg", t:"Voice AI agent — roofing", tag:"Voice AI",
   d:"Voice AI agent for roofing leads with 24/7 call coverage, scheduling and routing.",
   ov:"A voice AI agent for handling roofing leads around the clock.",
   impl:["Configured 24/7 call coverage","Appointment scheduling","Call routing","Roofing-specific qualification logic"],
   out:"Roofing leads need industry-specific qualification, so calls are routed and booked correctly rather than handled generically."},
  {cat:"automation", slug:"hvac-followup-billing", img:"images/hvac-followup-billing.jpg", t:"HVAC follow-up & client billing automations", tag:"Workflow",
   d:"Conditional follow-up for unbooked HVAC leads and a status-based client billing pipeline.",
   ov:"Follow-up for HVAC leads who didn't book, plus a billing pipeline for client accounts.",
   impl:["Conditional follow-up logic for unbooked leads","Timed email sequences","Pipeline and tag updates","A billing pipeline organised around Active/Paid, Payment Due Soon, Past Due and On Hold/Cancelled"],
   out:"Billing status visible at a glance, each state with a matching status tag."},
  {cat:"integrations", slug:"multi-platform-content-automation", img:"images/multi-platform-content-automation.jpg", t:"Multi-platform content automation", tag:"Integration",
   d:"Automation that turns source content into captioned social videos and schedules publishing.",
   ov:"An automation workflow that turns source content into captioned social videos and schedules them for publication.",
   impl:["Google Drive as the source","OpenAI Whisper transcription","JSON2Video for captioned video generation","Metricool for scheduled publishing","API-based processing between the steps"],
   out:"Several separate tools working as one pipeline, from Drive to scheduled post."},
{cat:"automation", slug:"zbuyer-real-estate-lead-intake", img:"images/zbuyer-pipeline.jpg", t:"Real estate lead intake system — zBuyer to GoHighLevel", tag:"System build",
d:"A complete GoHighLevel lead intake build: instant text and email response, reply handling, booking confirmation and a 14-day follow-up, tested end to end with a simulated lead.",
ov:"A full lead intake system built inside GoHighLevel from a real brief: one workflow that accepts incoming property leads, creates the contact, responds with a text and email campaign, and keeps following up with call and text reminders based on the conversation — or on silence. The brief came from a real Upwork job post; I built the system as a portfolio demonstration using simulated leads only, so every part could be shown and tested without touching real enquiries. No live client results are claimed.",
impl:["Custom fields for property address, city, price, beds, baths, source detail, buying timeline, financing status, preferred contact method and assigned agent","A dedicated pipeline from New Lead through Attempting Contact, Contacted, Qualified and Viewing or Consultation Booked to Negotiation, Won, Lost and Long Term Nurture","Workflow 01 — lead intake: webhook creates the contact, maps property details, tags the source and status, creates the opportunity, assigns the agent and sends an internal notification","Workflow 01B — simulator intake: the same job from a form, so the system can be tested safely with a simulated lead at any time","Workflow 02 — instant response: personalised text and email about the property, an agent call-now alert, quiet hours from 8 AM to 9 PM","Workflow 03 — reply handling: a reply stops the chasing, alerts the agent to respond personally and sends an acknowledgement","Workflow 04 — appointment handling: booking confirmed by text and email, agent notified, pipeline moved to Viewing or Consultation Booked","Workflow 05 — no response: a 14-day pattern of texts, emails and call alerts that any reply stops, ending in Long Term Nurture instead of losing the lead","Ava, an AI lead assistant that answers property questions from the saved CRM fields, qualifies budget, timeline and financing one question at a time, and hands over to the assigned agent"],
out:"Tested end to end with a simulated lead: contact created with the right owner, tags applied, opportunity in the pipeline at New Lead, quiet hours respected and the 14-day sequence enrolled. A complete intake system — answers every lead fast, follows up for 14 days, stops on reply and keeps every lead visible in one pipeline."}
];

/* ---------- who I work with ---------- */
const ICA = [
  ["Who","Owner-led service businesses, coaches and clinics that already get enquiries but lose some of them to slow or missed follow-up."],
  ["What frustrates them","Calls and messages go unanswered after hours. Leads sit in inboxes, forms and spreadsheets. Follow-up depends on someone remembering."],
  ["What they want","A system that replies fast, books appointments and shows where every lead stands."],
  ["How I help","A CRM with pipelines, automated follow-up, AI chat and voice agents and a booking calendar — set up, tested and documented."]
];
const NICHES = [
  ["Real estate","Lead capture, speed-to-lead follow-up and showing bookings"],
  ["Coaches & consultants","Booking, onboarding and payment follow-up"],
  ["Home services","Plumbing, roofing, HVAC, electrical, cleaning and landscaping"],
  ["Dentists & clinics","Appointment booking, reminders and recall"],
  ["Med spas & skin clinics","Consultation booking and offer follow-up"],
  ["Eye care","Exam booking and reminders"],
  ["Contractors & construction","Estimate requests and project follow-up"],
  ["Law & professional services","Intake forms and consultation booking"],
  ["Fitness & wellness","Trial sign-ups and membership follow-up"],
  ["Insurance & finance","Quote requests and nurture sequences"],
  ["Solar & energy","Lead qualification and site-visit booking"],
  ["Salons & barbershops","Online booking and no-show reminders"]
];

/* ---------- process / journey ---------- */
const STEPS = [
  ["01","Tell me the problem","Share what is slowing the business down and where leads or time are lost."],
  ["02","I map the workflow","I turn it into a clear workflow before building anything."],
  ["03","Built, tested, documented","I test every automation before it goes live and document it so you can maintain it."]
];
const JSTEPS = [
  ["Enquiry arrives","A call, form, chat or ad lead comes in"],
  ["Instant reply","A text or email goes out straight away"],
  ["AI qualifies","Answers questions and asks the key details"],
  ["Appointment booked","On the calendar, with a confirmation"],
  ["Reminders and follow-up","No-shows and quiet leads are chased"],
  ["Review and repeat","Happy customers are asked for a review"]
];

/* ---------- skills / experience ---------- */
const SKILLS = [
  ["CRM & platforms",["GoHighLevel (HighLevel)","CRM Architecture","Pipeline Setup","Memberships & Courses","Other CRM Platforms"]],
  ["Automation",["Workflow Automation","Marketing Automation","Lead Generation & Nurturing","Appointment & Follow-up Automation","Make.com","Zapier","n8n"]],
  ["AI",["AI Agent Development","Conversational AI","Voice AI","AI Automation Workflows"]],
  ["Sales",["Sales Funnels","Landing Pages","Email / SMS Automation"]],
  ["Integrations",["Webhooks","API Integrations","Stripe / Payment Workflows","Databases","Git / GitHub"]],
  ["Admin & support",["Virtual Assistance","Client Communication","Remote Collaboration"]]
];
const EXP = {
  role:"CRM & Automation Specialist", co:"Freelance", loc:"Remote", when:"2022 — Present",
  sum:"Building CRM systems, funnels, automations, AI agents and integrations for online businesses.",
  pts:[
    "Design and implement CRM systems, pipelines, forms, workflows, automations, lead-nurturing sequences and appointment processes for online businesses",
    "Build GoHighLevel funnels, landing pages, forms, pipelines, email/SMS workflows, payment flows, memberships and client onboarding systems",
    "Develop and configure conversational and voice AI agents for lead qualification, customer support, appointment scheduling, routing and follow-up",
    "Connect business applications through Make.com, Zapier, n8n, webhooks, APIs and databases to reduce manual work and keep customer data synchronised",
    "Work remotely with clients, translate business requirements into technical workflows, test automations, troubleshoot issues and document processes"
  ],
  tags:["GoHighLevel","AI Agents","Make.com","Zapier","n8n","Webhooks"]
};
const FACTS = [
  ["Experience","4 years, since 2022"],
  ["Location","Lagos, Nigeria (remote)"],
  ["Education","B.Sc. Computer Science, University of Ibadan (2023)"],
  ["Languages","English · French, German & Spanish (conversational)"],
  ["Status","Open to remote projects"]
];

/* ---------- reviews ---------- */
const REVIEWS = [
  {q:"Samuel delivered exactly what we needed for this project. He built a complete funnel and automation system that is well-structured and easy to manage. Everything was tested and working properly before handover, and he was responsive throughout the process. The system has improved how we capture and follow up with leads. Overall, a very smooth experience.", t:"GoHighLevel Funnel & Automation Expert Needed to Build Advanced CRM + Automation System", d:"April 2026", tags:["Committed to Quality","Clear Communicator","Accountable for Outcomes"]},
  {q:"Samuel has excellent troubleshooting skills. Fixed our GoHighLevel workflow problems fast and made sure everything was working properly before delivery.", t:"Fix GoHighLevel Workflow Issues", d:"May 2026", tags:["Committed to Quality","Solution Oriented","Clear Communicator"]},
  {q:"Excellent work from Samuel, he's very skilled and reliable. He handled the GHL AI setup smoothly and delivered exactly what I needed.", t:"GoHighLevel AI Agent Setup & Automation Specialist", d:"November 2025", tags:["Reliable","Committed to Quality","Solution Oriented"]},
  {q:"Clear roadmap to build go high level a2p, automations and review of lead sources. Reasonable pricing and quick turnaround.", t:"30 minute consultation", d:"August 2026", tags:["Clear Communicator","Detail Oriented"]},
  {q:"Samuel went above and beyond my project requirements and found the best way to do everything. We're ending the contract because the project is complete, but I'm really glad to…", t:"GHL Live Event Registration Flow", d:"July 2026", tags:["Committed to Quality","Detail Oriented","Accountable for Outcomes"]},
  {q:"I had a great experience working with Samuel. He delivered excellent results, was always available, and met all my expectations and deadlines. Communication was smooth throughout the project, and everything…", t:"GHL Funnel & Automation Expert", d:"February 2026", tags:["Reliable","Collaborative","Committed to Quality"]}
];

/* ---------- checklist ---------- */
const CHECKLIST = [
  ["01","Capture","Every enquiry ends up in the same place",[
    "Form, phone call, ad lead, DM and chat all create one contact record.",
    "The lead source is recorded, so you can see which channel brings work.",
    "New leads are tagged and placed in the pipeline automatically, with no manual entry."
  ]],
  ["02","Speed","A lead hears back before it goes cold",[
    "Every new enquiry gets a reply inside a minute, including after hours.",
    "Missed calls get an automatic text back with a booking link.",
    "Quotes and estimates have a follow-up that runs until the customer decides."
  ]],
  ["03","Follow-up","Nothing depends on someone remembering",[
    "Follow-up stops on its own when a contact replies or books.",
    "No-shows get reminders before the appointment and a rebooking path after.",
    "Every completed job ends with an automatic review request."
  ]],
  ["04","Visibility","You can see where every lead stands",[
    "Pipeline stages match how the business actually runs, not a generic template.",
    "You can answer \"where is this lead?\" without asking anyone.",
    "The workflows are written down, so the team can run them without you."
  ]]
];

/* ---------- Q&A: one list for the FAQ page and the AI assistant ----------
 k = how someone might ask it (assistant matching), q = the question shown
 on the page (leave empty to keep it assistant-only), a = the answer.
 Source of truth: AI Assistant Knowledge Base, Part 2 (wins on overlap),
 plus non-overlapping Part 1 entries. Answers are in Samuel's first-person
 voice: when a visitor asks "you", the assistant answers as Samuel's
 representation. Never invent prices, timelines, results or availability. */
const QA = [
{id:"s2-nottechnical", faq:true, k:["not technical","I'm not technical","non-tech","non technical","beginner","simple","easy","explain simply"],
q:"I'm not technical. Can you still help me?",
a:"Yes, I can still help you. Describe the problem in plain words and I'll handle the setup and explain how it works. I document what I build, so you understand it and can maintain it."},

{id:"s2-nocrm", faq:true, k:["no crm","don't have a crm","do not have a crm","where do i start","first step","where to begin","new to this","starting from scratch"],
q:"I don't have a CRM yet. Where do I start?",
a:"The best first step is a short conversation about how enquiries reach you today. I then map the workflow and recommend a simple setup, usually a CRM with a sales pipeline, a booking calendar and automatic follow-up."},

{id:"s2-otherm", faq:false, k:["already use another crm","existing crm","hubspot","salesforce","other tool","keep my crm","switch from","move away from"],
q:"I already use another CRM or tool. Can you work with it?",
a:"Yes, often. I connect tools using Make, Zapier, n8n and webhooks, so you can often keep what already works. Whether moving to GoHighLevel makes sense depends on your setup. Send a short note about what you use and I'll advise."},

{id:"s2-migrate", faq:false, k:["migrate","migration","move my data","move data","import contacts","transfer contacts","move contacts"],
q:"Can you move my data from another CRM?",
a:"Yes, I can discuss moving your contacts and pipelines into GoHighLevel. The details depend on the system you use today, so tell me which one and I'll confirm what's involved."},

{id:"s2-mustghl", faq:false, k:["do i have to use gohighlevel","must i use gohighlevel","must i use ghl","only gohighlevel","platform required"],
q:"Do I have to use GoHighLevel?",
a:"GoHighLevel is my main platform and most of my work is built on it. For other tools I use Make, Zapier and n8n to connect them. If you're not sure what you need, I can recommend a setup."},

{id:"s2-connect", faq:false, k:["connect google sheets","connect calendly","connect stripe","connect whatsapp","connect my tools","connect zapier","connect make","integrate my tools","integrate stripe","integrate whatsapp"],
q:"Can you connect tools like Google Sheets, Calendly, Stripe or WhatsApp?",
a:"Yes. I connect apps through Make, Zapier, n8n, webhooks and APIs. Whether a particular tool can be connected depends on that tool, so tell me which ones and I'll confirm."},

{id:"s2-fixghlmake", faq:false, k:["fix my gohighlevel","fix my ghl","gohighlevel and make","ghl and make","integrate gohighlevel with make","connect gohighlevel to make","fix gohighlevel","repair my ghl","ghl not working"],
q:"Can you help me fix my GoHighLevel and integrate it with Make?",
a:"Yes — that's regular work for me. I fix broken GoHighLevel setups (workflows, pipelines, forms and calendars) and integrate GoHighLevel with Make, Zapier, n8n and webhooks so data moves between your apps automatically. Tell me what's broken or what you want connected, or book a call and I'll scope it: {{cal}}"},

{id:"s2-bigco", faq:false, k:["only for big companies","big company","small business","startup","solo business","too small","company size"],
q:"Is this only for big companies?",
a:"No. I build for owner-led small businesses, coaches, clinics and service companies that get enquiries but lose some to slow or missed follow-up."},

{id:"s2-speedreply", faq:false, k:["how fast can my leads get a reply","how fast leads reply","response time","reply within seconds","instant reply","speed to lead","speed-to-lead"],
q:"How fast can my leads get a reply?",
a:"Automated replies can go out within seconds of an enquiry. The exact timing and message are set up around your business."},

{id:"s2-missedcall", faq:false, k:["missed call","missed calls","text back","text-back","unanswered call","voicemail","missed-call"],
q:"What is missed-call text-back?",
a:"If a call goes unanswered, the system automatically texts the caller so they get a reply straight away, and the conversation lands in your CRM so you can follow up."},

{id:"s2-followupchannels", faq:false, k:["follow-up by text and email","follow up by sms","text and email follow up","send sms and email","follow up over text","follow up by email"],
q:"Can follow-up go out by text and email?",
a:"Yes. Automations can send SMS and email, and an AI chat assistant can answer replies. Consent and opt-outs matter, and I build opt-out handling into follow-up."},

{id:"s2-stopspam", faq:false, k:["keep getting messages","stop messaging","spam my customers","unsubscribe","opt out","opt-out","stop conditions","keep messaging after"],
q:"Will people keep getting messages after they reply or book?",
a:"No. Each workflow is built with stop conditions, so it stops when the person replies, books or opts out."},

{id:"s2-noshow", faq:false, k:["no-shows","no shows","no-show","leads who go quiet","go quiet","nurture sequence","reschedule message","chase no-shows"],
q:"Can it follow up with no-shows and leads who go quiet?",
a:"Yes. A workflow can send a friendly reschedule message to no-shows and a short nurture sequence to leads who have not booked, then stop when they respond."},

{id:"s2-reviewsauto", faq:false, k:["ask customers for reviews","ask for reviews","review request","google reviews","get reviews automatically"],
q:"Can it ask my customers for reviews?",
a:"Yes. A review request can be sent automatically after an appointment or job is completed."},

{id:"s2-leadrecord", faq:false, k:["what happens to each lead","lead in my crm","each lead becomes","lead stages","where every lead stands","track every lead"],
q:"What happens to each lead in my CRM?",
a:"Each enquiry becomes a contact with its source, tags and a place in your sales pipeline, so you can see where every lead stands."},

{id:"s2-editlater", faq:false, k:["change the automations myself","edit workflows myself","update automation later","change later","maintain it myself","handover"],
q:"Can I change the automations myself later?",
a:"Yes. GoHighLevel workflows can be edited inside your account, and I document what I build so you can understand it. Whether changes are included or charged separately is something I'll confirm with you."},

{id:"s2-robot", faq:false, k:["sound like a robot","robot voice","human sounding","natural tone","does ai sound robotic"],
q:"Will the AI sound like a robot?",
a:"No. I set the assistant up with a friendly, natural and concise tone, working from approved information about your business, asking one question at a time. I test it before it goes live."},

{id:"s2-handoff", faq:false, k:["pass a call to me","pass chat to me","handoff","hand off to a person","transfer to a human","escalate to me"],
q:"Can the AI pass a call or chat to me?",
a:"Yes. Handoff rules can send urgent or unclear situations to a person, tag the conversation and notify your team."},

{id:"s2-afterhours", faq:false, k:["outside business hours","after hours","24/7","24 7","at night","on weekends","always on","out of hours"],
q:"Does the AI work outside business hours?",
a:"Yes. AI chat and voice agents can answer after hours, qualify the enquiry and book appointments for you."},

{id:"s2-learn", faq:false, k:["how does the ai learn","learn about my business","train the ai","knowledge base","what information does it need"],
q:"How does the AI learn about my business?",
a:"It works from a written knowledge base of approved answers, such as your services, hours and common questions, built from the details you provide during onboarding."},

{id:"s2-transcripts", faq:false, k:["read what the ai said","conversations saved","transcripts","read chats","chat logs","see ai conversations"],
q:"Can I read what the AI said to my customers?",
a:"Yes. Conversations are saved against the contact in your CRM, so you can read them."},

{id:"s2-ailang", faq:false, k:["can the ai speak other languages","ai in spanish","ai in french","multilingual ai","ai language support","translate chats"],
q:"Can the AI speak other languages?",
a:"Language support depends on the platform and setup. I can confirm which languages work for your case."},

{id:"s2-aiquotes", faq:false, k:["ai give quotes","ai take payments","ai quote prices","price in chat","checkout by ai","ai payments"],
q:"Can the AI give quotes or take payments?",
a:"I don't set the AI up to give prices. It is usually set up to answer approved questions, qualify the lead and book a time. I can tell you what is possible for your case."},

{id:"s2-designweb", faq:false, k:["design the website","only connect things","build a website","build landing pages","landing page build","website design"],
q:"Do you design the website, or only connect things?",
a:"I build landing pages, funnels and websites — for example for a dermatology clinic, an eye-care clinic, a roofing company and a contractor. Design details can be discussed on a call."},

{id:"s2-copy", faq:false, k:["write the copy","copywriting","provide images","provide a logo","images and logo","branding help"],
q:"Do you write the copy and provide images or a logo?",
a:"I'll confirm what you should provide and what I can help with. Please ask me directly, or send a short brief."},

{id:"s2-mobileweb", faq:false, k:["work on phones","mobile friendly","responsive website","phone website","tablet"],
q:"Will my website work on phones?",
a:"Yes. Websites I build are meant to work on phones as well as computers, and pages are checked before handover. I can confirm for your project."},

{id:"s2-formcrm", faq:false, k:["website form feed into crm","form to crm","form into gohighlevel","lead capture form","chat widget to crm","forms create contacts"],
q:"Can my website form feed into my CRM?",
a:"Yes. Forms and chat widgets can create or update the contact, tag where it came from and start the follow-up automatically."},

{id:"s2-hosting", faq:false, k:["who hosts my website","hosting arrangements","domain setup","host my site","dns help"],
q:"Who hosts my website and domain?",
a:"Hosting and domain arrangements depend on the project. I'll explain the options before you decide."},

{id:"s2-seo", faq:false, k:["rank on google","google ranking","seo help","search traffic","help my website rank"],
q:"Can you help my website rank on Google?",
a:"SEO is not something I can promise. Please ask me directly what I can do for your project."},

{id:"s2-datasafe", faq:false, k:["customers data safe","data safe","security of my data","keep data separate","privacy of customer data"],
q:"Is my customers' data safe?",
a:"Your data lives in your own CRM account, and each customer account is kept separate. I work with the access needed for the job. For specifics, I can walk you through my approach."},

{id:"s2-passwords", faq:false, k:["need my passwords","your passwords","share passwords","login credentials","access to my account"],
q:"Will you need my passwords?",
a:"Please don't share passwords in chat. I'll explain how I get the access I need when you speak with me."},

{id:"s2-nda", faq:false, k:["sign an nda","sign a nda","non-disclosure","confidentiality agreement"],
q:"Do you sign an NDA?",
a:"I'll confirm this with you directly before work starts."},

{id:"s2-legaltext", faq:false, k:["legal to text","text customers automatically legally","messaging compliance","sms compliance","a2p","tcpa","consent rules"],
q:"Is it legal to text my customers automatically?",
a:"Messaging rules vary by country and by business. Consent and opt-outs matter, and in some places business messaging numbers must be registered. I build opt-out handling into follow-up, but I'm not a lawyer, so check the rules that apply to you."},

{id:"s2-gdpr", faq:false, k:["gdpr","privacy laws","ccpa","data protection law","comply with privacy"],
q:"Do you comply with GDPR and other privacy laws?",
a:"I can't make legal claims here. Please ask me directly about the privacy rules that apply to your business."},

{id:"s2-timezone", faq:false, k:["what time zone","timezone","time zone","lagos time","when can we talk","west africa time"],
q:"What time zone are you in, and when can we talk?",
a:"I'm in Lagos, Nigeria (West Africa Time, UTC+1). You can pick a slot on the Contact page, or send a message and I'll reply with times."},

{id:"s2-speakdirect", faq:true, k:["speak to you directly","speak to samuel","talk to samuel","call you","contact you directly","your whatsapp","your email"],
q:"Can I speak to Samuel directly?",
a:"Of course. Book a time on the Contact page, message me on WhatsApp at +234 708 311 4946, or email me at shodunkesamuel4@gmail.com."},

{id:"s2-onetime", faq:false, k:["one-time project","monthly arrangement","retainer","ongoing arrangement","one time or monthly"],
q:"Is it a one-time project or a monthly arrangement?",
a:"I'll explain the options when we speak. It depends on what you need."},

{id:"s2-guarantee", faq:false, k:["offer guarantees","guarantees or refunds","refund policy","money back","warranty"],
q:"Do you offer guarantees or refunds?",
a:"I can't promise guarantees or refund terms here. I'll confirm my terms in writing before work starts."},

{id:"s2-contract", faq:false, k:["will there be a contract","contract before","sign a contract","agreement terms"],
q:"Will there be a contract?",
a:"I'll confirm how agreements are handled before work starts."},

{id:"s2-startrightaway", faq:false, k:["start right away","start immediately","how soon can you start","start date","rush job","urgent start"],
q:"Can you start right away?",
a:"Availability changes. Please send a short brief or book a time and I'll tell you when I can start."},

{id:"s2-unhappy", faq:false, k:["not happy with the result","revisions","dissatisfied","what if i don't like it","complaint about work"],
q:"What if I'm not happy with the result?",
a:"I don't want to guess about this ahead of time. I'll explain how revisions and changes are handled before you commit."},

{id:"s2-results", faq:false, k:["what results can i expect","expected results","roi","will it work","outcome expectations"],
q:"What results can I expect?",
a:"I don't promise specific numbers, because results depend on your business. The aim is that no enquiry goes unanswered and you can see every lead and booking in one place. Useful things to track are reply time, booked appointments and missed leads."},

{id:"s2-moreleads", faq:false, k:["get me more leads","more leads","grow leads","bring customers","advertising help","ads help"],
q:"Will this get me more leads?",
a:"Automation helps you keep and book more of the enquiries you already get. For creating new leads through advertising, please ask me directly what I can do."},

{id:"s2-realprojects", faq:false, k:["projects real client work","are projects real","portfolio real","genuine work","fake projects","demo projects"],
q:"Are the projects on your site real client work?",
a:"The Projects page shows builds with video walkthroughs, and the white-label case study is clearly labelled as a portfolio simulation. For details on any specific project, please ask me."},

{id:"s2-closestproject", faq:false, k:["closest to my business","similar project","example for my industry","relevant example","project like mine"],
q:"Which project is closest to my business?",
a:"Tell me your business type and I'll point you to the closest example. My site has examples for home services (HVAC and roofing), clinics, contractors and coaching."},

{id:"s2-pastclient", faq:false, k:["talk to a past client","past client reference","speak to a client","client reference call"],
q:"Can I talk to a past client?",
a:"I can't arrange that myself here. I can tell you what is possible."},

{id:"s2-reviewsask", faq:false, k:["read client reviews","where are reviews","upwork reviews","client testimonials","your reviews"],
q:"Where can I read client reviews?",
a:"On my home page, where my Upwork reviews are shown word for word."},

{id:"s2-botidentity", faq:false, k:["are you a real person","are you a bot","who am i talking to","are you samuel","you a robot","am i talking to a bot"],
q:"Are you a real person or a bot?",
a:"I'm Samuel's AI assistant, built to represent Samuel here — I'm not Samuel himself live in chat. I answer Samuel's approved questions, and I can pass your message to Samuel or help you book a time."},

{id:"s2-human", faq:false, k:["speak to a human","talk to a person","real person please","connect me to samuel","talk to someone real"],
q:"Can I speak to a human?",
a:"Yes. I can take your name and contact details so Samuel can reply personally, or you can book a call on the Contact page or message Samuel on WhatsApp."},

{id:"s2-customapp", faq:false, k:["custom apps","custom software","build an app","mobile app development","custom development"],
q:"Do you build custom apps or software?",
a:"My focus is CRM, automation, AI agents and websites. For custom software, please ask me directly what is possible."},

{id:"s2-training", faq:false, k:["offer training","offer courses","teach me","mentor me","training courses","learn gohighlevel"],
q:"Do you offer training or courses?",
a:"I don't have information on training or courses here. Leave your name and email, or book a call, and Samuel can confirm what's available."},

{id:"p1-who", faq:true, k:["who are you and what do you do","what do you do","introduce yourself","about samuel","tell me about yourself"],
q:"Who are you and what do you do?",
a:"I'm Samuel Shodunke, a CRM and Automation Specialist and AI Agent Developer. I build CRM systems, sales funnels, follow-up automations, AI chat and voice agents, websites and integrations that turn business processes into reliable, automated systems."},

{id:"p1-based", faq:false, k:["where are you based","based in lagos","work remotely","remote work","where is samuel located"],
q:"Where are you based, and do you work remotely?",
a:"I'm based in Lagos, Nigeria, and I work remotely with clients."},

{id:"p1-experience", faq:false, k:["how long have you been doing this","years of experience","background","education","studied","university of ibadan","computer science degree"],
q:"How long have you been doing this?",
a:"About four years of remote experience. I've worked as a freelance CRM and automation specialist since 2022. I studied Computer Science at the University of Ibadan and graduated with a B.Sc. in 2023."},

{id:"p1-languages", faq:false, k:["what languages do you work in","languages do you speak","do you speak french","do you speak spanish","do you speak german","speak german","conversational french","your languages"],
q:"Which languages can you work in?",
a:"English is my working language, and I can also hold a conversation with you in French, German or Spanish."},

{id:"p1-services", faq:true, k:["what services do you offer","your services","services offered","what do you offer"],
q:"What services do you offer?",
a:"CRM setup with pipelines, forms and tags; automated email and SMS follow-up; sales funnels and landing pages; websites; AI chat and voice agents; client onboarding systems; and integrations between your tools."},

{id:"p1-tools", faq:false, k:["which tools do you use","your tools","tools you use","mainly gohighlevel","what platforms","your stack"],
q:"Which tools do you use?",
a:"Mainly GoHighLevel (HighLevel), plus Make.com, Zapier, n8n, webhooks, APIs and databases to keep customer data in sync."},

{id:"p1-websitebuild", faq:false, k:["build a website or landing page","landing pages for clinics","roofing company website","contractor website","eye care website"],
q:"Can you build a website or landing page?",
a:"Yes. My portfolio includes landing pages and websites for a dermatology clinic, an eye-care clinic, a roofing company and a contractor, with call buttons, forms and booking calendars."},

{id:"p1-connecttools", faq:false, k:["connect my tools together","without copy and pasting","tools talk to each other","sync my apps","sync data between apps"],
q:"Can you connect my tools together?",
a:"Yes. I use Make, Zapier, n8n and webhooks so information moves between your apps without copying and pasting."},

{id:"p1-aianswer", faq:false, k:["set up ai to answer my calls","ai to answer messages","answer calls for me","answer messages automatically","ai receptionist setup"],
q:"Can you set up AI to answer my calls or messages?",
a:"Yes. I set up conversational AI for chat and text and voice AI for phone calls. They answer approved questions, qualify leads, book appointments and update the CRM, and hand over to a person when needed."},

{id:"p1-voicevsconv", faq:false, k:["difference between voice ai and conversation ai","voice ai vs conversation ai","voice ai or chat ai","difference between voice and chat"],
q:"What is the difference between Voice AI and Conversation AI?",
a:"Voice AI answers phone calls in real time, one question at a time, which is useful for missed calls and urgent requests. Conversation AI handles web chat, text messages and supported messaging channels, and can pause, reply later and send links. Both can update the same CRM contact record."},

{id:"p1-fixsetup", faq:false, k:["fix a setup i already have","improve my existing setup","fix my current system","take over my setup","my gohighlevel is a mess"],
q:"Can you fix or improve a setup I already have?",
a:"Yes, in many cases. The best next step is to send a short note describing what you have and what isn't working, and I'll advise."},

{id:"p1-agency", faq:false, k:["work with agencies","white-label systems","white label saas","build for my clients","agency work"],
q:"Do you work with agencies or build white-label systems?",
a:"I've written a case study on a white-label SaaS CRM built on GoHighLevel. It is a self-directed portfolio simulation, not client work. For agency or white-label projects, please contact me directly."},

{id:"p1-industries", faq:true, k:["industries you work with","which industries","my kind of business","do you work with my industry","who do you work with","niches you serve"],
q:"Does Samuel work with my kind of business?",
a:"I build for owner-led businesses in these industries: real estate; coaches and consultants; home services (plumbing, roofing, HVAC, electrical, cleaning and landscaping); dentists and clinics; med spas and skin clinics; eye care; contractors and construction; law and professional services; fitness and wellness; insurance and finance; solar and energy; and salons and barbershops. If your industry isn't listed, book a call and I'll tell you honestly whether I can help: {{cal}}"},

{id:"p1-examples", faq:false, k:["see examples of your work","show me examples","can i see your work","portfolio page"],
q:"Can I see examples of Samuel's work?",
a:"Yes. The Projects page at samuelshodunke.com shows automation workflows, AI agents and websites, many with videos. There are also Upwork client reviews on my home page."},

{id:"p1-processstart", faq:false, k:["how does a project start","project start","how to begin a project","first step with you"],
q:"How does a project start?",
a:"It starts with a short conversation or a written brief about what is slowing your business down. I map the workflow first, then build, test every automation before it goes live, and document it so you can maintain it."},

{id:"p1-needfromyou", faq:false, k:["what do you need from me","information you need","what access do you need","brief requirements"],
q:"What do you need from me?",
a:"A description of your business, where leads come from, what happens to them today, and access to the tools involved. I'll confirm the exact list after our first conversation."},

{id:"p1-understand", faq:false, k:["will i understand how it works","explain how it works afterwards","documented so i understand","maintain it myself afterwards"],
q:"Will I understand how it works afterwards?",
a:"Yes. I document the processes so clients understand and can maintain their systems, and I keep clients informed while I work."},

{id:"p1-ownership", faq:false, k:["do i own what you build","ownership of the system","who owns the crm","own my data and system"],
q:"Do I own what Samuel builds?",
a:"I don't want to guess about ownership. I'll explain this clearly before work begins."},

{id:"p1-support", faq:false, k:["support after launch","after launch support","ongoing support","support options"],
q:"Do you offer support after launch?",
a:"Yes, I can advise on support options after launch. Ask me on a call and I'll explain what's available for your project: {{cal}}"},

{id:"p1-pricing", faq:true, k:["how much do you charge","your pricing","cost of your services","how much does it cost","price list"],
q:"How much does Samuel charge?",
a:"Pricing depends on what you need. Send a short brief or book a call, and I'll give you a quote. I won't guess a figure here."},

{id:"p1-timeline", faq:false, k:["how long does a typical project take","typical project timeline","project duration","how long will it take"],
q:"How long does a typical project take?",
a:"It depends on the size of the project. I can give you a realistic timeline after hearing what you need."},

{id:"p1-deposit", faq:false, k:["take a deposit","deposit required","how do i pay you","payment terms","pay upfront"],
q:"Do you take a deposit, and how do I pay?",
a:"I'll explain payment terms when I send you a quote, in writing, before anything starts."},

{id:"p1-ghlpay", faq:false, k:["pay for gohighlevel myself","ghl subscription cost","gohighlevel subscription separate","who pays for ghl"],
q:"Do I pay for GoHighLevel myself?",
a:"GoHighLevel is a separate subscription. I can explain what you would need during our first conversation."},

{id:"p1-freecall", faq:false, k:["free call","free audit","free consultation","free discovery call","audit of my setup"],
q:"Is there a free call or a free audit?",
a:"Yes — you can book a free 30-minute call, or send a short brief through the Contact page and I'll reply with next steps."},

{id:"p1-aimistakes", faq:false, k:["will the ai make mistakes","ai can't answer","if ai doesn't know","ai makes mistakes","ai hallucinates"],
q:"Will the AI make mistakes? What happens when it can't answer?",
a:"The AI answers only from approved information. If it doesn't know, it says so and offers to take a message or connect you with a person. It never invents prices or availability."},

{id:"p1-aibookcrm", faq:false, k:["ai book appointments and update crm","can ai book appointments","ai updates my crm","ai check availability"],
q:"Can the AI book appointments and update my CRM?",
a:"Yes. It can check availability where the calendar allows, confirm details before booking, then create or update the contact, add tags and move the lead through the pipeline. I never claim a booking is made unless it's confirmed."},

{id:"p1-smsreg", faq:false, k:["sms registration","messaging compliance","a2p registration","10dlc registration","sms legal registration"],
q:"Does Samuel handle SMS registration and messaging compliance?",
a:"Messaging rules and registration depend on each business. I can advise on what applies to you."},

{id:"p1-reviewsproof", faq:false, k:["have client reviews","five-star reviews","reviews proof","upwork five star"],
q:"Does Samuel have client reviews?",
a:"Yes. I have five-star Upwork reviews from clients, shown word for word on the home page of samuelshodunke.com."},

{id:"p1-whitelabelreal", faq:false, k:["white-label case study real","case study real client work","is the case study real","invented company case study"],
q:"Is the white-label case study real client work?",
a:"No. It is a self-directed portfolio simulation inspired by a real job requirement. The company and customers in it are invented, and it makes no claim about customer numbers, revenue or results. My website labels it clearly."},

{id:"p1-contact", faq:false, k:["how do i get in touch","book a call with you","contact details","send you a brief"],
q:"How do I get in touch or book a call?",
a:"Use the Contact page at samuelshodunke.com to send a short brief, message me on WhatsApp at +234 708 311 4946, or email me at shodunkesamuel4@gmail.com. You can also book directly here: {{cal}}"},

{id:"p1-replyspeed", faq:false, k:["how fast do you reply","when will you reply","reply speed","hear back from you"],
q:"How fast does Samuel reply?",
a:"I'll reply as soon as I can. Booking a call is faster than waiting on an email — you can see my free slots straight away: {{cal}}"},

{id:"fallback", faq:false, k:[],
q:"",
a:"I'm not sure about that, and I don't want to guess. That one isn't in my approved answers, so the safest next step is a short call with me directly — book a time here: {{cal}} — or leave your name and email and I'll reply personally."},

{id:"greet", faq:false, k:["hi","hello","hey","good morning","good afternoon","good evening","good day"],
q:"",
a:"Hello! I can answer questions about my CRM, automation and AI services, or help you book a time. What can I help you with?"},

{id:"thanks", faq:false, k:["thanks","thank you","appreciate","cheers","great thanks"],
q:"",
a:"You're welcome. If you'd rather talk to me directly, {{cal}} shows my free slots, or {{email}} reaches me."}
];
