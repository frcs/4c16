import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, FileText, ArrowRight, GitBranch, 
  Terminal, HardDrive, CheckCircle2, BookOpen, Clock, Award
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
          A practical overview of how your development environment, cloud storage, Git repository, and automated grading engine work together.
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

      {/* Section 1: The Three Pillars */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 tracking-tight">
          1. Your Development Environment
        </h2>
        
        <p className="text-[15px] sm:text-base leading-7 mb-5 text-gray-700">
          To ensure that every student has equal access to powerful GPU compute without software installation headaches, your lab environment is split across three decoupled services:
        </p>

        <div className="space-y-4">
          <div className="border-l-2 border-tcd-blue pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <Terminal size={16} className="mr-2 text-tcd-blue" />
              Interactive Execution: Google Colab GPUs
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              You write, train, and test your PyTorch deep learning models using Google Colab. Colab provides free access to hosted GPU runtimes directly inside your browser. You do not need to install PyTorch, CUDA drivers, or local packages on your personal computer.
            </p>
          </div>

          <div className="border-l-2 border-slate-400 pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <HardDrive size={16} className="mr-2 text-slate-600" />
              Persistent Storage: Trinity Google Drive
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              Free Colab instances are ephemeral: when your session disconnects, temporary files on the virtual machine are wiped. To preserve your work, our workflow mounts your institutional Trinity Google Drive. All of your Jupyter notebooks, code scripts, datasets, and trained model checkpoints (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">.pt</code> / <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">.pth</code> files) are stored directly on your Drive, ensuring that your work is safe across restarts.
            </p>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3.5 sm:pl-4">
            <h3 className="font-semibold text-gray-900 text-sm sm:text-base flex items-center">
              <GitBranch size={16} className="mr-2 text-emerald-600" />
              Course Repositories & Portal: Forgejo on 4c16.dev
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              Your coursework repositories are hosted on our self-hosted <strong>Forgejo</strong> Git server at <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a>. Each student is provisioned a private repository (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">&lt;username&gt;-code</code>, cloned as <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">code</code>) alongside a read-only released materials repository (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">labs-source-dist</code>), with all official lab work stored under <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">dist/lab-XX/</code>. Because free Colab accounts do not offer a standard terminal, your <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a> dashboard links to two dedicated Colab notebooks: a one-time setup notebook (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">4c16-init</code>) and a daily workflow notebook (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">4c16-git-workflow</code>) that handle Drive mounting, lab checkout, commits, pushes, and grading submissions over SSH.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Assessment Loop */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 tracking-tight">
          2. The Assessment & Autograding Loop
        </h2>

        <p className="text-[15px] sm:text-base leading-7 mb-3.5">
          Assessment in 4C16 is automated, transparent, and continuous. In each session, you run two Colab notebooks side by side: your daily workflow notebook (<code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">4c16-git-workflow</code>) and the current lab notebook from Google Drive.
        </p>

        <ol className="list-decimal list-outside pl-5 space-y-3 text-[15px] sm:text-base leading-7 mb-5 text-gray-700">
          <li>
            <strong>Prepare Your Lab Session:</strong> Always open your daily workflow notebook first, enter the lab ID, and run the setup cell. This mounts Google Drive, syncs your local repository with <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">origin/main</code>, and prepares <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">MyDrive/4c16-labs/code/dist/lab-XX/</code>. Then open the lab notebook in Google Drive and work through the exercises.
          </li>
          <li>
            <strong>Commit & Push Regularly:</strong> When you complete a section or want to back up your work, run Step 4 of the workflow notebook to stage, commit (with a message identifying the lab, e.g. <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">lab 1: update exercise solutions</code>), and push to <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">origin/main</code>. Uncommitted local edits are overwritten on the next session setup, so commit and push frequently.
          </li>
          <li>
            <strong>Submit for Official Grading:</strong> Run Step 5 of the workflow notebook (which runs <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">git submit-lab &lt;lab_id&gt;</code>) to tag your submission and notify Forgejo. Forgejo dispatches a signed webhook to our backend, which validates the request in a durable inbox and queues a grading job in PostgreSQL.
          </li>
          <li>
            <strong>Automated Assessment Execution:</strong> A dedicated background grading worker claims your job, clones your submitted commit alongside the immutable official assessment suite for that lab, and runs <code className="text-xs bg-slate-100 px-1 py-0.5 rounded font-mono border border-slate-200">assess-lab</code>:
            <ul className="list-disc list-outside pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-gray-600">
              <li>Verifies syntax and layer architecture implementations.</li>
              <li>Checks tensor shapes and dimensions across forward passes.</li>
              <li>Loads your trained model weights and measures performance against unseen validation/test sets.</li>
            </ul>
          </li>
          <li>
            <strong>Live Notebook & Dashboard Feedback:</strong> Test results stream directly into your workflow notebook and are archived as Git notes. You can also check your authoritative <strong>Labs Report</strong>, per-exercise pass/fail counts, and submission logs at <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a>.
          </li>
          <li>
            <strong>Iterate Freely Before the Deadline:</strong> There is no penalty for multiple submissions. You are encouraged to inspect test failures, debug your code, retrain with improved hyperparameters, commit and push, and resubmit as many times as you like before the deadline.
          </li>
        </ol>
      </section>

      {/* Section 3: Oral Vivas */}
      <section className="mb-10">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 tracking-tight">
          3. Continuous Oral Vivas: Defending Your Work
        </h2>

        <p className="text-[15px] sm:text-base leading-7 mb-3.5">
          The autograding platform handles the routine mechanics of code execution and tensor shape verification. This fundamentally changes what happens during in-person laboratory sessions:
        </p>

        <p className="text-[15px] sm:text-base leading-7 mb-3.5">
          Rather than having teaching assistants spend lab hours checking syntax or manually grading notebooks, laboratory contact hours are dedicated to <strong>continuous oral vivas</strong>. Demonstrators and lecturers will sit with you to discuss your code, ask you to explain your model architecture, probe your understanding of training dynamics (loss curves, learning rates, regularisation), and challenge you to defend your engineering decisions.
        </p>

        <p className="text-[15px] sm:text-base leading-7 mb-3.5">
          Achieving a passing score on the automated test suite is the baseline requirement; your oral viva confirms that you genuinely understand the underlying theory and practical mechanics of your model.
        </p>
      </section>

      {/* Section 4: Getting Started Checklist */}
      <section className="mb-10 bg-slate-50/80 border border-slate-200/80 rounded-lg p-4 sm:p-5 space-y-3">
        <h2 className="text-sm sm:text-base font-semibold text-gray-900 flex items-center">
          <BookOpen size={16} className="mr-2 text-tcd-blue" />
          Getting Started Checklist
        </h2>

        <div className="space-y-2.5 text-xs sm:text-sm text-gray-600">
          <div className="flex items-start">
            <CheckCircle2 size={16} className="mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">1. Add Colaboratory to Google Drive:</strong> In your Trinity Google Drive settings, open <em>Manage apps &rarr; Connect more apps</em> and install <strong>Colaboratory</strong>.
            </div>
          </div>

          <div className="flex items-start">
            <CheckCircle2 size={16} className="mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">2. Log in to 4c16.dev:</strong> Visit <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a>, sign in with your TCD email and initial password, change your password, and authorize <code className="text-xs bg-white px-1 py-0.5 rounded border border-slate-200 font-mono">4c16-portal</code>.
            </div>
          </div>

          <div className="flex items-start">
            <CheckCircle2 size={16} className="mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">3. Run the One-Time Initial Setup Notebook:</strong> On your <a href={labSystemContent.platformUrl} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">4c16.dev</a> dashboard, open <strong>Initial setup &rarr; Instructions</strong>, copy your personalised configuration block (containing your pre-provisioned SSH key), save a copy of the init Colab notebook to your Google Drive, paste the block into Step 0, and run each cell in sequence.
            </div>
          </div>

          <div className="flex items-start">
            <CheckCircle2 size={16} className="mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">4. Use the Daily Workflow Notebook:</strong> Save a copy of the <strong>Daily Workflow</strong> Colab notebook from your dashboard to your Google Drive. Open it first at the start of every lab session to prepare <code className="text-xs bg-white px-1 py-0.5 rounded border border-slate-200 font-mono">dist/lab-XX/</code>, commit and push your changes, and run Step 5 to submit for automated grading.
            </div>
          </div>

          <div className="flex items-start">
            <CheckCircle2 size={16} className="mr-2 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900">5. Read the Handbook:</strong> See the <a href={getAssetUrl(labSystemContent.handbookUrl)} target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">2026/2027 Lab System Handbook (PDF)</a> (also in <a href="https://github.com/frcs/4C16-2627" target="_blank" rel="noopener noreferrer" className="text-tcd-blue font-medium hover:underline">github.com/frcs/4C16-2627</a>) for step-by-step screenshots, Git basics, and FAQs.
            </div>
          </div>
        </div>
      </section>

      {/* Bridge to History / Deep-Dive Page */}
      <section className="border-t border-gray-200 pt-6 mb-8">
        <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5">
          <div className="space-y-0.5">
            <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-tcd-blue">
              Architecture & Origins
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-900">
              Curious how the 4C16 autograding cloud works under the hood?
            </h3>
            <p className="text-xs text-gray-600">
              Read how the platform evolved from 2017 to today across three generations, the single-host Docker stack, and the engineering decisions behind it.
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



