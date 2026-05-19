"use client";

export function Legend() {
  const items = [
    { color: "bg-indigo-500/60", label: "Unsorted" },
    { color: "bg-yellow-500/90", label: "Comparing" },
    { color: "bg-red-500/90", label: "Swapping" },
    { color: "bg-purple-500/90", label: "Pivot" },
    { color: "bg-green-500/80", label: "Sorted" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-4">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-sm ${item.color}`} />
          <span className="text-white/40 text-xs">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
