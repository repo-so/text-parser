import { useState } from "react";

type AnalysisResult = {
  names: string[];
  verbs: string[];
  places: string[];
  numbers: string[];
};

const highlightColors: Record<keyof AnalysisResult, string> = {
  names: "bg-green-200",
  verbs: "bg-blue-200",
  places: "bg-purple-200",
  numbers: "bg-red-200",
};

function App() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [filter, setFilter] = useState<keyof AnalysisResult | "all">("all");

  const handleSubmit = async () => {
    const res = await fetch(
      `http://localhost:5000/analyze?text=${encodeURIComponent(text)}`
    );
    const data = await res.json();
    setAnalysis(data.result);
  };

  const renderHighlighted = () => {
    if (!analysis) return text;

    const tokens = text.split(/\s+/);

    return tokens.map((word, idx) => {
      let matchedType: keyof AnalysisResult | null = null;

      (Object.keys(analysis) as (keyof AnalysisResult)[]).forEach((key) => {
        if (analysis[key].includes(word)) {
          matchedType = key;
        }
      });

      const active =
        filter === "all" || (matchedType && filter === matchedType);

      return (
        <span
          key={idx}
          className={
            active && matchedType
              ? `${highlightColors[matchedType]} px-0.5 mx-0.5 rounded`
              : ""
          }
        >
          {word}{" "}
        </span>
      );
    });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* 1. Input Box */}
      <div className="flex flex-col space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your text here..."
          className="border rounded p-3 w-full min-h-[120px]"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Analyze
        </button>
      </div>

      {/* 2. Highlighted Text */}
      <div className="border rounded p-3 min-h-[120px]">
        {renderHighlighted()}
      </div>

      {/* 3. Toggle Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "names", "verbs", "places", "numbers"].map((key) => (
          <button
            key={key}
            onClick={() =>
              setFilter(key as keyof AnalysisResult | "all")
            }
            className={`py-1 px-3 rounded border ${
              filter === key
                ? "bg-blue-500 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
