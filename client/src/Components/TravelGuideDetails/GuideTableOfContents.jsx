
import { useState } from "react";
import { List, ChevronRight } from "lucide-react";

export default function GuideTableOfContents({ guide }) {
  const contents = guide?.tableOfContents || [];

  const [activeSection, setActiveSection] = useState(
    () => contents[0]?.id || "introduction"
  );

  const handleSectionClick = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setActiveSection(sectionId);
    }
  };

  if (contents.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6">

      {/* Heading */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
          <List size={21} />
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Table of Contents
          </h3>

          <p className="text-xs text-gray-500 mt-0.5">
            Explore this guide
          </p>
        </div>
      </div>

      {/* Contents List */}
      <nav aria-label="Table of contents">
        <ul className="space-y-2">
          {contents.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`w-full flex items-center justify-between gap-3 text-left px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-green-50 text-green-800 font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-green-700"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold ${
                        isActive
                          ? "text-green-700"
                          : "text-gray-400"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span className="text-sm">
                      {item.title}
                    </span>
                  </span>

                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      isActive
                        ? "text-green-700 translate-x-1"
                        : "text-gray-400"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 text-center">
          {contents.length} sections in this guide
        </p>
      </div>

    </div>
  );
}
