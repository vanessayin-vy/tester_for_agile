import React from 'react';
import {
  Home,
  Tv2,
  Flame,
  History,
  Clock,
  ThumbsUp,
  ListVideo,
  Gamepad2,
  Newspaper,
  Trophy,
  Radio,
  Sparkles,
  Settings,
  HelpCircle,
  MessageSquarePlus,
  Compass,
  ChevronRight,
  Music2,
  Plus
} from 'lucide-react';
import { Channel } from '../types';

interface SidebarProps {
  darkMode: boolean;
  collapsed: boolean;
  subscribedChannels: Channel[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onSelectChannel: (channel: Channel) => void;
  onOpenDiscoverModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  darkMode,
  collapsed,
  subscribedChannels,
  selectedCategory,
  setSelectedCategory,
  onSelectChannel,
  onOpenDiscoverModal
}) => {
  if (collapsed) {
    return (
      <aside
        id="yt-sidebar-collapsed"
        className={`w-18 shrink-0 flex flex-col items-center py-3 gap-6 transition-colors select-none hidden sm:flex ${
          darkMode ? 'bg-[#0f0f0f] text-gray-200 border-r border-[#272727]' : 'bg-white text-gray-800 border-r border-gray-200'
        }`}
      >
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] w-16 hover:${
            darkMode ? 'bg-[#272727]' : 'bg-gray-100'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </a>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] w-16 hover:${
            darkMode ? 'bg-[#272727]' : 'bg-gray-100'
          }`}
        >
          <Tv2 className="w-5 h-5" />
          <span>Shorts</span>
        </a>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] w-16 text-red-500 font-semibold ${
            darkMode ? 'bg-[#272727]' : 'bg-gray-100'
          }`}
        >
          <Flame className="w-5 h-5 fill-current" />
          <span>Subscriptions</span>
        </a>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl text-[10px] w-16 hover:${
            darkMode ? 'bg-[#272727]' : 'bg-gray-100'
          }`}
        >
          <ListVideo className="w-5 h-5" />
          <span>You</span>
        </a>
      </aside>
    );
  }

  return (
    <aside
      id="yt-sidebar-expanded"
      className={`w-60 shrink-0 h-[calc(100vh-56px)] overflow-y-auto py-3 px-3 transition-colors select-none flex flex-col justify-between ${
        darkMode ? 'bg-[#0f0f0f] text-gray-200 border-r border-[#272727]' : 'bg-white text-gray-800 border-r border-gray-200'
      }`}
    >
      <div className="space-y-4 text-xs">
        {/* Main Feed Section */}
        <div className="space-y-0.5 border-b pb-3 border-gray-200 dark:border-[#272727]">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2.5 rounded-xl transition-colors font-medium ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <Home className="w-5 h-5 shrink-0" />
            <span className="text-sm">Home</span>
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2.5 rounded-xl transition-colors font-medium ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <Tv2 className="w-5 h-5 shrink-0" />
            <span className="text-sm">Shorts</span>
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2.5 rounded-xl transition-colors font-bold text-red-500 ${
              darkMode ? 'bg-[#272727]' : 'bg-gray-100'
            }`}
          >
            <Flame className="w-5 h-5 shrink-0 fill-current" />
            <span className="text-sm">Subscriptions</span>
          </a>
        </div>

        {/* You Section */}
        <div className="space-y-0.5 border-b pb-3 border-gray-200 dark:border-[#272727]">
          <div className="flex items-center justify-between px-3 py-1 font-bold text-sm">
            <span className="flex items-center gap-1.5">You <ChevronRight className="w-4 h-4 text-gray-400" /></span>
          </div>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <History className="w-5 h-5 shrink-0 text-gray-400" />
            <span>History</span>
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <ListVideo className="w-5 h-5 shrink-0 text-gray-400" />
            <span>Playlists</span>
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <Clock className="w-5 h-5 shrink-0 text-gray-400" />
            <span>Watch Later</span>
          </a>

          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-6 px-3 py-2 rounded-xl transition-colors ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
          >
            <ThumbsUp className="w-5 h-5 shrink-0 text-gray-400" />
            <span>Liked videos</span>
          </a>
        </div>

        {/* Subscribed Channels List */}
        <div className="space-y-0.5 border-b pb-3 border-gray-200 dark:border-[#272727]">
          <div className="flex items-center justify-between px-3 py-1 font-bold text-sm">
            <span>Subscriptions</span>
            <button
              onClick={onOpenDiscoverModal}
              className="text-red-500 hover:text-red-600 font-semibold text-xs flex items-center gap-1"
              title="Add Channel"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {subscribedChannels.length === 0 ? (
            <p className="px-3 py-2 text-xs text-gray-400">No subscriptions yet.</p>
          ) : (
            subscribedChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors text-left ${
                  darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative shrink-0">
                    <img
                      src={channel.avatarUrl}
                      alt={channel.name}
                      className={`w-6 h-6 rounded-full object-cover ${
                        channel.isLive ? 'ring-2 ring-red-600' : ''
                      }`}
                      referrerPolicy="no-referrer"
                    />
                    {channel.isLive && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-inherit" />
                    )}
                  </div>
                  <span className="truncate text-xs font-medium">{channel.name}</span>
                </div>

                {channel.isLive ? (
                  <Radio className="w-3.5 h-3.5 text-red-600 animate-pulse shrink-0 ml-1" />
                ) : (
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0 ml-1" />
                )}
              </button>
            ))
          )}
        </div>

        {/* Explore Categories Section */}
        <div className="space-y-0.5 border-b pb-3 border-gray-200 dark:border-[#272727]">
          <div className="px-3 py-1 font-bold text-sm">Explore</div>

          {[
            { label: 'Tech & Coding', icon: Compass },
            { label: 'Gaming', icon: Gamepad2 },
            { label: 'Science & Edu', icon: Sparkles },
            { label: 'Music & Lofi', icon: Music2 },
            { label: 'Food & Cooking', icon: Newspaper },
            { label: 'Live Now', icon: Radio }
          ].map((item) => {
            const IconComp = item.icon;
            const isSelected = selectedCategory === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setSelectedCategory(isSelected ? 'All' : item.label)}
                className={`w-full flex items-center gap-4 px-3 py-2 rounded-xl transition-colors text-left ${
                  isSelected
                    ? 'bg-red-600 text-white font-semibold'
                    : darkMode
                    ? 'hover:bg-[#272727] text-gray-300'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                <span className="text-xs truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Info & Copyright */}
      <div className="pt-4 px-3 text-[11px] text-gray-500 space-y-2">
        <p>© 2026 YouTube Replica LLC</p>
        <p>Built for AI Studio Build</p>
      </div>
    </aside>
  );
};
