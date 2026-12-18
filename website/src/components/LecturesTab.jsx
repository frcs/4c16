import React from 'react';
import { BookOpen, FileText, Play, ExternalLink } from 'lucide-react';
import { lectures } from '../data/lectures';
import { getAssetUrl } from '../utils/url';

export default function LecturesTab() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <header className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-tcd-blue tracking-tight">
          Lectures & Handouts
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-gray-600">
          Online lecture notes, slides, tutorials, and recorded sessions.
        </p>
      </header>

      {/* Compact Two-Column Resource Strip */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-slate-50/80 border border-gray-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-tcd-blue font-semibold text-base">
              <BookOpen size={18} />
              Online Lecture Notes
            </div>
            <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
              Full written notes for 4C16/5C16, updated throughout the term.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href="https://frcs.github.io/4C16-LectureNotes/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-tcd-blue text-white hover:bg-tcd-blue-dark transition-colors"
            >
              Read Lecture Notes
              <ExternalLink size={13} className="ml-1.5" />
            </a>
            <a
              href="https://doi.org/10.5281/zenodo.17954655"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-gray-500 hover:text-tcd-blue hover:underline"
            >
              DOI: 10.5281/zenodo.17954655
            </a>
          </div>
        </div>

        <div className="bg-slate-50/80 border border-gray-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-base">
              <Play size={18} className="text-red-600" />
              Recorded Lectures
            </div>
            <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
              Archive of recorded lectures from 2018 on YouTube. Current year recordings are available on the module's MS Teams channel.
            </p>
          </div>
          <div className="mt-4">
            <a
              href="https://www.youtube.com/playlist?list=PLIo1iEzl5iB9NkulNR0X5vXN8AaEKglWT"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Open YouTube Playlist
              <ExternalLink size={13} className="ml-1.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Lecture Schedule List */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {lectures.map((lecture) => (
            <li key={lecture.id} className="px-4 py-4 sm:px-6 hover:bg-slate-50/60 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <span className="flex-shrink-0 w-7 h-7 flex items-center justify-center bg-slate-100 rounded text-xs font-mono font-semibold text-slate-600 mt-0.5">
                    {lecture.id}
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-gray-900">{lecture.title}</h2>
                    <p className="mt-0.5 text-sm text-gray-600">{lecture.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pl-10 sm:pl-0 sm:justify-end flex-shrink-0">
                  {lecture.resources.map((res, idx) => (
                    <React.Fragment key={idx}>
                      <a
                        href={getAssetUrl(res.url)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-blue-50 text-tcd-blue hover:bg-blue-100 transition-colors border border-blue-100"
                      >
                        <FileText size={12} className="mr-1.5" />
                        {res.type === 'slides' ? 'Slides' : res.text || 'Resource'}
                      </a>
                      {res.solution && (
                        <a
                          href={getAssetUrl(res.solution)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors border border-emerald-100"
                        >
                          <FileText size={12} className="mr-1.5" />
                          Solutions
                        </a>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center text-xs sm:text-sm text-gray-500 pt-2 space-y-1">
        <p>
          Current 2026/27 handouts repository:{' '}
          <a
            href="https://github.com/frcs/4C16-2627"
            target="_blank"
            rel="noreferrer"
            className="text-tcd-blue hover:underline"
          >
            github.com/frcs/4C16-2627
          </a>
        </p>
        <p>
          Previous year slides can be found{' '}
          <a
            href="https://github.com/frcs/4C16-2526"
            target="_blank"
            rel="noreferrer"
            className="text-tcd-blue hover:underline"
          >
            here
          </a>
          .
        </p>
      </div>
    </div>
  );
}
