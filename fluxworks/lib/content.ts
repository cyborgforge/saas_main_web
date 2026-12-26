export const TRUST_POINTS = [
  { id: "gst", label: "GST-Ready Invoicing", detail: "E-invoice and e-way bills" },
  { id: "offline", label: "Offline-First Billing", detail: "Auto-sync on reconnect" },
  { id: "access", label: "Role-Based Access", detail: "Outlet and bin permissions" },
  { id: "support", label: "24×7 Support", detail: "Phone, WhatsApp, and onsite" },
  { id: "sync", label: "Seamless integration", detail: "Between our app ecosystem" },
] as const;

export const LANDING_PRODUCTS = [
  {
    id: "erp",
    title: "ERP",
    description: "Unified double-entry accounting, multi-location stock ledgers, purchasing, and role-based operations.",
    summary: "Unified double-entry accounting, multi-location stock ledgers, purchasing, and role-based operations.",
    points: ["Double-entry books", "Multi-location stock ledgers", "Role-based operations"],
    badge: "Included in Growth Plan",
  },
  {
    id: "pos",
    title: "POS billing app",
    description: "Fast barcode and UPI QR checkout with offline-first billing that prints thermal receipts during internet outages and syncs automatically once back online. Loyalty and WhatsApp e-bills stay on the same invoice.",
    summary: "Fast barcode checkout with offline-first billing that syncs automatically once back online.",
    points: ["Barcode and UPI QR checkout", "Offline thermal receipts", "WhatsApp e-bills"],
    badge: "Windows · Android · iPad",
  },
  {
    id: "invoice",
    title: "Complete Invoicing app",
    description: "GST-ready invoicing, e-invoices, e-way bills, credit/debit notes, and payment tracking with WhatsApp reminders.",
    summary: "GST-ready invoicing, e-invoices, credit/debit notes, and automated payment tracking.",
    points: ["E-invoice and e-way bills", "Credit and debit notes", "Payment reminders"],
    badge: "IRP Direct Sync",
  },
  {
    id: "warehouse",
    title: "Warehouse management software",
    description: "Bin-level tracking, GRNs, pick-pack-ship workflows, and batch/serial allocation across sites.",
    summary: "Bin-level tracking, GRNs, pick-pack-ship workflows, and batch/serial allocation across sites.",
    points: ["Bin-level tracking", "GRN and pick-pack-ship", "Batch and serial allocation"],
    badge: "Handheld RF Ready",
  },
  {
    id: "crm",
    title: "CRM",
    description: "Track leads, quotations, follow-ups, and repeat orders tied directly to customer purchase history, with WhatsApp follow-up.",
    summary: "Track leads, quotations, follow-ups, and repeat orders tied directly to customer purchase history.",
    points: ["Lead and quotation tracking", "Repeat-order follow-up", "WhatsApp reminders"],
    badge: "WhatsApp Integrated",
  },
  {
    id: "delivery",
    title: "Smart Delivery App",
    description: "Dispatch orders, track riders live, capture proof of delivery, and reconcile COD automatically.",
    summary: "Dispatch orders, track riders live, capture proof of delivery, and reconcile COD automatically.",
    points: ["Live rider tracking", "Proof of delivery", "COD reconciliation"],
    badge: "Rider Android App",
  },
  {
    id: "payroll",
    title: "HR and Payroll",
    description: "Automated attendance, shifts, statutory payroll for PF, ESIC, and PT, and direct ledger posting for multi-branch teams.",
    summary: "Automated attendance, shifts, statutory payroll, and direct ledger posting, built for multi-branch teams.",
    points: ["Attendance and shifts", "PF, ESIC, and PT", "Ledger posting"],
    badge: "Biometric Sync",
  },
  {
    id: "consult",
    title: "Online medical consultation app",
    description: "Online medical consultation, digital prescriptions, and routing to the pharmacy counter on the same customer and operating record.",
    summary: "Online consultation, digital prescriptions, and routing to the pharmacy counter on the same customer record.",
    points: ["Online consultation", "Digital prescriptions", "Pharmacy counter routing"],
    badge: "ABDM Ready",
  },
] as const;

