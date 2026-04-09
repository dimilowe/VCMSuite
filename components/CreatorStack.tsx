import Link from "next/link";
import { Check, MessageCircleQuestion, Lightbulb, LayoutGrid, ArrowRight } from "lucide-react";

const recommendations = [
  {
    benefit: "Get direct help",
    product: "VCM Answers",
    href: "/answers",
    icon: MessageCircleQuestion,
    color: "bg-blue-500",
    available: true,
  },
  {
    benefit: "Find your next angle",
    product: "Ideas Hub",
    href: "/ideas",
    icon: Lightbulb,
    color: "bg-amber-500",
    available: true,
  },
  {
    benefit: "Open another utility",
    product: "All Tools",
    href: "/tools/all",
    icon: LayoutGrid,
    color: "bg-orange-500",
    available: true,
  },
];

export default function CreatorStack() {
  return (
    <section className="mt-12 mb-8">
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-6 md:p-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-gray-900">
            Keep Exploring
          </h3>
        </div>
        
        <p className="text-gray-600 text-sm mb-6">
          Stay inside the tool ecosystem with a few high-signal next clicks.
        </p>
        
        <div className="grid sm:grid-cols-3 gap-4">
          {recommendations.map((rec) => (
            <div key={rec.product} className="relative">
              {rec.available ? (
                <Link
                  href={rec.href}
                  className="block bg-white border border-gray-200 rounded-xl p-4 hover:border-orange-400 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className={`${rec.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <rec.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium mb-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{rec.benefit}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">
                          {rec.product}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  </div>
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
