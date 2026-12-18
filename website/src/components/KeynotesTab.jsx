import React from 'react';
import { Play, FileText } from 'lucide-react';
import { keynotes } from '../data/keynotes';
import { getAssetUrl } from '../utils/url';

export default function KeynotesTab() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-tcd-blue tracking-tight">
          Industry Keynotes
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-gray-600">
          Guest lectures from industry and academic speakers across previous years.
        </p>
      </header>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {keynotes.map((talk, index) => (
            <li key={index} className="px-4 py-4 sm:px-6 hover:bg-slate-50/60 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h2 className="text-base font-semibold text-gray-900">
                      {talk.title}
                    </h2>
                    {talk.date && (
                      <span className="text-xs font-mono text-gray-400">
                        {talk.date}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">{talk.speaker}</span>
                    {talk.affiliation && (
                      <span className="text-gray-500"> · {talk.affiliation}</span>
                    )}
                  </p>
                  {talk.description && (
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {talk.description}
                    </p>
                  )}
                </div>

                {(talk.video || talk.slides) && (
                  <div className="flex flex-wrap gap-2 flex-shrink-0 sm:pt-0.5">
                    {talk.video && (
                      <a
                        href={talk.video}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-red-50 text-red-700 hover:bg-red-100 transition-colors border border-red-100"
                      >
                        <Play size={12} className="mr-1.5 fill-current" />
                        Video
                      </a>
                    )}
                    {talk.slides && (
                      <a
                        href={getAssetUrl(talk.slides)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-blue-50 text-tcd-blue hover:bg-blue-100 transition-colors border border-blue-100"
                      >
                        <FileText size={12} className="mr-1.5" />
                        Slides
                      </a>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
