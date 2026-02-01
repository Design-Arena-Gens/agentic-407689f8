import { CheckBadgeIcon, ShieldCheckIcon, TruckIcon } from "@heroicons/react/24/outline";

const badges = [
  {
    icon: ShieldCheckIcon,
    title: "Secure Payments",
    description: "Razorpay PCI-DSS compliant checkout with 3D secure verification.",
  },
  {
    icon: TruckIcon,
    title: "Global Shipping",
    description: "Express delivery with real-time tracking and carbon-neutral options.",
  },
  {
    icon: CheckBadgeIcon,
    title: "Authentic Products",
    description: "Certified inventory with quality assurance and easy returns.",
  },
];

const TrustBadges = () => (
  <section className="bg-slate-50 py-12">
    <div className="container grid gap-8 md:grid-cols-3">
      {badges.map((badge) => (
        <div
          key={badge.title}
          className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md"
        >
          <badge.icon className="h-10 w-10 text-accent" />
          <h3 className="mt-4 text-lg font-semibold text-primary">{badge.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{badge.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBadges;