export const LANDING_SUITES = [
  {
    id: "retail",
    title: "Retail solutions",
    summary: "POS billing, invoicing, and CRM for single stores and departmental floors.",
    apps: ["POS billing app", "Complete Invoicing app", "CRM"],
    description: "POS billing, complete invoicing, and CRM for single stores and departmental floors that need checkout, GST, and repeat-customer follow-up on one ledger.",
  },
  {
    id: "automation",
    title: "Business automation",
    summary: "ERP, CRM, and payroll for accounting, follow-up, and statutory payroll on one record.",
    apps: ["ERP", "CRM", "HR and Payroll"],
    description: "ERP, CRM, and payroll for teams that need accounting, purchasing follow-up, and statutory payroll without moving data between separate tools.",
  },
  {
    id: "pharmacy",
    title: "Pharmacy management suite",
    summary: "POS, batch stock, and consultation so clinic prescriptions reach the pharmacy counter.",
    apps: ["POS billing app", "Complete Invoicing app", "Warehouse management software", "Online medical consultation app"],
    description: "POS, invoicing, warehouse batch control, and online medical consultation, so clinic prescriptions can route to the pharmacy counter.",
  },
  {
    id: "warehouse",
    title: "Warehouse management suite",
    summary: "ERP, warehouse, delivery, and payroll for distribution hubs and high-volume fulfilment.",
    apps: ["ERP", "Warehouse management software", "Smart Delivery App", "HR and Payroll"],
    description: "ERP, warehouse, smart delivery, and payroll for distribution hubs and high-volume fulfilment sites with dispatch and COD close.",
  },
] as const;

export const LANDING_SOLUTIONS = [
  {
    id: "retail",
    title: "Retail",
    summary: "Built for single-store fast barcode checkout, offline-first sync, GST filing, customer loyalty, and inventory management.",
    chips: ["Barcode checkout", "Offline sync", "GST filing"],
    description: "Fast barcode checkout, offline-first sync, GST filing, customer loyalty, and live inventory management.",
  },
  {
    id: "chain",
    title: "Chain of outlets",
    summary: "Centralized price lists, inter-branch stock transfers, outlet-scoped role-based access, and consolidated P&L.",
    chips: ["Central prices", "Stock transfers", "Outlet roles"],
    description: "Centralized price lists, inter-branch stock transfers, outlet-scoped role-based access, and consolidated P&L.",
  },
  {
    id: "distribution",
    title: "Multi storage and distribution",
    summary: "Built for distributors managing backrooms, regional hubs, and transit stock using ERP, warehouse management, and the Smart Delivery App.",
    chips: ["Backrooms", "Regional hubs", "Transit stock"],
    description: "Built for distributors managing backrooms, regional hubs, and transit stock using ERP, Warehouse Management Software, and the Smart Delivery App.",
  },
  {
    id: "warehouse",
    title: "Enterprise warehouse",
    summary: "Built for high-volume facilities requiring putaway, QC, quarantine, picking, dispatch, role-based access, and full audit trails.",
    chips: ["Putaway and QC", "Quarantine", "Audit trails"],
    description: "Built for high-volume facilities requiring multi-stage workflows (putaway, QC, quarantine, picking, dispatch), granular Role-Based Access, and full audit trails.",
  },
] as const;

