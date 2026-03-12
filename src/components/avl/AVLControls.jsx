import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Plus, Minus, Search, Shuffle, Trash2, Zap } from "lucide-react";

export default function AVLControls({
  onInsert,
  onDelete,
  onSearch,
  onRandom,
  onClear,
  speed,
  onSpeedChange,
  isAnimating,
}) {
  const [value, setValue] = useState("");

  const handleAction = (action) => {
    const num = parseInt(value);
    if (isNaN(num)) return;
    action(num);
    setValue("");
  };

  const speedLabel = speed <= 0.5 ? "Slow" : speed <= 1 ? "Normal" : speed <= 2 ? "Fast" : "Instant";

  return (
    <div className="space-y-5">
      {/* Value Input */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-indigo-300/70 uppercase tracking-wider">Node Value</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Enter a number..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAction(onInsert);
            }}
            disabled={isAnimating}
            className="bg-slate-900/60 border-indigo-500/20 text-white placeholder:text-slate-500 focus:border-indigo-400 focus:ring-indigo-400/20"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <Button
          onClick={() => handleAction(onInsert)}
          disabled={isAnimating || !value}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs h-9"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Insert
        </Button>
        <Button
          onClick={() => handleAction(onDelete)}
          disabled={isAnimating || !value}
          variant="outline"
          className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 font-semibold text-xs h-9"
        >
          <Minus className="w-3.5 h-3.5 mr-1" />
          Delete
        </Button>
        <Button
          onClick={() => handleAction(onSearch)}
          disabled={isAnimating || !value}
          variant="outline"
          className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300 font-semibold text-xs h-9"
        >
          <Search className="w-3.5 h-3.5 mr-1" />
          Search
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button
          onClick={onRandom}
          disabled={isAnimating}
          variant="outline"
          className="flex-1 border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/10 text-xs h-8"
        >
          <Shuffle className="w-3.5 h-3.5 mr-1" />
          Random Insert
        </Button>
        <Button
          onClick={onClear}
          disabled={isAnimating}
          variant="outline"
          className="border-slate-500/20 text-slate-400 hover:bg-slate-500/10 text-xs h-8"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" />
          Clear
        </Button>
      </div>

      {/* Speed Control */}
      <div className="space-y-3 pt-2 border-t border-indigo-500/10">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-indigo-300/70 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3 h-3" />
            Animation Speed
          </label>
          <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
            {speedLabel}
          </span>
        </div>
        <Slider
          value={[speed]}
          min={0.25}
          max={3}
          step={0.25}
          onValueChange={([v]) => onSpeedChange(v)}
          className="py-1"
        />
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>0.25×</span>
          <span>1×</span>
          <span>2×</span>
          <span>3×</span>
        </div>
      </div>
    </div>
  );
}