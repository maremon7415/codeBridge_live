// Piston API is a service for code execution

const PISTON_API = "https://emkc.org/api/v2/piston";

const LANGUAGE_VERSIONS = {
  javascript: { language: "javascript", version: "18.15.0" },
  python: { language: "python", version: "3.10.0" },
  java: { language: "java", version: "15.0.2" },
};

/**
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

    const response = await fetch(`${PISTON_API}/execute`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        language: languageConfig.language,
        version: languageConfig.version,
        files: [
          {
            name: `main.${getFileExtension(language)}`,
            content: code,
          },
        ],
      }),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP error! status: ${response.status}`,
      };
    }

    const data = await response.json();
    const run = data.run || {};

    // Derive stdout/output in a robust way (stdout preferred, output can be array)
    let output = "";
    if (typeof run.stdout === "string" && run.stdout.length > 0) {
      output = run.stdout;
    } else if (Array.isArray(run.output)) {
      output = run.output.join("\n");
    } else if (typeof run.output === "string" && run.output.length > 0) {
      output = run.output;
    } else if (run.result) {
      output = String(run.result);
    } else {
      output = "";
    }

    const stderr = run.stderr ?? "";

    // Determine success: prefer explicit run.code/exitCode === 0, otherwise no stderr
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
      error: `Failed to execute code: ${error?.message ?? String(error)}`,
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
