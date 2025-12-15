import { VisaTemplate } from "@/components/visa/visa-template";

export default function GoldenVisaPage() {
  return (
    <VisaTemplate
      eyebrow="Golden Visa"
      title="10-Year Residency"
      subtitle="A trust-focused, information-first guide to the 10-year residency program. This page is designed with generous whitespace, official-feeling iconography, and deep trust blue accents."
      theme="trust"
      benefits={[
        { title: "Tax-free lifestyle", description: "Live and invest with a tax-optimized structure (subject to regulations)." },
        { title: "Family sponsorship", description: "Eligible applicants can sponsor family members." },
        { title: "Long-term stability", description: "Longer residency horizon for planning and relocation." },
        { title: "Access & mobility", description: "Support for banking, leasing, and services." },
      ]}
      requirements={[
        {
          title: "Minimum investment",
          content: "Meet the applicable minimum investment threshold as required by the program.",
        },
        {
          title: "Documentation",
          content: "Provide valid identification, proof of funds, and supporting documents.",
        },
        {
          title: "Health & insurance",
          content: "Medical insurance and health requirements may apply.",
        },
      ]}
    />
  );
}
