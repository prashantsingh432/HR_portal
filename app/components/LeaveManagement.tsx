'use client';

import { useState } from 'react';

interface LeaveRequest {
  id: number;
  employeeName: string;
  type: 'vacation' | 'sick' | 'personal' | 'unpaid';
  startDate: string;
  endDate: string;
  days: number;
  status: 'pending' | 'approved' | 'rejected';
  reason: string;
}

export default function LeaveManagement() {
  const [leaveRequests] = useState<LeaveRequest[]>([
    {
      id: 1,
      employeeName: 'Emily Rodriguez',
      type: 'vacation',
      startDate: '2024-12-20',
      endDate: '2024-12-27',
      days: 8,
      status: 'pending',
      reason: 'Holiday travel',
    },
    {
      id: 2,
      employeeName: 'Lisa Garcia',
      type: 'sick',
      startDate: '2024-12-22',
      endDate: '2024-12-24',
      days: 3,
      status: 'approved',
      reason: 'Medical appointment',
    },
    {
      id: 3,
      employeeName: 'David Lee',
      type: 'vacation',
      startDate: '2025-01-02',
      endDate: '2025-01-10',
      days: 9,
      status: 'pending',
      reason: 'Family visit',
    },
    {
      id: 4,
      employeeName: 'Maria Santos',
      type: 'personal',
      startDate: '2024-12-19',
      endDate: '2024-12-19',
      days: 1,
      status: 'approved',
      reason: 'Personal matter',
    },
    {
      id: 5,
      employeeName: 'John Smith',
      type: 'vacation',
      startDate: '2025-01-15',
      endDate: '2025-01-22',
      days: 8,
      status: 'pending',
      reason: 'Annual vacation',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [selectedRequest, setSelectedRequest] = useState<number | null>(null);
  const [approvalComment, setApprovalComment] = useState<string>('');

  const filteredRequests = leaveRequests.filter(req =>
    filter === 'all' ? true : req.status === filter
  );

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      vacation: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300',
      sick: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300',
      personal: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
      unpaid: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300',
    };
    return colors[type];
  };

  const getStatusColor = (status: string) => {
    if (status === 'approved') return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
    if (status === 'pending') return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
    return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Leave Management</h2>
        <p className="text-gray-600 dark:text-gray-400">Manage employee leave requests</p>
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
          All Requests ({leaveRequests.length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'pending'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Pending ({leaveRequests.filter(r => r.status === 'pending').length})
        </button>
        <button
          onClick={() => setFilter('approved')}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            filter === 'approved'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          Approved ({leaveRequests.filter(r => r.status === 'approved').length})
        </button>
      </div>

      <div className="space-y-4">
        {filteredRequests.map((request) => (
          <div
            key={request.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                  {request.employeeName}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{request.reason}</p>
              </div>
              <div className="flex gap-2">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(request.type)}`}>
                  {request.type.charAt(0).toUpperCase() + request.type.slice(1)}
                </span>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-1">Start Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">{request.startDate}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-1">End Date</p>
                <p className="font-semibold text-gray-900 dark:text-white">{request.endDate}</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-1">Total Days</p>
                <p className="font-semibold text-gray-900 dark:text-white">{request.days} days</p>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 mb-1">Status</p>
                <p className="font-semibold text-gray-900 dark:text-white capitalize">
                  {request.status}
                </p>
              </div>
            </div>

            {request.status === 'pending' && (
              <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => setSelectedRequest(request.id)}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Approve
                </button>
                <button
                  onClick={() => setSelectedRequest(request.id)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No leave requests found.</p>
        </div>
      )}

      {selectedRequest && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Action Required
            </h3>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Please provide additional comments for this leave request approval/rejection.
            </p>

            <textarea
              value={approvalComment}
              onChange={(e) => setApprovalComment(e.target.value)}
              placeholder="Enter your comments here... (optional)"
              className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24 mb-4"
            />

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setApprovalComment('');
                  setSelectedRequest(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
                Approve
              </button>
              <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors">
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
