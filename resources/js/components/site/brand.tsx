import { LocalizedLink as Link } from "@/lib/i18n";

const base = "/";

export function Logo({ white = false, className = "" }: { white?: boolean; className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`} data-testid="link-logo">
      <img
        src={`${base}img/${white ? "logo-white-horizontal.png" : "logo-main-horizontal.png"}`}
        alt="TARAMEDIC - Excellent Medical IT Partner"
        className={white ? "h-11 w-auto" : "h-10 w-auto"}
      />
    </Link>
  );
}

export function Mark({ className = "h-12 w-12" }: { className?: string }) {
  return <img src={`${base}img/mark.png`} alt="" className={`${className} mix-blend-multiply`} />;
}

export const img = (name: string) => `${base}img/${name}`;
