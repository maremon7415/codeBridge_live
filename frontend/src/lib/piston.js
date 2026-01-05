import axiosInstance from "./axios";

const LANGUAGE_VERSIONS = {
  javascript: { language: "javascript", version: "18.15.0" },
  python: { language: "python", version: "3.10.0" },
  java: { language: "java", version: "15.0.2" },
};

/**
 * Execute code via backend `/api/execute` route so we can enforce rate limits and input validation server-side.
 * @param {string} language - programming language
 * @param {string} code - source code to executed
 * @returns {Promise<{success:boolean, output?:string, error?: string}>}
 */
export async function executeCode(language, code) {
  try {
    const languageConfig = LANGUAGE_VERSIONS[language];

    if (!languageConfig) {
      return {
        success: false,
        error: `Unsupported language: ${language}`,
      };
    }

    const payload = {
      language: languageConfig.language,
      version: languageConfig.version,
      files: [
        {
          name: `main.${getFileExtension(language)}`,
          content: code,
        },
      ],
    };

    const response = await axiosInstance.post("/api/execute", payload);
    const data = response.data;

    // If backend forwarded the piston response, data may contain 'run' or 'output'
    const run = data.run || data;

    let output = "";
    if (typeof run.stdout === "string" && run.stdout.length > 0) {
      output = run.stdout;
    } else if (Array.isArray(run.output)) {
      output = run.output.join("\n");
    } else if (typeof run.output === "string" && run.output.length > 0) {
      output = run.output;
    } else if (run.result) {
      output = String(run.result);
    }

    const stderr = run.stderr ?? "";

    const exitCode =
      run.code ??
      run.exitCode ??
      run.exit_code ??
      (typeof run.exit === "number" ? run.exit : undefined);
    const success =
      typeof run.success === "boolean"
        ? run.success
        : typeof exitCode === "number"
        ? exitCode === 0
        : !stderr || stderr.trim().length === 0;

    if (!success) {
      return {
        success: false,
        output: output || "",
        error: stderr || "Execution returned non-zero exit code",
      };
    }

    return {
      success: true,
      output: (output || "").trim() || "No output",
    };
  } catch (error) {
    return {
      success: false,
      error: error?.message ?? String(error),
    };
  }
}

function getFileExtension(language) {
  const extensions = {
    javascript: "js",
    python: "py",
    java: "java",
  };

  return extensions[language] || "txt";
}
