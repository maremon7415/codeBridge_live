import React, { useEffect, useState, Suspense } from "react";
import { useNavigate, useParams } from "react-router";
import { PROBLEMS } from "../data/problems";
import Navbar from "../components/Navbar";

import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
const CodeEditorPanel = React.lazy(() =>
  import("../components/CodeEditorPanel")
);
import { executeCode } from "../lib/piston";
import ProblemDesc from "../components/ProblemDesc";

import toast from "react-hot-toast";
import confetti from "canvas-confetti";
import OutputPanel from "../components/OutputPanel";

function ProblemPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentProblemId, setCurrentProblemId] = useState("two-sum");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(
    PROBLEMS[currentProblemId].starterCode[selectedLanguage]
  );
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const currentProblem = PROBLEMS[currentProblemId];

  // update problem when URL param changes or when language changes for the same problem
  useEffect(() => {
    if (id && PROBLEMS[id]) {
      setCurrentProblemId(id);
      setCode(PROBLEMS[id].starterCode[selectedLanguage]);
      setOutput(null);
    }
  }, [id, selectedLanguage]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    // update code from the currently active problem's starter code
    setCode(PROBLEMS[currentProblemId].starterCode[newLang]);
    setOutput(null);
  };

  const handleProblemChange = (newProblemId) =>
    navigate(`/problem/${newProblemId}`);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 250,
      origin: { x: 0.2, y: 0.6 },
    });

    confetti({
      particleCount: 80,
      spread: 250,
      origin: { x: 0.8, y: 0.6 },
    });
  };

  const normalizeOutput = (output) => {
    if (output === null || output === undefined) return "";
    const str = String(output);
    return str
      .trim()
      .split("\n")
      .map((line) =>
        line
          .trim()
          .replace(/\[\s+/g, "[")
          .replace(/\s+\]/g, "]")
          .replace(/\s*,\s*/g, ",")
      )
      .filter((line) => line.length > 0)
      .join("\n");
  };

  const checkIfTestsPassed = (actualOutput, expectedOutput) => {
    const normalizedActual = normalizeOutput(actualOutput);
    const normalizedExpected = normalizeOutput(expectedOutput);
    return normalizedActual === normalizedExpected;
  };

  const handleRunCode = async () => {
    if (isRunning) return; // prevent concurrent runs
    setIsRunning(true);
    setOutput(null);

    try {
      // keep the existing executeCode signature (language, code)
      const result = await executeCode(selectedLanguage, code);

      // derive a usable output string and success flag robustly
      let execOutput = "";
      let success = false;

      if (result == null) {
        execOutput = "";
        success = false;
      } else if (typeof result === "string") {
        execOutput = result;
        success = true;
      } else if (typeof result === "object") {
        // common fields: output, stdout, stderr, success, error
        execOutput =
          result.output ??
          result.stdout ??
          result.stdout_text ??
          result.stdout_str ??
          result.result ??
          result.message ??
          result.stderr ??
          JSON.stringify(result);

        if (typeof result.success === "boolean") {
          success = result.success;
        } else {
          // treat presence of stderr or error as failure
          success = !(result.stderr || result.error || result.message);
        }
      } else {
        execOutput = String(result);
        success = true;
      }

      setOutput(execOutput);

      // compare against expected output for the current problem & language
      const expectedOutput =
        currentProblem?.expectedOutput?.[selectedLanguage] ?? "";

      if (success) {
        const testsPassed = checkIfTestsPassed(execOutput, expectedOutput);

        if (testsPassed) {
          triggerConfetti();
          toast.success("All tests passed! Great job!");
        } else {
          toast.error("Tests failed. Check your output!");
        }
      } else {
        const message =
          (result && (result.error || result.stderr || result.message)) ||
          "Code execution failed!";
        toast.error(message);
      }
    } catch (err) {
      console.error("Execution error:", err);
      setOutput(String(err?.message ?? err));
      toast.error("Execution error. See console for details.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-base-100 flex flex-col overflow-hidden">
      <Navbar />

      <div className="flex-1 h-full overflow-hidden">
        <PanelGroup direction="horizontal">
          {/* LEFT PANEL: Problem Description */}
          <Panel defaultSize={40} minSize={20}>
            <div className="h-full overflow-y-auto">
              <ProblemDesc
                problem={currentProblem}
                currentProblemId={currentProblemId}
                onProblemChange={handleProblemChange}
                allProblems={Object.values(PROBLEMS)}
              />
            </div>
          </Panel>

          {/* RESIZE HANDLE (Vertical Line) */}
          <PanelResizeHandle className="w-1.5 bg-base-300 hover:bg-primary/50 transition-colors cursor-col-resize flex flex-col justify-center items-center group">
            <div className="h-8 w-1 rounded bg-base-content/20 group-hover:bg-primary transition-colors" />
          </PanelResizeHandle>

          {/* RIGHT PANEL: Wrapper for Editor & Output */}
          <Panel defaultSize={60} minSize={20}>
            <PanelGroup direction="vertical">
              {/* TOP: Code Editor */}
              <Panel defaultSize={70} minSize={20}>
                <div className="h-full w-full overflow-hidden">
                  <Suspense
                    fallback={<div className="p-6">Loading editor...</div>}
                  >
                    <CodeEditorPanel
                      selectedLanguage={selectedLanguage}
                      code={code}
                      isRunning={isRunning}
                      onLanguageChange={handleLanguageChange}
                      onCodeChange={setCode}
                      onRunCode={handleRunCode}
                    />
                  </Suspense>
                </div>
              </Panel>

              {/* RESIZE HANDLE (Horizontal Line) */}
              <PanelResizeHandle className="h-1.5 bg-base-300 hover:bg-primary/50 transition-colors cursor-row-resize flex items-center justify-center group">
                <div className="w-8 h-1 rounded bg-base-content/20 group-hover:bg-primary transition-colors" />
              </PanelResizeHandle>

              {/* BOTTOM: Output */}
              <Panel defaultSize={30} minSize={10}>
                <div className="h-full w-full overflow-hidden">
                  <OutputPanel output={output} />
                </div>
              </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}

export default ProblemPage;
