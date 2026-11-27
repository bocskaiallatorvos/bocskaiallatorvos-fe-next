'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Job } from '@/lib/cms/types';
import JobApplicationForm from '@/components/JobApplicationForm';
import { ArrowLeft, MapPin, Briefcase, Calendar, Building2 } from 'lucide-react';

export default function JobDetailsView({ job }: { job: Job }) {
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const formatDescription = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.includes('<b>') && line.includes('</b>')) {
        const parts = line.split(/(<b>.*?<\/b>)/g);
        return (
          <p key={index} className="mb-3">
            {parts.map((part, i) => {
              if (part.startsWith('<b>') && part.endsWith('</b>')) {
                const boldText = part.replace(/<\/?b>/g, '');
                return (
                  <strong key={i} className="font-bold text-gray-900">
                    {boldText}
                  </strong>
                );
              }
              return <span key={i}>{part}</span>;
            })}
          </p>
        );
      }
      if (line.startsWith('•')) {
        return (
          <li key={index} className="ml-4 mb-2 text-gray-700">
            {line.substring(1).trim()}
          </li>
        );
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }
      return (
        <p key={index} className="mb-3 text-gray-700">
          {line}
        </p>
      );
    });
  };

  return (
    <>
      <section id="jobDetail" className="py-20 min-h-screen bg-gradient-to-b from-brand to-white">
        <div className="bg-brandColor text-white py-8 shadow-lg">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/karrier"
              className="inline-flex font-medium items-center text-brandButton hover:text-white transition-colors mb-6 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Vissza az álláshirdetésekhez
            </Link>
            <h1 className="text-4xl font-bold mb-4 animate-fade-in">{job.title}</h1>
            <div className="flex flex-wrap gap-4 ">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center">
                <Briefcase className="w-5 h-5 mr-2" />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                <span>{job.department}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <span>Közzétéve: {new Date(job.postedDate).toLocaleDateString('hu-HU')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-8 animate-slide-up">
                <div className="prose prose-lg max-w-none">
                  <div className="text-xl text-gray-700 mb-8 pb-8 border-b border-gray-200">
                    {job.summary}
                  </div>
                  <div className="space-y-2">
                    {formatDescription(job.description)}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8 animate-slide-up">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Érdekel ez a pozíció?
                </h3>
                <p className="text-gray-700 mb-6">
                  Jelentkezz most és csatlakozz csapatunkhoz!
                </p>
                {/*<button
                  onClick={() => setShowApplicationForm(true)}
                  className="w-full bg-brandButton text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-brandButtonHover transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Jelentkezem
                </button>*/}
                <a 
                href="mailto:info@bocskaiallatorvos.hu"
                className="w-full bg-brandButton text-white py-4 px-6 rounded-lg font-bold text-base hover:bg-brandButtonHover transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >info@bocskaiallatorvos.hu</a>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Állás információk</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Típus:</span>
                      <span className="font-medium text-gray-900">{job.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Pozíció:</span>
                      <span className="font-medium text-gray-900">{job.department}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Helyszín:</span>
                      <span className="font-medium text-gray-900">{job.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showApplicationForm && (
        <JobApplicationForm
          jobTitle={job.title}
          onClose={() => setShowApplicationForm(false)}
        />
      )}
    </>
  );
}
