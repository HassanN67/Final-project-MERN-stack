import React from 'react'
import { useAuth } from '../hooks/useAuth'
import ProfileForm from '../components/auth/ProfileForm'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Profile = () => {
  const { user, loading } = useAuth()

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Profile Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your account information and preferences
          </p>
        </div>

        {/* Profile Form */}
        <ProfileForm />

        {/* Account Information */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Member since:</span>
              <p className="text-gray-900 dark:text-white">
                {new Date(user.createdAt || Date.now()).toLocaleDateString()}
              </p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Account role:</span>
              <p className="text-gray-900 dark:text-white capitalize">
                {user.role}
              </p>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">User ID:</span>
              <p className="text-gray-900 dark:text-white font-mono text-xs">
                {user._id}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile