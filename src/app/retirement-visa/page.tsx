import { VisaTemplate } from "@/components/visa/visa-template";

export default function RetirementVisaPage() {
  return (
    <VisaTemplate
      eyebrow="Retirement Visa"
      title="Retire in Dubai"
      subtitle="A trust-first overview of retirement residency options, featuring benefits, a cost comparison calculator, and an eligibility checklist with smooth accordion animation."
      theme="trust"
      benefits={[
        { title: "Quality of life", description: "Enjoy world-class infrastructure, services, and safety." },
        { title: "Family inclusion", description: "Sponsorship routes may be available depending on eligibility." },
        { title: "Flexible living", description: "Plan long-term residency with clarity on requirements." },
        { title: "Financial clarity", description: "Understand costs and eligibility with simple modules." },
      ]}
      requirements={[
        {
          title: "Age criteria",
          content: "Applicants must meet the age requirements defined by the program.",
        },
        {
          title: "Income or savings",
          content: "Proof of income, savings, or property ownership may be required.",
        },
        {
          title: "Residency documentation",
          content: "Provide documentation, insurance, and program-specific forms.",
        },
      ]}
    />
  );
}
