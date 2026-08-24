import React from 'react';

export const MovieSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 shimmer-effect flex flex-col md:flex-row h-full min-h-[220px]"
    >
      {/* Poster Skeleton */}
      <div className="w-full md:w-36 h-48 md:h-full bg-slate-800/60 shrink-0" />
      
      {/* Content Skeleton */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-2">
          {/* Badge & Year */}
          <div className="flex items-center gap-2">
            <div className="w-20 h-5 rounded-full bg-slate-800/80" />
            <div className="w-12 h-5 rounded bg-slate-800/80" />
          </div>
          {/* Title */}
          <div className="w-3/4 h-6 rounded bg-slate-800/90" />
          {/* Metadata: Score, Runtime */}
          <div className="flex gap-3">
            <div className="w-16 h-4 rounded bg-slate-800/70" />
            <div className="w-20 h-4 rounded bg-slate-800/70" />
          </div>
          {/* Synopsis */}
          <div className="space-y-1.5 pt-1">
            <div className="w-full h-3.5 rounded bg-slate-800/60" />
            <div className="w-5/6 h-3.5 rounded bg-slate-800/60" />
            <div className="w-4/6 h-3.5 rounded bg-slate-800/60" />
          </div>
        </div>

        {/* Button */}
        <div className="w-full h-10 rounded-xl bg-slate-800/80 mt-2" />
      </div>
    </div>
  );
};
