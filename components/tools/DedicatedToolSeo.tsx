import Link from "next/link";

interface DedicatedToolSeoProps {
  name: string;
  summary: string;
  steps: string[];
  details: string[];
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ href: string; label: string }>;
}

export default function DedicatedToolSeo({ name, summary, steps, details, faqs, related }: DedicatedToolSeoProps) {
  return (
    <>
      <section className="border-t border-gray-200 bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900">How to use the {name}</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step} className="rounded-xl border border-gray-200 p-5 text-gray-700">
                <span className="mb-3 block text-sm font-bold text-orange-600">STEP {index + 1}</span>{step}
              </li>
            ))}
          </ol>
          <h2 className="mt-12 text-2xl font-bold text-gray-900">About this tool</h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">{summary}</p>
          {details.map((detail) => <p key={detail} className="mt-4 leading-7 text-gray-600">{detail}</p>)}
        </div>
      </section>
      <section className="bg-gray-50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-gray-900">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-gray-200 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-gray-900">{faq.question}</summary>
                <p className="mt-3 leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
          <h2 className="mt-12 text-2xl font-bold text-gray-900">Related conversion tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {related.map((item) => <Link key={item.href} href={item.href} className="rounded-full border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:border-orange-400 hover:text-orange-700">{item.label}</Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
