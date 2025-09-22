'use client';

import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-md w-full space-y-8 mx-auto">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Stay updated with important events and deadlines</p>
        </div>
        
        <div className="mt-8 bg-white dark:bg-gray-900 shadow rounded-lg p-6">
          <div className="space-y-6">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">No new notifications</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Check back later for updates</p>
            </div>
            
            <div className="text-center mt-6">
              <Link href="/dashboard" className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 font-medium">
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}