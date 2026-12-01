import { STACK_SUMMARY } from "../../data/portfolio";
import { useLanguage } from "../../i18n/useLanguage";
import { container } from "../ui/styles";

export default function StackSummary() {
  const { t } = useLanguage();

  return (
    <div className="border-y border-line">
      <div className={`${container} flex flex-col gap-3 py-5 md:flex-row md:items-center md:gap-9`}>
        <p className="font-mono text-xs uppercase tracking-wider text-muted">{t.stackSummary.label}</p>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#c4cad3]">
          {STACK_SUMMARY.map((item, index) => (
            <li key={item} className="flex items-center gap-4">
              {item}
              {index < STACK_SUMMARY.length - 1 && (
                <span aria-hidden="true" className="text-[#565e6d]">
                  ·
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
