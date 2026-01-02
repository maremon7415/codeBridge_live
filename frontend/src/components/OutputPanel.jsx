import { AlertTriangle, CheckCircle, Terminal } from "lucide-react";

const OutputPanel = ({ output }) => {
  const isError = output
    ? output.toLowerCase().includes("error") ||
      output.toLowerCase().includes("exception")
    : false;

  return (
    <div className="h-full bg-base-100 flex flex-col font-mono">
      {/* Header Section */}
      <div className="px-4 py-3 bg-base-200 border-b border-base-300 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-base-content/70" />
          <span className="font-semibold text-sm text-base-content/70">
            Console Output
          </span>
        </div>
      </div>

      {/* Body Section */}
      <div className="flex-1 overflow-auto p-4">
        {output === null ? (
          <div className="h-full flex flex-col items-center justify-center text-base-content/40">
            <div className="bg-base-200 p-3 rounded-xl mb-3">
              <Terminal className="w-6 h-6 opacity-50" />
            </div>
            <p className="text-sm">Click "Run Code" to see the output here</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-2">
              {isError ? (
                <span className="flex items-center gap-1.5 text-xs text-error bg-error/10 px-2 py-1 rounded">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Execution Error
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-xs text-success bg-success/10 px-2 py-1 rounded">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Execution Finished
                </span>
              )}
            </div>

            <pre
              className={`text-sm whitespace-pre-wrap break-words ${
                isError ? "text-error" : "text-base-content"
              }`}
            >
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
