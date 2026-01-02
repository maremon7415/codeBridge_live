import Editor from "@monaco-editor/react";
import { Loader2, Play, RotateCcw, Settings, Type } from "lucide-react";
import { LANGUAGE_CONFIG } from "../data/problems";

function CodeEditorPanel({
  selectedLanguage,
  code,
  isRunning,
  onLanguageChange,
  onCodeChange,
  onRunCode,
}) {
  const getFileExtension = (lang) => {
    switch (lang) {
      case "javascript":
        return "js";
      case "python":
        return "py";
      case "java":
        return "java";
      case "cpp":
        return "cpp";
      default:
        return "txt";
    }
  };

  const currentLangConfig = LANGUAGE_CONFIG[selectedLanguage];

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-base-300">
      <div className="h-14 px-4 flex items-center justify-between bg-[#1e1e1e] border-b border-[#333]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#2d2d2d] rounded-lg border border-[#333] text-sm text-gray-300 select-none hover:bg-[#363636] transition-colors">
            <img
              src={currentLangConfig.icon}
              alt={currentLangConfig.name}
              className="size-4 object-contain"
            />
            <span className="font-mono text-xs font-medium">
              main.{getFileExtension(selectedLanguage)}
            </span>
          </div>

          <div className="relative group">
            <select
              className="select select-sm w-32 bg-transparent text-gray-400 border-none focus:outline-none focus:ring-0 text-xs font-medium hover:text-white transition-colors cursor-pointer pl-0"
              value={selectedLanguage}
              onChange={onLanguageChange}
            >
              {Object.entries(LANGUAGE_CONFIG).map(([key, lang]) => (
                <option
                  key={key}
                  value={key}
                  className="bg-[#1e1e1e] text-gray-300"
                >
                  {lang.name}
                </option>
              ))}
            </select>
            <div className="absolute bottom-1 left-0 right-0 h-[1px] bg-gray-600 group-hover:bg-primary transition-colors opacity-0 group-hover:opacity-100" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button
              className="btn btn-ghost btn-xs btn-square text-gray-500 hover:text-white transition-colors"
              onClick={() => {
                if (window.confirm("Reset code to default?")) {
                  const starter = LANGUAGE_CONFIG[selectedLanguage].starterCode;
                  if (starter) onCodeChange(starter);
                }
              }}
            >
              <RotateCcw className="size-3.5" />
            </button>
            <button className="btn btn-ghost btn-xs btn-square text-gray-500 hover:text-white transition-colors">
              <Settings className="size-3.5" />
            </button>
          </div>

          <button
            className={`btn btn-sm px-5 font-medium transition-all duration-200 ${
              isRunning
                ? "btn-disabled bg-primary/20 text-primary-content/50 cursor-not-allowed"
                : "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] border-0"
            }`}
            onClick={onRunCode}
            disabled={isRunning}
          >
            {isRunning ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span className="text-xs">Running...</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current" />
                <span className="text-xs">Run</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 relative group overflow-hidden">
        <Editor
          height="100%"
          language={currentLangConfig.monacoLang}
          value={code}
          onChange={onCodeChange}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            minimap: { enabled: false },
            padding: { top: 16, bottom: 16 },
            renderWhitespace: "selection",
            cursorBlinking: "smooth",
            smoothScrolling: true,
            contextmenu: true,
            fontLigatures: true,
            scrollbar: {
              vertical: "visible",
              horizontal: "visible",
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
              useShadows: false,
            },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditorPanel;