export const LANDING_DOMAINS = [
  {
    id: "supermarket",
    title: "Supermarkets and Departmental Stores",
    summary: "Fast counter checkout, barcode pricing, loyalty and CRM, GST returns, and automated replenishment across branches.",
    chips: ["Weighing scales", "Loyalty", "Min/max stock"],
    description: "Fast counter checkout, barcode and weighing-scale billing, loyalty/CRM, GST returns, and min/max replenishment across branches, so weekend rush queues keep moving.",
    points: ["Weighing scale sync for barcode and loose-item billing", "Min/max stock triggers per aisle"],
    image: "/domain-retail.jpg",
    alt: "Retail operations team reviewing store activity",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    summary: "Batch and expiry FEFO tracking, cold-storage and quarantine stock states, schedule drug compliance logs, and substitute lookup.",
    chips: ["FEFO batches", "Quarantine stock", "Schedule H/H1"],
    description: "Batch and expiry (FEFO) tracking, cold-storage/quarantine stock states, Schedule H/H1 compliance logs, and salt-matched substitute lookup.",
    image: "/domain-operations.jpg",
    alt: "Pharmacy and warehouse stock control on the operating floor",
  },
  {
    id: "cold-chain",
    title: "Cold-Chain & Perishables (Food, Dairy, Floral)",
    summary: "Temperature-zone states, shelf-life decay alerts, and rapid-dispatch routing where hours matter more than SKUs.",
    chips: ["Temp zones", "Shelf-life alerts", "Rapid dispatch"],
    description: "Temperature-zone states, shelf-life decay alerts, and rapid-dispatch routing where hours matter more than SKUs.",
    image: "/domain-operations.jpg",
    alt: "Cold-chain and perishable stock handling in a warehouse",
  },
  {
    id: "omnichannel",
    title: "Omnichannel & Quick-Commerce Micro-Fulfillment",
    summary: "Dark-store stock reservations, real-time rider handoffs, and unified online and offline inventory locks.",
    chips: ["Dark-store reserve", "Rider handoff", "Online/offline stock"],
    description: "Dark-store stock reservations, real-time rider handoffs, and unified online/offline inventory locks.",
    image: "/domain-retail.jpg",
    alt: "Omnichannel operations team reviewing live order and inventory activity",
  },
] as const;

export const USES = [
  {
    id: "stores",
    title: "Single stores and departmental floors",
    summary: "Counter billing, inventory, loyalty, and GST returns for a single store or departmental floor.",
    chips: ["Counter billing", "Inventory", "Loyalty"],
  },
  {
    id: "chains",
    title: "Outlet chains",
    summary: "Central prices, stock transfers, outlet roles, and branch profit and loss for outlet chains.",
    chips: ["Central prices", "Transfers", "Branch P&L"],
  },
  {
    id: "pharmacy",
    title: "Pharmacies and clinics",
    summary: "FEFO batches, Schedule H logs, and clinic consults routed to the pharmacy counter.",
    chips: ["FEFO batches", "Schedule H/H1", "Clinic routing"],
  },
  {
    id: "hubs",
    title: "Distribution hubs and warehouses",
    summary: "Bin control, dispatch, and audit trails for distribution hubs and warehouses.",
    chips: ["Bin control", "Dispatch", "Audit trails"],
  },
] as const;

export const USAGE_STATS = [
  { value: "42,800+", label: "Indian SMBs" },
  { value: "1.4M+", label: "App downloads" },
  { value: "₹999/mo", label: "Per outlet" },
] as const;

