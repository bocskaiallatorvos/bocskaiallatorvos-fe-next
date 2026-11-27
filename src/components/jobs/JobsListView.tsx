import { UserPlus } from 'lucide-react';
import JobCard from '@/components/services/ServiceJob';
import { jobsList } from '@/data/jobs';

export default function JobsListView() {
    const jobs = jobsList;

    return (
        <section id="jobsList" className="py-20 min-h-screen bg-gradient-to-b from-brand to-white">
            <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12 animate-fade-in">
                    <h1 className="text-4xl font-bold text-brandHeaderColor mb-8 text-center">
                        Csatlakozz hozzánk!
                    </h1>
                    <p className="text-xl sm:text-2xl text-brandColor max-w-3xl mx-auto leading-relaxed">
                        Fedezd fel a karrier lehetőségeket és találd meg az álomállásodat
                    </p>
                    <div className="mt-6 inline-block">
                        <span className="inline-flex items-center px-4 py-2 bg-brandHero  text-stone-950 rounded-full text-sm font-medium">
                            <UserPlus className="w-4 h-4 mr-2" />
                            {jobs.length} aktív álláshirdetés
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            </div>
        </section>
    );
}
