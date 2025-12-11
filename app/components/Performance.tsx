'use client';

import { useState } from 'react';

interface PerformanceReview {
  id: number;
  employeeName: string;
  role: string;
  department: string;
  rating: number;
  reviewDate: string;
  reviewer: string;
  status: 'completed' | 'pending' | 'scheduled';
  comments: string;
}

export default function Performance() {
  const [reviews] = useState<PerformanceReview[]>([
    {
      id: 1,
      employeeName: 'Sarah Johnson',
      role: 'Product Designer',
      department: 'Design',
      rating: 4.8,
      reviewDate: '2024-12-10',
      reviewer: 'James Wilson',
      status: 'completed',
      comments: 'Excellent work on the UI redesign project. Shows great attention to detail.',
    },
    {
      id: 2,
      employeeName: 'Mike Chen',
      role: 'Senior Developer',
      department: 'Engineering',
      rating: 4.6,
      reviewDate: '2024-12-08',
      reviewer: 'James Wilson',
      status: 'completed',
      comments: 'Strong technical skills and great team collaboration.',
    },
    {
      id: 3,
      employeeName: 'Emily Rodriguez',
      role: 'Project Manager',
      department: 'Operations',
      rating: 0,
      reviewDate: '2025-01-15',
      reviewer: 'James Wilson',
      status: 'scheduled',
      comments: '',
    },
    {
      id: 4,
      employeeName: 'Alex Kumar',
      role: 'Data Analyst',
      department: 'Analytics',
      rating: 4.4,
      reviewDate: '2024-12-05',
      reviewer: 'James Wilson',
      status: 'completed',
      comments: 'Good analytical skills. Could improve communication with stakeholders.',
    },
    {
      id: 5,
      employeeName: 'Lisa Wong',
      role: 'Marketing Manager',
      department: 'Marketing',
      rating: 0,
      reviewDate: '2025-01-20',
      reviewer: 'James Wilson',
      status: 'pending',
      comments: '',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'completed' | 'pending' | 'scheduled'>('all');

  const filteredReviews = reviews.filter(review =>
    filter === 'all' ? true : review.status === filter
  );

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
    if (status === 'pending') return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300';
    return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
  };

  const getStarRating = (rating: number) => {
    if (rating === 0) return '−';
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 !== 0 ? '✨' : '');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Performance Reviews</h2>
        <p className="text-gray-600 dark:text-gray-400">Track and manage employee performance reviews</p>
      </div>

      <div className="mb-6 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          All Reviews ({reviews.length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'completed'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Completed ({reviews.filter(r => r.status === 'completed').length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'pending'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Pending ({reviews.filter(r => r.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('scheduled')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'scheduled'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Scheduled ({reviews.filter(r => r.status === 'scheduled').length})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                  {review.employeeName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{review.role}</p>
              </div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(review.status)}`}>
                {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
              </span>
            </div>

            <div className="mb-4 space-y-2 text-sm">
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-medium">Department:</span> {review.department}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-medium">Reviewer:</span> {review.reviewer}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-medium">Review Date:</span> {review.reviewDate}
              </p>
            </div>

            {review.status === 'completed' && (
              <>
                <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getStarRating(review.rating)}</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{review.rating}/5.0</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Comments</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{review.comments}</p>
                </div>
              </>
            )}

            {review.status === 'pending' && (
              <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg mb-4">
                <p className="text-sm text-orange-800 dark:text-orange-300">
                  Waiting for reviewer to complete the review. Expected by {review.reviewDate}
                </p>
              </div>
            )}

            {review.status === 'scheduled' && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  Review is scheduled for {review.reviewDate}
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                View Details
              </button>
              {review.status === 'pending' && (
                <button className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                  Complete Review
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredReviews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No performance reviews found.</p>
        </div>
      )}
    </div>
  );
}
