import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "../content/site";

/** FAQ accordion: category labels on the left, expandable questions on the right. */
export function Faq() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="faq">
      {faqs.map((group) => (
        <div key={group.category} className="faq-group">
          <h3 className="faq-category">{group.category}</h3>
          <div className="faq-questions">
            {group.questions.map((item) => {
              const id = `${group.category}/${item.q}`;
              const isOpen = open === id;
              return (
                <div key={id} className={`faq-item ${isOpen ? "faq-item-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : id)}
                  >
                    <span>{item.q}</span>
                    <Plus size={18} className="faq-icon" aria-hidden="true" />
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
