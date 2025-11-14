'use client';

/**
 * Header Component
 * Displays the app branding with personality and task count statistics
 */

interface HeaderProps {
  activeCount: number;
  completedCount: number;
}

export default function Header({ activeCount, completedCount }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white py-8 px-6 shadow-lg">
      <div className="max-w-4xl mx-auto">
        {/* App Title with personality */}
        <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
          ✨ TaskFlow
        </h1>
        <p className="text-purple-100 text-lg mb-4">
          Your mindful companion for getting things done
        </p>

        {/* Task Statistics */}
        <div className="flex gap-4 text-sm">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="font-semibold">{activeCount}</span>{' '}
            <span className="opacity-90">active</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span className="font-semibold">{completedCount}</span>{' '}
            <span className="opacity-90">completed</span>
          </div>
        </div>
      </div>
    </header>
  );
}
