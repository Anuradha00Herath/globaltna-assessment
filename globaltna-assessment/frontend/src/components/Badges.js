export const STATUS_COLORS = {
  Open: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Progress': 'bg-amber-50 text-amber-700 border-amber-200',
  Closed: 'bg-slate-100 text-slate-500 border-slate-200',
};

export const CATEGORY_COLORS = {
  Plumbing: 'bg-blue-50 text-blue-700',
  Electrical: 'bg-yellow-50 text-yellow-700',
  Painting: 'bg-pink-50 text-pink-700',
  Joinery: 'bg-orange-50 text-orange-700',
  Other: 'bg-slate-100 text-slate-600',
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[status] || STATUS_COLORS.Open}`}
    >
      {status}
    </span>
  );
}

export function CategoryBadge({ category }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${CATEGORY_COLORS[category] || CATEGORY_COLORS.Other}`}
    >
      {category || 'Other'}
    </span>
  );
}
