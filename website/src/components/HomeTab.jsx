import React from 'react';
import { User } from 'lucide-react';
import { homeContent } from '../data/content';
import xkcdImg from '../assets/machine_learning.png';
import francoisImg from '../assets/FrancoisPitie.jpg';
import nilsImg from '../assets/NilsPeters.webp';

export default function HomeTab() {
  return (
    <div className="max-w-5xl mx-auto">
      {/* Title Section */}
      <header className="mb-10 pb-6 border-b border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-tcd-blue leading-tight">
          Deep Learning & Its Applications
        </h1>
        <p className="mt-2 text-base sm:text-lg text-gray-500">
          EEU44C16 / EE5C16, Department of Electronic & Electrical Engineering, Trinity College Dublin
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Column: Course Overview */}
        <div className="lg:w-3/5 space-y-8">
          <section className="space-y-4 text-gray-700 leading-relaxed text-[15px] sm:text-base">
            <p>
              This module introduces Machine Learning with a focus on Deep Learning. Offered by the{' '}
              <a
                href="https://www.tcd.ie/eleceng/"
                className="text-tcd-blue hover:underline font-medium"
              >
                Department of Electronic & Electrical Engineering
              </a>{' '}
              at{' '}
              <a
                href="https://www.tcd.ie"
                className="text-tcd-blue hover:underline font-medium"
              >
                Trinity College Dublin
              </a>
              , it is designed for fourth- and fifth-year students.
            </p>
            <p>
              The course starts with core Machine Learning foundations: least squares, logistic regression, classic classifiers, and model evaluation. It then moves into deep neural network architectures, covering feedforward networks, convolutional neural networks (CNNs), recurrent neural networks (RNNs), transformers, generative models, and large language models.
            </p>
            <p>
              The material has been developed with input from industry practitioners at Google, YouTube, and Intel. Practical labs use PyTorch on Google Colab and are automatically assessed through our Git-based platform at{' '}
              <a
                href="https://4c16.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-tcd-blue hover:underline font-medium"
              >
                4c16.dev
              </a>
              .
            </p>
          </section>

          <figure className="pt-2 flex flex-col items-center lg:items-start">
            <img
              src={xkcdImg}
              alt="XKCD Machine Learning Comic"
              className="max-w-xs w-full rounded-lg border border-gray-200"
            />
            <figcaption className="mt-2">
              <a
                href="https://xkcd.com/1838/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-gray-400 hover:text-tcd-blue transition-colors"
              >
                xkcd.com/1838
              </a>
            </figcaption>
          </figure>
        </div>

        {/* Right Column: Teaching Team */}
        <div className="lg:w-2/5">
          <div className="bg-slate-50/80 rounded-xl p-6 border border-gray-200 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-5 pb-2 border-b border-gray-200">
              Teaching Team
            </h2>

            <div className="space-y-5">
              {homeContent.instructors.people.map((person, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center border border-gray-200 text-gray-400 overflow-hidden">
                      {person.name.includes('François') ? (
                        <img src={francoisImg} alt={person.name} className="w-full h-full object-cover" />
                      ) : person.name.includes('Nils') ? (
                        <img src={nilsImg} alt={person.name} className="w-full h-full object-cover" />
                      ) : (
                        <User size={26} />
                      )}
                    </div>
                  </div>
                  <div className="pt-1">
                    <h3 className="text-base font-semibold text-gray-900 leading-tight">
                      {person.link ? (
                        <a
                          href={person.link}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-tcd-blue hover:underline"
                        >
                          {person.name}
                        </a>
                      ) : (
                        person.name
                      )}
                    </h3>
                    <p className="text-sm text-tcd-blue font-medium">{person.role}</p>
                    {person.description && (
                      <p className="text-sm text-gray-500 mt-1">{person.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