export const SECTION_LINKS = [
  { href: "/#products", label: "Products" },
  { href: "/#compare", label: "With vs Without" },
  { href: "/#solutions", label: "Solutions & Domains" },
  { href: "/#ai", label: "Flux AI" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const AI_ALERT =
  "14 pharmacy batches expire within 30 days across Pune and Nashik. ₹1,84,200 stock value flagged for priority return.";

export const AI_CHIPS = ["Expiry alerts", "GSTR-2B match", "Auto-reorder"] as const;

export const AI_FEATURES = [
  {
    id: "fefo",
    title: "FEFO expiry radar",
    summary: "Flag slow batches 60 days ahead",
    alert: "14 pharmacy batches expire within 30 days across Pune and Nashik.",
  },
  {
    id: "reorder",
    title: "Smart replenishment",
    summary: "Forecast festival and weekend demand",
    alert: "Kaveri Mart weekend demand is 18% above the current transfer plan.",
  },
  {
    id: "gst",
    title: "GSTR-2B match",
    summary: "Catch invoice mismatches before filing",
    alert: "6 purchase invoices do not match GSTR-2B for the current period.",
  },
  {
    id: "cold",
    title: "Cold-chain drift",
    summary: "Spot temperature exceptions before dispatch",
    alert: "Dairy bay 2 drifted above the set temperature for 22 minutes.",
  },
] as const;

export const COMPANY_ABOUT = {
  heading: "Built in Tamil Nadu. Engineered for every Indian pin code.",
  body: "Founded in 2021 by retail engineers and chartered accountants, Fluxworks is an independent, bootstrapped team of 180+ specialists across Bengaluru, Pune, and Hyderabad. Fluxworks does not sell ads or monetize supplier data. The work is keeping counters, warehouses, and ledgers running.",
} as const;

export const LANDING_ABOUT = {
  heading: "Built in Tamil Nadu",
  body: "Founded in 2021, Fluxworks builds SaaS for retail, pharmacy, warehouse, and clinic operations from Tamil Nadu. The team keeps counters, warehouses, and ledgers running, without ads or supplier-data sales.",
} as const;

export const COMPANY_FACTS = [
  { value: "2021", label: "Founded" },
  { value: "180+", label: "Specialists" },
  { value: "3 cities", label: "Bengaluru, Pune, Hyderabad" },
  { value: "Tamil Nadu", label: "Registered office" },
] as const;

export const CONTACT_DETAILS = {
  supportEmail: "support@fluxwork.in",
  salesEmail: "fluxworks.it@gmail.com",
  phone: "+91 9363400322",
  office: "First Floor, No.176A, Palai Road, Thoothukudi District, Tamil Nadu-628008",
  hours: ["Monday - Friday: 9:00 AM - 6:00 PM IST", "Saturday: 10:00 AM - 4:00 PM IST", "Sunday: Closed"],
  supportLine: "24×7 Support: Phone, WhatsApp, and onsite",
  demoLine: "Book a 20-minute live demo with an industry specialist.",
  priceLine: "From ₹999/mo per outlet",
} as const;

export { CONTACT_PRODUCTS } from "./contact";

export const CLIENT_NAMES = [
  "ArogyaMed",
  "Narmada Fresh",
  "Vindhya Cold",
  "Dakshin Hub",
  "Kaveri Mart",
  "Sahyadri Agro",
] as const;

export const REVIEW_SCORES = [
  { source: "G2 Crowd", category: "ERP and POS", score: "4.8 / 5.0", count: "1,420+" },
  { source: "Capterra", category: "Verified reviews", score: "4.9 / 5.0", count: "890+" },
  { source: "SoftwareSuggest", category: "Buyer ratings", score: "4.8 / 5.0", count: "2,150+" },
  { source: "Google Play Store", category: "Mobile apps", score: "4.7 / 5.0", count: "18.4K" },
] as const;

export const VALUES = [
  {
    title: "Zero data lock-in",
    detail: "Export item master, GST ledgers, and customer history anytime.",
    chips: ["CSV", "JSON", "Full history"],
  },
  {
    title: "Honest rupee pricing",
    detail: "From ₹999/mo per outlet. No hidden invoice fees.",
    chips: ["No invoice fees", "No hardware lock-in"],
  },
  {
    title: "Privacy-first ledger",
    detail: "Supplier margins and customer lists stay encrypted in India.",
    chips: ["Mumbai", "Hyderabad"],
  },
  {
    title: "Multilingual 24×7 care",
    detail: "Phone and WhatsApp support in six Indian languages.",
    chips: ["English", "Hindi", "Tamil", "Telugu"],
  },
] as const;

export const AWARDS = [
  { title: "NASSCOM Emerge 50", detail: "Enterprise SaaS Winner" },
  { title: "G2 High Performer", detail: "India Mid-Market ERP 2026" },
  { title: "Retail Tech Excellence", detail: "Best Offline POS Suite" },
  { title: "ISO 27001 and CERT-In", detail: "Indian data residency" },
] as const;

export const TESTIMONIALS = [
  {
    id: "kaveri",
    quote:
      "Our billing counters used to freeze every time broadband dropped. With Fluxworks offline-first POS, we billed 640 customers on Diwali eve without a single hold-up.",
    name: "Rajesh Kulkarni",
    role: "Founder, Kaveri Supermart",
    context: "4 outlets, Pune",
  },
  {
    id: "arogyamed",
    quote:
      "FEFO batch alerts and Schedule H compliance logs cut our expired-stock write-offs by 68% in the first quarter. Substitute lookup takes two seconds.",
    name: "Dr. Ananya Nair",
    role: "Director, ArogyaMed Pharmacy",
    context: "Bengaluru",
  },
  {
    id: "vindhya",
    quote:
      "Connecting bin-level WMS with the Smart Delivery App meant our riders reconcile ₹3.2L in daily COD before they even park their vans.",
    name: "Vikram Patel",
    role: "Operations Head, Vindhya ColdChain",
    context: "Surat",
  },
] as const;

export const FAQS = [
  {
    question: "Does POS billing work when store Wi-Fi goes down?",
    answer:
      "Yes. Each counter keeps the active SKU catalog, batch prices, and GST rules locally, prints thermal receipts offline, and reconciles invoices, stock, and payment status once connectivity returns.",
  },
  {
    question: "How fast can we migrate from spreadsheets or a legacy billing tool?",
    answer:
      "Most single-store and multi-branch teams go live in 48 hours using the guided Excel/CSV importer for item masters, opening stock batches, and GST party ledgers.",
  },
  {
    question: "Can we start with POS or invoicing and add warehouse later?",
    answer:
      "Yes. Fluxworks products share the same operating record. Warehouse, delivery, payroll, or consultation can be added later without re-entering item, stock, or customer data.",
  },
  {
    question: "Does it support pharmacy Schedule H/H1 logs and FEFO expiry?",
    answer:
      "Yes. Pharmacy workflows enforce FEFO batch picking, track cold-storage and quarantine stock states, log Schedule H/H1 compliance, and suggest salt-matched substitutes.",
  },
  {
    question: "Which products and suites are included?",
    answer:
      "Fluxworks provides ERP, POS billing, complete invoicing, warehouse management, CRM, smart delivery, HR and payroll, and online medical consultation, organised as retail, business automation, pharmacy, and warehouse suites.",
  },
  {
    question: "How does implementation start?",
    answer:
      "Book a 20-minute live demonstration. The Fluxworks team reviews billing, warehouse, and GST workflows against the outlets and modules required for go-live.",
  },
] as const;

export const FOOTER_PRODUCTS = [
  { href: "/product", label: "ERP" },
  { href: "/product", label: "POS billing" },
  { href: "/product", label: "Complete invoicing" },
  { href: "/product", label: "Warehouse management" },
  { href: "/product", label: "CRM" },
  { href: "/product", label: "Smart delivery" },
  { href: "/product", label: "HR and payroll" },
  { href: "/product", label: "Online medical consultation" },
] as const;

export const FOOTER_SOLUTIONS = [
  { href: "/product", label: "Retail solutions" },
  { href: "/product", label: "Business automation" },
  { href: "/product", label: "Pharmacy management suite" },
  { href: "/product", label: "Warehouse management suite" },
] as const;

export const FOOTER_COMPANY = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
  { href: "/product", label: "Product" },
  { href: "/privacy", label: "Privacy" },
] as const;

export const FOOTER_SOCIAL = [
  { href: "https://twitter.com", label: "Twitter" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
] as const;

export const BUILDER_BUSINESSES = [
  { id: "retail", label: "Retail solutions", modules: ["pos", "invoice", "crm"] },
  { id: "automation", label: "Business automation", modules: ["erp", "crm", "payroll"] },
  { id: "pharmacy", label: "Pharmacy management suite", modules: ["pos", "invoice", "warehouse", "consult"] },
  { id: "warehouse", label: "Warehouse management suite", modules: ["erp", "warehouse", "delivery", "payroll"] },
] as const;

export const BUILDER_MODULES = [
  { id: "erp", label: "ERP", detail: "Accounting, purchasing, and stock ledgers." },
  { id: "pos", label: "POS billing", detail: "Barcode checkout, offline billing, and WhatsApp e-bill." },
  { id: "invoice", label: "Complete invoicing", detail: "GST invoices, e-way bills, and payment reminders." },
  { id: "warehouse", label: "Warehouse", detail: "Bins, receipts, and dispatch." },
  { id: "crm", label: "CRM", detail: "Leads, quotations, and follow-ups." },
  { id: "delivery", label: "Smart delivery", detail: "Dispatch and delivery close." },
  { id: "payroll", label: "HR and payroll", detail: "Attendance, PF, ESIC, and PT." },
  { id: "consult", label: "Online medical consultation", detail: "Clinic consults routed to pharmacy." },
] as const;
