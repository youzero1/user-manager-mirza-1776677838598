'use client';

import { User } from '@/types';
import { FiAlertTriangle, FiX } from 'react-icons/fi';

interface DeleteConfirmModalProps {
  user: User;
  onClose: () => void;
  onConfirm: () => void;
  submitting: boolean;
}

export default function DeleteConfirmModal({ user, onClose, onConfirm, submitting }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 text-red-600 p-2 rounded-lg">
              <FiAlertTriangle size={18} />
            </div>
            <h2 className="text-base font-bold text-slate-800">Delete User</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-slate-800">{user.name}</span>? This action cannot be undone and all associated data will be permanently removed.
          </p>

          <div className="mt-4 bg-slate-50 rounded-lg p-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <span className="font-medium">Email:</span>
              <span className="text-slate-500">{user.email}</span>
            </div>
            {user.phone && (
              <div className="flex items-center gap-2 text-slate-600 mt-1">
                <span className="font-medium">Phone:</span>
                <span className="text-slate-500">{user.phone}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-5">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={submitting}
              className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Deleting...
                </>
              ) : (
                'Delete User'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
