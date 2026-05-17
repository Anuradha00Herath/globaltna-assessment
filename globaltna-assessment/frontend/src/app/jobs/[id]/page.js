'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchJob, updateJobStatus, deleteJob } from '../../../lib/api';
import { StatusBadge, CategoryBadge } from '../../../components/Badges';

const STATUSES = ['Open', 'In Progress', 'Closed'];

export default function JobDetailPage({ params }) {
  const router = useRouter();
  const { id } = params;

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    fetchJob(id)
      .then(setJob)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setUpdatingStatus(true);
    try {
      const updated = await updateJobStatus(id, newStatus);
      setJob(updated);
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setDeleting(true);
    try {
      await deleteJob(id);
      router.push('/');
    } catch (err) {
      alert(err.message);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto animate-pulse">
        <div className="h-6 bg-slate-200 rounded w-3/4 mb-4" />
        <div className="h-4 bg-slate-100 rounded w-full mb-2" />
        <div className="h-4 bg-slate-100 rounded w-5/6 mb-2" />
        <div className="h-4 bg-slate-100 rounded w-2/3" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <p className="text-red-600 font-medium mb-2">{error}</p>
        <Link href="/" className="btn-secondary">Back to listings</Link>
      </div>
    );
  }

  const date = new Date(job.createdAt).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back link */}
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-slate-600 mb-5 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to listings
      </Link>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-start gap-3 mb-3">
            <h1 className="text-xl font-bold text-slate-900 flex-1 leading-snug">{job.title}</h1>
            <StatusBadge status={job.status} />
          </div>

          <div className="flex flex-wrap gap-3 items-center text-sm text-slate-400">
            <CategoryBadge category={job.category} />
            {job.location && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {job.location}
              </span>
            )}
            <span>Posted {date}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{job.description}</p>
          </div>

          {/* Contact info */}
          {(job.contactName || job.contactEmail) && (
            <div>
              <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Contact</h2>
              <div className="bg-slate-50 rounded-lg p-4 space-y-1">
                {job.contactName && (
                  <p className="text-sm text-slate-700 font-medium">{job.contactName}</p>
                )}
                {job.contactEmail && (
                  <a href={`mailto:${job.contactEmail}`} className="text-sm text-blue-600 hover:underline">
                    {job.contactEmail}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Update status */}
          <div>
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Update Status</h2>
            <div className="flex items-center gap-3">
              <select
                value={job.status}
                onChange={handleStatusChange}
                disabled={updatingStatus}
                className="input max-w-[200px]"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {updatingStatus && <span className="text-xs text-slate-400 animate-pulse">Saving…</span>}
            </div>
          </div>

          {/* Delete */}
          <div className="pt-2 border-t border-slate-100">
            {confirmDelete ? (
              <div className="flex items-center gap-3">
                <p className="text-sm text-slate-600">Are you sure? This cannot be undone.</p>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="btn-danger"
                >
                  {deleting ? 'Deleting…' : 'Yes, delete'}
                </button>
                <button onClick={() => setConfirmDelete(false)} className="btn-secondary">
                  Cancel
                </button>
              </div>
            ) : (
              <button onClick={handleDelete} className="btn-danger">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete Request
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
