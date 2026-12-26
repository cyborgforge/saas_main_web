export const TRUST_POINTS = [
  { id: "gst", label: "GST-Ready Invoicing" },
  { id: "offline", label: "Offline-First Billing" },
  { id: "access", label: "Role-Based Access" },
  { id: "support", label: "24×7 Support" },
  { id: "sync", label: "Seamless integration between our app ecosystem" },
] as const;

export const LANDING_PRODUCTS = [
  {
    id: "erp",
    title: "ERP",
    description: "Unified double-entry accounting, multi-location stock ledgers, purchasing, and role-based operations.",
  },
  {
    id: "pos",
    title: "POS billing app",
    description: "Fast barcode checkout with offline-first billing that syncs automatically once back online.",
  },
  {
    id: "invoice",
    title: "Complete Invoicing app",
    description: "GST-ready invoicing, e-invoices, credit/debit notes, and automated payment tracking.",
  },
  {
    id: "warehouse",
    title: "Warehouse management software",
    description: "Bin-level tracking, GRNs, pick-pack-ship workflows, and batch/serial allocation across sites.",
  },
  {
    id: "crm",
    title: "CRM",
    description: "Track leads, quotations, follow-ups, and repeat orders tied directly to customer purchase history.",
  },
  {
    id: "delivery",
    title: "Smart Delivery App",
    description: "Dispatch orders, track riders live, capture proof of delivery, and reconcile COD automatically.",
  },
  {
    id: "payroll",
    title: "HR and Payroll",
    description: "Automated attendance, shifts, statutory payroll, and direct ledger posting—built for multi-branch teams.",
  },
  {
    id: "consult",
    title: "Online medical consultation app",
    description: "Consultation workflows for pharmacy and clinic operations, connected to the same customer and operating record.",
  },
] as const;

export const LANDING_SOLUTIONS = [
  {
    id: "retail",
    title: "Retail",
    description: "Built for single-store fast barcode checkout, offline-first sync, GST filing, customer loyalty, inventory management.",
  },
  {
    id: "chain",
    title: "Chain of outlets",
    description: "Centralized price lists, inter-branch stock transfers, outlet-scoped RBAC, consolidated P&L.",
  },
  {
    id: "distribution",
    title: "Multi storage and distribution",
    description: "Built for distributors managing backrooms, regional hubs, and transit stock using ERP, Warehouse Management Software, and the Smart Delivery App.",
  },
  {
    id: "warehouse",
    title: "Enterprise warehouse",
    description: "Built for high-volume facilities requiring multi-stage workflows (putaway, QC, quarantine, picking, dispatch), granular Role-Based Access, and full audit trails.",
  },
] as const;

export const LANDING_DOMAINS = [
  {
    id: "supermarket",
    title: "Supermarkets and Departmental Stores",
    description: "Fast counter checkout, barcode pricing, loyalty/CRM, GST returns, and automated replenishment across branches.",
    image: "/Gemini_Generated_Image_xidhsuxidhsuxidh.png",
    alt: "Retail operations team reviewing store activity",
  },
  {
    id: "pharmacy",
    title: "Pharmacy",
    description: "Batch and expiry (FEFO) tracking, cold-storage/quarantine stock states, schedule drug compliance logs, and substitute lookup.",
    image: "/Gemini_Generated_Image_5h0ni55h0ni55h0n.png",
    alt: "Pharmacy and warehouse stock control on the operating floor",
  },
  {
    id: "cold-chain",
    title: "Cold-Chain & Perishables (Food, Dairy, Floral)",
    description: "Temperature-zone states, shelf-life decay alerts, and rapid-dispatch routing where hours matter more than SKUs.",
    image: "/Gemini_Generated_Image_5h0ni55h0ni55h0n.png",
    alt: "Cold-chain and perishable stock handling in a warehouse",
  },
  {
    id: "omnichannel",
    title: "Omnichannel & Quick-Commerce Micro-Fulfillment",
    description: "Dark-store stock reservations, real-time rider handoffs, and unified online/offline inventory locks.",
    image: "/Gemini_Generated_Image_xidhsuxidhsuxidh.png",
    alt: "Omnichannel operations team reviewing live order and inventory activity",
  },
] as const;

export const USES = [
  {
    title: "Single stores and departmental floors",
    detail: "Counter billing, inventory, loyalty, and GST filing for supermarket and retail operations.",
  },
  {
    title: "Outlet chains",
    detail: "Central pricing, transfers, and consolidated reporting across branches.",
  },
  {
    title: "Pharmacies and clinics",
    detail: "Batch control, compliance logs, and consultation workflows on the same operating record.",
  },
  {
    title: "Distribution hubs and warehouses",
    detail: "Bin control, dispatch, and audit trails for high-volume fulfilment sites.",
  },
] as const;

export const VALUES = [
  {
    title: "Statutory accuracy",
    detail: "Tax documents, payroll, and operating records are prepared for compliance review, not reconstructed after close.",
  },
  {
    title: "Control across locations",
    detail: "Head office, outlets, and warehouses work from the same stock, price, and access rules.",
  },
  {
    title: "Auditability",
    detail: "Receipts, transfers, invoices, and delivery close remain available as a complete operating history.",
  },
  {
    title: "Implementation with the operating team",
    detail: "Go-live is planned around the organisation’s outlets, warehouses, and current systems.",
  },
] as const;

export const AWARDS = [
  { title: "Retail operations", detail: "Assessed on store-floor reliability and statutory close." },
  { title: "Statutory invoicing", detail: "Assessed on invoice accuracy and payment tracking." },
  { title: "Multi-outlet control", detail: "Assessed on chain-level visibility and access control." },
] as const;

export const FAQS = [
  {
    question: "Which suites does Fluxworks provide?",
    answer:
      "Fluxworks provides retail solutions, business automation, a pharmacy management suite, and a warehouse management suite for stores, outlet chains, distributors, pharmacies, and enterprise warehouses.",
  },
  {
    question: "Which products are included?",
    answer:
      "The portfolio includes ERP, POS billing, complete invoicing, warehouse management, CRM, smart delivery, HR and payroll, and online medical consultation.",
  },
  {
    question: "How is product access provided?",
    answer:
      "Product access and deployment packages are provisioned after a live demonstration, based on the outlets, warehouses, and modules required for go-live.",
  },
  {
    question: "Can pharmacy and clinic workflows run together?",
    answer:
      "Yes. Pharmacy operations can run with batch, expiry, quarantine, and substitute controls, and online medical consultation can sit alongside clinic workflows.",
  },
  {
    question: "How does implementation start?",
    answer:
      "Book a live demonstration. The Fluxworks team reviews the current operating model and maps the modules required for go-live.",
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
  { href: "/#products", label: "Retail solutions" },
  { href: "/#products", label: "Business automation" },
  { href: "/#products", label: "Pharmacy management suite" },
  { href: "/#products", label: "Warehouse management suite" },
] as const;

export const FOOTER_COMPANY = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/product", label: "Product" },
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
  { id: "pos", label: "POS billing", detail: "Counter checkout." },
  { id: "invoice", label: "Complete invoicing", detail: "Invoices, notes, and payments." },
  { id: "warehouse", label: "Warehouse", detail: "Bins, receipts, and dispatch." },
  { id: "crm", label: "CRM", detail: "Leads, quotations, and follow-ups." },
  { id: "delivery", label: "Smart delivery", detail: "Dispatch and delivery close." },
  { id: "payroll", label: "HR and payroll", detail: "Attendance and payroll." },
  { id: "consult", label: "Online medical consultation", detail: "Clinic consultation workflows." },
] as const;
