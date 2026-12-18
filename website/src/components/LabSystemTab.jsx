import React from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink, FileText, ArrowRight, GitBranch,
  Terminal, HardDrive
} from 'lucide-react';
import { labSystemContent } from '../data/content';
import { getAssetUrl } from '../utils/url';

export default function LabSystemTab() {
  return (
    <div className="max-w-2xl mx-auto py-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-gray-700 leading-relaxed font-normal">

      {/* Sub-Navigation Toggle between Student Guide and History */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-8">
        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">
          Course Infrastructure & Tools
        </span>

        <div className="inline-flex rounded-lg bg-gray-100 p-0.5 text-xs font-medium">
          <span className="px-2.5 py-1 rounded bg-white text-gray-900 shadow-xs font-semibold">
            Guide
          </span>
          <Link
            to="/lab-system/history"
            className="px-2.5 py-1 rounded text-gray-600 hover:text-gray-900 transition-colors"
          >
            History
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="mb-8 pb-5 border-b border-gray-200">
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight mb-2">
          4C16 Lab System: Student Guide
        </h1>

        <p className="text-sm sm:text-base text-gray-600 mb-5">
          A quick overview of how your Colab workspace, Google Drive, and the 4c16.dev autograding portal fit together. For full step-by-step screenshots and troubleshooting, see the Lab System Handbook.
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={labSystemContent.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-tcd-blue text-white font-medium text-xs sm:text-sm hover:bg-tcd-blue-dark transition-colors shadow-xs"
          >
            Open 4c16.dev Portal
            <ExternalLink size={13} className="ml-1.5" />
          </a>
          <a
            href={getAssetUrl(labSystemContent.handbookUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-white text-gray-700 font-medium text-xs sm:text-sm border border-gray-300 hover:bg-gray-50 transition-colors shadow-xs"
          >
            <FileText size={13} className="mr-1.5 text-slate-500" />
            Lab System Handbook (PDF)
          </a>
          <Link
            to="/labs"
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-medium text-xs sm:text-sm hover:bg-slate-200 transition-colors"
          >
            Lab Assignments
            <ArrowRight size={13} className="ml-1.5" />
          </Link>
        </div>
      </header>

      {/* Section 1: The Three Services */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 tracking-tight">
          1. The Setup
        </h2>

        <div className="space-y-4">
          <div className="border-l-2 border-tcd-blue pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <Terminal size={16} className="mr-2 text-tcd-blue" />
              Google Colab (Compute)
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              Run and train your PyTorch models on hosted GPU runtimes directly in the browser, with no local Python or CUDA installation required.
            </p>
          </div>

          <div className="border-l-2 border-slate-400 pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <HardDrive size={16} className="mr-2 text-slate-600" />
              Trinity Google Drive (Storage)
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              Colab virtual machines reset when a session ends. Mounting your Trinity Google Drive keeps your notebooks, code, and trained model weights across sessions.
            </p>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <GitBranch size={16} className="mr-2 text-emerald-600" />
              4c16.dev (Git Repository & Autograding)
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              Hosts your private Git repository on Forgejo, the released lab materials, and your progress dashboard. Two Colab notebooks linked from <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a> handle all Git commands for you.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: How You Work */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 tracking-tight">
          2. How You Work
        </h2>

        <ol className="list-decimal list-outside pl-5 space-y-3 text-[15px] sm:text-base leading-7 text-gray-700">
          <li>
            <strong>One-time setup (start of term):</strong> Log in to <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a>, change your initial password, and follow the <strong>Initial setup</strong> instructions on your dashboard to run the init Colab notebook once.
          </li>
          <li>
            <strong>Start each session with the workflow notebook:</strong> Open your copy of the <strong>Daily Workflow</strong> notebook first to sync your repository and prepare the current lab, then open the lab notebook in Google Drive.
          </li>
          <li>
            <strong>Commit, push, and submit:</strong> Save your work by committing and pushing regularly (uncommitted local edits are overwritten on the next session setup). Run the submit step whenever you want to test your solution: automated checks run in seconds and stream results back to your notebook and <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a> dashboard. There is no penalty for resubmitting before the deadline.
          </li>
          <li>
            <strong>In-person oral vivas:</strong> Because baseline code and model checks are automated, lab hours are dedicated to oral vivas where demonstrators discuss your architecture, training choices, and understanding of the material.
          </li>
        </ol>

        <p className="text-xs sm:text-sm text-gray-500 mt-5">
          Full setup screenshots, Git basics, and FAQs are in the{' '}
          <a
            href={getAssetUrl(labSystemContent.handbookUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-tcd-blue font-medium hover:underline"
          >
            2026/2027 Lab System Handbook (PDF)
          </a>{' '}
          (also hosted in{' '}
          <a
            href="https://github.com/frcs/4C16-2627"
            target="_blank"
            rel="noopener noreferrer"
            className="text-tcd-blue font-medium hover:underline"
          >
            github.com/frcs/4C16-2627
          </a>
          ).
        </p>
      </section>

      {/* Bridge to History / Deep-Dive Page */}
      <section className="border-t border-gray-200 pt-6 mb-8">
        <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
          <div className="space-y-0.5">
            <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-tcd-blue">
              Architecture & Origins
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-900">
              Curious how the 4C16 autograding platform works under the hood?
            </h3>
            <p className="text-xs text-gray-600">
              Read how the system evolved from 2017 to today across three generations and the engineering decisions behind it.
            </p>
          </div>

          <Link
            to="/lab-system/history"
            className="flex-shrink-0 inline-flex items-center px-3.5 py-1.5 rounded-lg bg-tcd-blue text-white font-medium text-xs sm:text-sm hover:bg-tcd-blue-dark transition-colors shadow-xs"
          >
            Read History
            <ArrowRight size={13} className="ml-1.5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-5 border-t border-gray-100 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div>
          Platform: <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue hover:underline font-medium">4c16.dev</a> | Course Portal: <a href="https://frcs.github.io/4c16/" className="text-tcd-blue hover:underline font-medium">frcs.github.io/4c16</a>
        </div>
        <div>
          Dept. of Electronic & Electrical Engineering, Trinity College Dublin
        </div>
      </footer>

    </div>
  );
}
