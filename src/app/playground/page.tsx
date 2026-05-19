"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/editor/code-editor";
import { Play, RotateCcw, ChevronDown, Copy, Check } from "lucide-react";

const ALGORITHM_TEMPLATES = {
  bubbleSort: {
    name: "Bubble Sort",
    language: "javascript",
    code: `// Bubble Sort Algorithm
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// Test
const array = [64, 34, 25, 12, 22, 11, 90];
console.log("Original array:", array);
console.log("Sorted array:", bubbleSort([...array]));
`,
  },
  binarySearch: {
    name: "Binary Search",
    language: "javascript",
    code: `// Binary Search Algorithm
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Found
    } else if (arr[mid] < target) {
      left = mid + 1; // Search right half
    } else {
      right = mid - 1; // Search left half
    }
  }

  return -1; // Not found
}

// Test
const sortedArray = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
const target = 23;
const result = binarySearch(sortedArray, target);
console.log(\`Searching for \${target} in [\${sortedArray}]\`);
console.log(\`Found at index: \${result}\`);
`,
  },
  fibonacci: {
    name: "Fibonacci",
    language: "javascript",
    code: `// Fibonacci with Memoization
function fibonacci(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);
  return memo[n];
}

// Test
console.log("Fibonacci Sequence:");
for (let i = 0; i <= 10; i++) {
  console.log(\`F(\${i}) = \${fibonacci(i)}\`);
}
`,
  },
  quickSort: {
    name: "Quick Sort",
    language: "javascript",
    code: `// Quick Sort Algorithm
function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// Test
const array = [10, 7, 8, 9, 1, 5];
console.log("Original array:", array);
console.log("Sorted array:", quickSort([...array]));
`,
  },
  bfs: {
    name: "BFS",
    language: "javascript",
    code: `// Breadth-First Search
function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const result = [];

  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);

    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}

// Test graph
const graph = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 5],
  3: [1],
  4: [1, 5],
  5: [2, 4]
};

console.log("BFS traversal from node 0:");
console.log(bfs(graph, 0));
`,
  },
  dfs: {
    name: "DFS",
    language: "javascript",
    code: `// Depth-First Search
function dfs(graph, start, visited = new Set()) {
  visited.add(start);
  const result = [start];

  for (const neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      result.push(...dfs(graph, neighbor, visited));
    }
  }

  return result;
}

// Test graph
const graph = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 5],
  3: [1],
  4: [1, 5],
  5: [2, 4]
};

console.log("DFS traversal from node 0:");
console.log(dfs(graph, 0));
`,
  },
};

type TemplateKey = keyof typeof ALGORITHM_TEMPLATES;

export default function PlaygroundPage() {
  const [code, setCode] = useState(ALGORITHM_TEMPLATES.bubbleSort.code);
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [templateDropdownOpen, setTemplateDropdownOpen] = useState(false);
  const [currentTemplate, setCurrentTemplate] =
    useState<TemplateKey>("bubbleSort");
  const [copied, setCopied] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setOutput([]);

    try {
      // Capture console.log output
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args: any[]) => {
        logs.push(
          args
            .map((arg) =>
              typeof arg === "object"
                ? JSON.stringify(arg, null, 2)
                : String(arg)
            )
            .join(" ")
        );
      };

      // Execute the code
      // eslint-disable-next-line no-eval
      eval(code);

      // Restore console.log
      console.log = originalLog;

      setOutput(logs.length > 0 ? logs : ["Code executed successfully."]);
    } catch (error) {
      setOutput([`Error: ${error}`]);
    }

    setIsRunning(false);
  };

  const resetCode = () => {
    setCode(ALGORITHM_TEMPLATES[currentTemplate].code);
    setOutput([]);
  };

  const selectTemplate = (key: TemplateKey) => {
    setCurrentTemplate(key);
    setCode(ALGORITHM_TEMPLATES[key].code);
    setLanguage(ALGORITHM_TEMPLATES[key].language);
    setOutput([]);
    setTemplateDropdownOpen(false);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Code Playground
          </h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            Write, edit, and run algorithm code directly in your browser.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Template selector */}
          <div className="relative">
            <button
              onClick={() => setTemplateDropdownOpen(!templateDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[180px]"
            >
              <span>{ALGORITHM_TEMPLATES[currentTemplate].name}</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  templateDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {templateDropdownOpen && (
              <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[180px] shadow-2xl">
                {Object.entries(ALGORITHM_TEMPLATES).map(([key, template]) => (
                  <button
                    key={key}
                    onClick={() => selectTemplate(key as TemplateKey)}
                    className={`w-full px-4 py-3 text-left hover:bg-white/10 transition-colors ${
                      currentTemplate === key
                        ? "text-indigo-400 bg-indigo-500/10"
                        : "text-white/80"
                    }`}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language indicator */}
          <span className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white/50 text-sm">
            {language}
          </span>

          {/* Action buttons */}
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={copyCode}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              title="Copy code"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              <span className="text-sm">{copied ? "Copied!" : "Copy"}</span>
            </button>

            <button
              onClick={resetCode}
              className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              title="Reset"
            >
              <RotateCcw size={18} />
              <span className="text-sm">Reset</span>
            </button>

            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-500 rounded-xl text-white font-medium transition-colors disabled:opacity-30"
            >
              <Play size={18} />
              <span>Run</span>
            </button>
          </div>
        </div>

        {/* Editor */}
        <div className="mb-6">
          <CodeEditor
            language={language}
            value={code}
            onChange={setCode}
            height="450px"
          />
        </div>

        {/* Output */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <h3 className="text-white/60 text-sm font-medium mb-4 uppercase tracking-wider">
            Output
          </h3>
          <div className="bg-black/30 rounded-xl p-4 font-mono text-sm min-h-[120px] max-h-[200px] overflow-y-auto">
            {output.length > 0 ? (
              output.map((line, index) => (
                <div key={index} className="text-green-400">
                  {">"} {line}
                </div>
              ))
            ) : (
              <div className="text-white/30">
                Click &quot;Run&quot; to execute the code...
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
