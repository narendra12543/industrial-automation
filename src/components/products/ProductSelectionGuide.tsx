import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { getProductGuide } from "@/lib/seo/product-guides";

interface ProductSelectionGuideProps {
  slug: string;
  productName: string;
}

export default function ProductSelectionGuide({
  slug,
  productName,
}: ProductSelectionGuideProps) {
  const guide = getProductGuide(slug);

  if (!guide) {
    return null;
  }

  return (
    <section
      aria-labelledby="selection-guide-heading"
      className="mt-10 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm"
    >
      <h2
        id="selection-guide-heading"
        className="text-xl sm:text-2xl font-bold text-[#0F2747] break-words"
      >
        {guide.heading}
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Practical selection guidance and quotation inputs for {productName}.
      </p>

      {guide.distinctionNote && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2747]" />
          <p>{guide.distinctionNote}</p>
        </div>
      )}

      <div className="mt-6 space-y-4">
        {guide.items.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
          >
            <h3 className="font-semibold text-[#0F2747]">{item.question}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {item.answer}
            </p>
          </div>
        ))}
      </div>

      {guide.comparison && (
        <div className="mt-8">
          <h3 className="text-base font-semibold text-[#0F2747]">
            {guide.comparison.title}
          </h3>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100 text-[#0F2747]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Criteria</th>
                  <th className="px-4 py-3 font-semibold">{guide.comparison.primaryLabel}</th>
                  <th className="px-4 py-3 font-semibold">{guide.comparison.alternativeLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                {guide.comparison.rows.map((row) => (
                  <tr key={row.criteria}>
                    <td className="px-4 py-3 font-medium text-[#0F2747]">{row.criteria}</td>
                    <td className="px-4 py-3">{row.primary}</td>
                    <td className="px-4 py-3">{row.alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-base font-semibold text-[#0F2747]">
          What to Share for an Accurate Quotation
        </h3>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {guide.quotationInputs.map((input) => (
            <li
              key={input}
              className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
            >
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-orange-500" />
              <span>{input}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
        <a
          href="#enquiry"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F2747] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#173865]"
        >
          Request {productName} Quotation
          <ArrowRight className="h-4 w-4" />
        </a>

        {guide.relatedLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-[#0F2747] transition hover:border-[#0F2747] hover:bg-slate-50"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
