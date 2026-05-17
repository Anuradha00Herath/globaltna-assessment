import Link from 'next/link';
import { StatusBadge, CategoryBadge } from './Badges';

export default function JobCard({ job }) {
  const date = new Date(job.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Link href={`/jobs/${job._id}`} className="card p-5 block group">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h2 className="font-semibold text-slate-900 text-base group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
          {job.title}
        </h2>
        <StatusBadge status={job.status} />
      </div>

      <p className="text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">
        {job.description}
      </p>

      <div className="flex items-center gap-3 flex-wrap">
        <CategoryBadge category={job.category} />
        {job.location && (
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {job.location}
          </span>
        )}
        <span className="text-xs text-slate-400 ml-auto">{date}</span>
      </div>
    </Link>
  );
}
