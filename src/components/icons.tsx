import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      {...props}
    >
      <path d="M16 2.933c-7.216 0-13.067 5.851-13.067 13.067 0 2.307.605 4.568 1.752 6.557l-1.829 6.681a1.067 1.067 0 0 0 1.316 1.315l6.67-1.833a13.04 13.04 0 0 0 6.358 1.6c7.215 0 13.067-5.853 13.067-13.067 0-7.216-5.852-13.067-13.267-13.067-.004-.253 0 0 0 0zm-.039 2.368c5.889 0 10.671 4.782 10.671 10.67 0 5.889-4.782 10.672-10.671 10.672a10.64 10.64 0 0 1-5.497-1.523 1.067 1.067 0 0 0-.842-.122l-4.829 1.327 1.325-4.83a1.067 1.067 0 0 0-.121-.841 10.635 10.635 0 0 1-1.536-5.483c0-5.888 4.783-10.671 10.671-10.671zm-3.843 5.72c-.235 0-.615.088-.938.44-.323.35-1.23 1.202-1.23 2.928s1.261 3.396 1.435 3.631c.176.235 2.456 3.935 6.068 5.356 3 1.182 3.609.947 4.26.888.651-.058 2.1-.856 2.395-1.683.295-.827.295-1.536.206-1.683-.088-.148-.323-.236-.674-.412-.352-.176-2.083-1.027-2.404-1.145-.323-.117-.558-.176-.793.177-.234.352-.908 1.144-1.115 1.38-.206.234-.41.264-.762.088-.352-.176-1.488-.548-2.835-1.75-1.048-.935-1.758-2.09-1.963-2.443-.206-.351-.022-.54.155-.716.158-.158.353-.41.528-.617.176-.206.235-.352.353-.587.117-.235.058-.44-.03-.616-.088-.176-.772-1.91-1.084-2.614-.255-.58-.524-.587-.764-.587l-.616-.034z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function CertificateIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="6" />
      <path d="M15.5 13l1.5 8.5L12 19l-5 2.5L8.5 13" />
    </svg>
  );
}

export function BookmarkIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 10c0 7-8 13-8 13s-8-6-8-13a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.395 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.904l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold uppercase tracking-tight ${className}`}
    >
      <span className="text-white">ELECTRO</span>
      <span className="text-[#88d4ef]">REFRICLIMA</span>
    </span>
  );
}
