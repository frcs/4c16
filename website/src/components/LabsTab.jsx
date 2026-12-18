import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { labsContent } from '../data/content';
import envImg from '../assets/lab-env.jpg';
import projectsImg from '../assets/slide-labs.png';

export default function LabsTab() {
  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-tcd-blue tracking-tight">
          Labs & Projects
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-gray-600">
          Practical sessions, lab environment, and course projects.
        </p>
      </header>

      <section className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="md:grid md:grid-cols-2">
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              {labsContent.labEnvironment.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">
              {labsContent.labEnvironment.description}
            </p>
            <p className="text-sm text-tcd-blue bg-blue-50/70 border-l-2 border-tcd-blue px-3.5 py-2.5 rounded-r mb-6">
              {labsContent.labEnvironment.highlight}
            </p>
            <div>
              <Link
                to="/lab-system"
                className="inline-flex items-center px-4 py-2 rounded-md bg-tcd-blue text-white font-medium text-sm hover:bg-tcd-blue-dark transition-colors"
              >
                Open Lab System Guide
                <ArrowRight size={15} className="ml-1.5" />
              </Link>
            </div>
          </div>
          <div className="bg-slate-50 flex items-center justify-center p-6 sm:p-8 border-t md:border-t-0 md:border-l border-gray-200">
            <img
              src={envImg}
              alt="Lab Environment Diagram"
              className="rounded-md max-w-full h-auto border border-gray-200"
            />
          </div>
        </div>
      </section>

      <section className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {labsContent.projects.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img
            src={projectsImg}
            alt="Course Projects"
            className="rounded-md border border-gray-200"
          />
          <div>
            <p className="text-gray-700 mb-4 text-base">
              {labsContent.projects.intro}
            </p>
            <ul className="list-disc list-outside pl-5 space-y-2.5 text-sm sm:text-base text-gray-700">
              {labsContent.projects.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
