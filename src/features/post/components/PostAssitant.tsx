import { useState } from "react";
import { postServices } from "../../../services/postServices";

type AiAction = "generate" | "improve" | "shorten" | "hashtags";

export default function PostAssistant({ content, setContent } : {
  content: string;
  setContent: any
}) {
  const [tone, setTone] = useState("casual");
  const [isLoading, setIsLoading] = useState(false);

  // Store the AI suggestion separately instead of overwriting the draft
  const [suggestion, setSuggestion] = useState("");
  const [lastAction, setLastAction] = useState<AiAction | null>(null);

  const runAssistant = async (action: AiAction) => {
    if (!content.trim()) return;
    setIsLoading(true);
    setLastAction(action);

    try {
      const res = await postServices.generatePostWithAI({
        draft: content,
        action,
        tone
      })
      setSuggestion(res.data.data.content);
    } catch (error) {
      console.error("AI assistant error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const applySuggestion = (mode: "replace" | "append") => {
    setContent((prev) =>
      mode === "append" ? `${prev}\n\n${suggestion}` : suggestion
    );
    setSuggestion("");
    setLastAction(null);
  };

  const discardSuggestion = () => {
    setSuggestion("");
    setLastAction(null);
  };

  return (
    <div style={{ maxWidth: 600 }}>
      {/* Main Post Editor */}

      <textarea
        rows={5}
        placeholder="What's on your mind? Share an update, project, or idea..."
        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/50 p-4 text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* AI Action Buttons */}
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs outline-none transition hover:border-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
        >
          <option value="casual">Casual</option>
          <option value="professional">Professional</option>
          <option value="witty">Witty</option>
          <option value="persuasive">Persuasive</option>
        </select>

        <button
          onClick={() => runAssistant("generate")}
          disabled={isLoading}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-indigo-700 active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Generate
        </button>

        <button
          onClick={() => runAssistant("improve")}
          disabled={isLoading}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Improve
        </button>

        <button
          onClick={() => runAssistant("shorten")}
          disabled={isLoading}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Shorten
        </button>

        <button
          onClick={() => runAssistant("hashtags")}
          disabled={isLoading}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Add Hashtags
        </button>
      </div>

      {/* Preview Box: Shown only when AI returns a suggestion */}
      {suggestion && (
        <div
          style={{
            marginTop: 16,
            padding: 12,
            border: "1px solid #d1d5db",
            borderRadius: 8,
            background: "#f9fafb",
          }}
        >
          <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            AI Suggestion ({lastAction}):
          </p>
          <p style={{ whiteSpace: "pre-wrap", marginBottom: 12 }}>
            {suggestion}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applySuggestion("replace")}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-indigo-700 active:bg-indigo-800"
            >
              Replace Draft
            </button>

            {lastAction && (
              <button
                type="button"
                onClick={() => runAssistant(lastAction)}
                disabled={isLoading}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Regenerate
              </button>
            )}

            <button
              type="button"
              onClick={discardSuggestion}
              className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              Discard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}