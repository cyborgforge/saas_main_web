import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

export function IconErp(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 34V16l16-8 16 8v18" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M8 16 24 24l16-8M24 24v18" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 29h6M16 34h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconPos(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="7" y="8" width="34" height="22" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M13 16h10M13 21h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 30v6M32 30v6M12 36h24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="33" cy="16" r="2.2" fill="currentColor" />
    </IconBase>
  );
}

export function IconInvoice(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14 6h14l8 8v28H14V6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M28 6v8h8" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M19 22h12M19 28h9M19 34h11" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="34" cy="34" r="6" fill="currentColor" opacity="0.18" />
      <path d="M31.5 34.2 33.2 36l3.4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconWarehouse(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 20 24 8l18 12v20H6V20Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M16 40V26h16v14" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 31h16M24 26v14" stroke="currentColor" strokeWidth="2.2" />
      <path d="M11 20h4M33 20h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconCrm(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="18" cy="16" r="5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 36c1.4-6 5-9 10-9s8.6 3 10 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30 14h10v16H30" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M33 19h4M33 24h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconDelivery(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6 28V16h20v12" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M26 20h8l6 7v5H26V20Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="14" cy="34" r="3.2" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="34" cy="34" r="3.2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M6 22h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconPayroll(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8" y="10" width="32" height="28" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 18h32" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="18" cy="28" r="3.4" stroke="currentColor" strokeWidth="2.2" />
      <path d="M25 26h9M25 31h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 10V7M34 10V7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconRetail(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 18h32l-3 20H11L8 18Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M16 18v-3a8 8 0 0 1 16 0v3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18 26h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconChain(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="6" y="10" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="30" y="10" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="18" y="28" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18 16h12M24 22v6" stroke="currentColor" strokeWidth="2.2" />
    </IconBase>
  );
}

export function IconDistribution(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="10" cy="24" r="4" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="38" cy="12" r="4" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="38" cy="36" r="4" stroke="currentColor" strokeWidth="2.2" />
      <path d="M14 22.5 34 13.5M14 25.5 34 34.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M24 24h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconPharmacy(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="16" y="6" width="16" height="36" rx="8" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 24h16" stroke="currentColor" strokeWidth="2.2" />
      <path d="M24 14v6M21 17h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconColdChain(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M24 6v36M10 14l28 20M38 14 10 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 12v-4M24 40v-4M14 16l-3-2M37 34l3 2M34 16l3-2M11 34l-3 2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconOmnichannel(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="6" y="10" width="16" height="28" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <rect x="26" y="16" width="16" height="22" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M11 16h6M31 22h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M22 24h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconGst(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 8h20l8 8v24H10V8Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M30 8v8h8" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 24h16M16 30h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 36h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconOffline(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 26c3.4-6 8-9 14-9s10.6 3 14 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 31c2.2-3.2 4.8-4.8 8-4.8s5.8 1.6 8 4.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="24" cy="37" r="2" fill="currentColor" />
      <path d="M9 10 39 40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconAccess(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="12" y="22" width="24" height="16" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18 22v-5a6 6 0 0 1 12 0v5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="24" cy="30" r="2.2" fill="currentColor" />
    </IconBase>
  );
}

export function IconSupport(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 24a14 14 0 0 1 28 0v7a4 4 0 0 1-4 4h-3" stroke="currentColor" strokeWidth="2.2" />
      <rect x="7" y="22" width="6" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <rect x="35" y="22" width="6" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" />
      <path d="M24 35v3" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconSync(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 18a12 12 0 0 1 20-5l4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 30a12 12 0 0 1-20 5l-4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 8v9h-9M12 40v-9h9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </IconBase>
  );
}

export function IconAi(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M24 6 28 16l10 2-8 7 2 10-8-5-8 5 2-10-8-7 10-2 4-10Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
    </IconBase>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 25.5 19 34l19-20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </IconBase>
  );
}

export function IconCross(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M14 14 34 34M34 14 14 34" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconChevron(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 18 24 30l12-12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </IconBase>
  );
}

export function IconAward(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="24" cy="18" r="9" stroke="currentColor" strokeWidth="2.2" />
      <path d="M18 26.5 15 42l9-4.5L33 42l-3-15.5" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M24 13.5v9M20 18h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </IconBase>
  );
}

export function IconConsult(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="8" y="10" width="32" height="22" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16 38h16M24 32v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 21h12M24 15v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </IconBase>
  );
}
