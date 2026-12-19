import Image from "next/image";

const brands: Record<string, { slug: string; color: string; width: number }> = {
  "Google Pay": { slug: "googlepay", color: "4285F4", width: 25 },
  PhonePe: { slug: "phonepe", color: "5F259F", width: 22 },
  Paytm: { slug: "paytm", color: "00BAF2", width: 38 },
  Visa: { slug: "visa", color: "1A1F71", width: 36 },
  Mastercard: { slug: "mastercard", color: "EB001B", width: 34 },
  RuPay: { slug: "rupay", color: "097939", width: 38 },
};

export default function PaymentLogo({ brand, className = "" }: { brand: keyof typeof brands; className?: string }) {
  if (brand === "RuPay") return <strong>RuPay</strong>;
  const config = brands[brand];
  return <Image className={className} src={`https://cdn.simpleicons.org/${config.slug}/${config.color}`} alt={`${brand} logo`} width={config.width} height={24} unoptimized />;
}
