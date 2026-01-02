import { getDifficultyBadgeClass } from "../lib/utils";
import {
  FileText,
  List,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

const ProblemDesc = ({
  problem,
  _currentProblemId, // (Not strictly needed if we just use the select to trigger change)
  onProblemChange,
  allProblems = [], // Default to empty array to prevent crash
}) => {
  return (
    <div className="h-full overflow-y-auto bg-base-100 relative custom-scrollbar">
      {/* 1. HEADER SECTION (Sticky-ish feel) */}
      <div className="sticky top-0 z-20 bg-base-100/90 backdrop-blur-md border-b border-base-300 px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h1
              className="text-2xl font-bold text-base-content truncate"
              title={problem.title}
            >
              {problem.title}
            </h1>
            <div className="flex items-center gap-2 mt-1 text-sm">
              <span
                className={`badge badge-sm font-medium ${getDifficultyBadgeClass(
                  problem.difficulty
                )}`}
              >
                {problem.difficulty}
              </span>
              <span className="text-base-content/40">•</span>
              <span className="text-base-content/60 font-medium">
                {problem.category}
              </span>
            </div>
          </div>

          {/* Problem Switcher */}
          <div className="relative group">
            <select
              className="select select-bordered select-sm w-40 max-w-xs opacity-0 absolute inset-0 cursor-pointer"
              onChange={(e) => onProblemChange(e.target.value)}
              value={problem.id}
            >
              {allProblems.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            {/* Custom Visual for Select */}
            <button className="btn btn-sm btn-ghost border-base-300 font-normal gap-2 pr-2">
              <List className="w-4 h-4 text-base-content/50" />
              <span>Problem List</span>
              <ChevronDown className="w-3 h-3 opacity-50" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="p-6 space-y-8">
        {/* Description */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary font-semibold uppercase tracking-wider text-xs mb-2">
            <FileText className="w-4 h-4" />
            Description
          </div>
          <div className="prose prose-sm max-w-none text-base-content/80 leading-relaxed selection:bg-primary/20">
            <p>{problem.description.text}</p>
            {problem.description.notes.length > 0 && (
              <div className="mt-4 p-4 bg-base-200/50 rounded-lg border-l-4 border-secondary text-sm">
                <h4 className="font-bold text-base-content/70 mb-2 text-xs uppercase">
                  Notes
                </h4>
                <ul className="list-disc list-inside space-y-1">
                  {problem.description.notes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Examples */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-secondary font-semibold uppercase tracking-wider text-xs mb-2">
            <Terminal className="w-4 h-4" />
            Examples
          </div>

          <div className="space-y-4">
            {problem.examples.map((example, idx) => (
              <div
                key={idx}
                className="group bg-base-200/50 rounded-xl border border-base-300 overflow-hidden hover:border-primary/30 transition-colors"
              >
                {/* Example Header */}
                <div className="px-4 py-2 bg-base-200 border-b border-base-300 flex items-center justify-between">
                  <span className="text-xs font-bold text-base-content/60">
                    Example {idx + 1}
                  </span>
                </div>

                {/* Example Body */}
                <div className="p-4 space-y-3 font-mono text-sm">
                  {/* Input */}
                  <div>
                    <div className="text-xs text-base-content/40 mb-1">
                      Input
                    </div>
                    <div className="p-2.5 bg-base-300/50 rounded-lg text-base-content border border-base-300/50 group-hover:bg-base-300 transition-colors">
                      {example.input}
                    </div>
                  </div>

                  {/* Output */}
                  <div>
                    <div className="text-xs text-base-content/40 mb-1">
                      Output
                    </div>
                    <div className="p-2.5 bg-base-300/50 rounded-lg text-base-content border border-base-300/50 group-hover:bg-base-300 transition-colors">
                      {example.output}
                    </div>
                  </div>

                  {/* Explanation */}
                  {example.explanation && (
                    <div className="pt-2">
                      <div className="text-xs text-base-content/40 mb-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-success" />
                        Explanation
                      </div>
                      <div className="text-base-content/70 leading-snug pl-1 border-l-2 border-base-content/10">
                        {example.explanation}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Constraints */}
        <section className="space-y-4 pb-8">
          <div className="flex items-center gap-2 text-accent font-semibold uppercase tracking-wider text-xs mb-2">
            <AlertTriangle className="w-4 h-4" />
            Constraints
          </div>
          <div className="bg-base-100 border border-base-300 rounded-lg p-4 shadow-sm">
            <ul className="space-y-2">
              {problem.constraints.map((constraint, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm font-mono text-base-content/80"
                >
                  <span className="text-accent shrink-0 select-none">•</span>
                  <span>{constraint}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProblemDesc;
