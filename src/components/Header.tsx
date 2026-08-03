import React, { useState } from 'react';
import {
  Menu,
  Search,
  Mic,
  Video,
  Bell,
  User,
  Moon,
  Sun,
  X,
  Plus,
  CheckCircle2,
  Settings,
  HelpCircle,
  MessageSquarePlus,
  LogOut,
  Radio,
  Upload
} from 'lucide-react';
import { NotificationItem } from '../types';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (val: boolean | ((prev: boolean) => boolean)) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  notifications: NotificationItem[];
  markNotificationsRead: () => void;
  onOpenDiscoverModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  setSidebarCollapsed,
  searchQuery,
  setSearchQuery,
  notifications,
  markNotificationsRead,
  onOpenDiscoverModal
}) => {
  const [showSearchMobile, setShowSearchMobile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setSearchQuery('React tutorials');
    }, 2000);
  };

  return (
    <header
      id="yt-header"
      className={`sticky top-0 z-40 h-14 w-full flex items-center justify-between px-4 transition-colors ${
        darkMode ? 'bg-[#0f0f0f] text-white border-b border-[#272727]' : 'bg-white text-gray-900 border-b border-gray-200'
      }`}
    >
      {/* Left Section: Menu & Brand Logo */}
      <div className="flex items-center gap-4 min-w-[200px]">
        <button
          id="toggle-sidebar-btn"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          className={`p-2 rounded-full transition-colors ${
            darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
          }`}
          title="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1 group focus:outline-none"
          title="YouTube Home"
        >
          <div className="relative flex items-center justify-center text-red-600">
            <svg className="w-8 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tighter font-sans flex items-center">
            YouTube
            <span className="text-[10px] font-normal text-gray-400 ml-1 font-mono">US</span>
          </span>
        </a>
      </div>

      {/* Center Section: Search Bar & Voice Input */}
      <div
        className={`flex-1 max-w-[720px] mx-4 flex items-center justify-center ${
          showSearchMobile ? 'absolute inset-0 z-50 px-4 bg-inherit' : 'hidden md:flex'
        }`}
      >
        <div className="flex items-center w-full max-w-[600px] relative">
          <div
            className={`flex items-center w-full rounded-l-full border px-4 py-1.5 transition-all ${
              darkMode
                ? 'bg-[#121212] border-[#303030] focus-within:border-blue-500'
                : 'bg-white border-gray-300 focus-within:border-blue-600'
            }`}
          >
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              id="header-search-input"
              type="text"
              placeholder="Search subscriptions, channels or videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent outline-none text-sm placeholder-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-gray-400 hover:text-gray-600 p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            id="search-submit-btn"
            className={`px-6 py-2.5 rounded-r-full border border-l-0 transition-colors shrink-0 flex items-center justify-center ${
              darkMode
                ? 'bg-[#222222] border-[#303030] hover:bg-[#272727] text-gray-200'
                : 'bg-gray-100 border-gray-300 hover:bg-gray-200 text-gray-700'
            }`}
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Voice Search Button */}
        <button
          id="voice-search-btn"
          onClick={handleVoiceSearch}
          className={`ml-3 p-2.5 rounded-full transition-colors relative shrink-0 ${
            isListening ? 'bg-red-600 text-white animate-pulse' : darkMode ? 'bg-[#222222] hover:bg-[#272727]' : 'bg-gray-100 hover:bg-gray-200'
          }`}
          title="Search with your voice"
        >
          <Mic className="w-4 h-4" />
        </button>

        {showSearchMobile && (
          <button
            onClick={() => setShowSearchMobile(false)}
            className="ml-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Right Section: Mobile search button, Create, Notifications, Profile */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Search trigger for mobile screens */}
        <button
          onClick={() => setShowSearchMobile(true)}
          className={`md:hidden p-2 rounded-full ${darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'}`}
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Discover / Add Channel Quick Button */}
        <button
          id="discover-channels-btn"
          onClick={onOpenDiscoverModal}
          className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
            darkMode
              ? 'bg-[#222222] border-[#383838] hover:bg-[#333333] text-gray-100'
              : 'bg-gray-100 border-gray-300 hover:bg-gray-200 text-gray-800'
          }`}
        >
          <Plus className="w-3.5 h-3.5 text-red-500" />
          <span>Discover Channels</span>
        </button>

        {/* Create Button Menu */}
        <div className="relative">
          <button
            id="create-menu-btn"
            onClick={() => {
              setShowCreateMenu(!showCreateMenu);
              setShowNotifications(false);
              setShowUserMenu(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              darkMode ? 'bg-[#272727] hover:bg-[#383838] text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
            }`}
          >
            <Video className="w-4 h-4 text-red-500" />
            <span className="hidden sm:inline">Create</span>
          </button>

          {showCreateMenu && (
            <div
              className={`absolute right-0 mt-2 w-48 rounded-xl shadow-2xl border py-2 z-50 ${
                darkMode ? 'bg-[#212121] border-[#383838] text-white' : 'bg-white border-gray-200 text-gray-800'
              }`}
            >
              <button
                onClick={() => {
                  alert('Upload Video wizard launched. Drag and drop your MP4 files!');
                  setShowCreateMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <Upload className="w-4 h-4 text-red-500" />
                <span>Upload video</span>
              </button>
              <button
                onClick={() => {
                  alert('Go Live studio loading. Camera and audio permissions initialized.');
                  setShowCreateMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <Radio className="w-4 h-4 text-red-500" />
                <span>Go live</span>
              </button>
            </div>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            id="notifications-btn"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
              setShowCreateMenu(false);
              if (!showNotifications) markNotificationsRead();
            }}
            className={`p-2 rounded-full relative transition-colors ${
              darkMode ? 'hover:bg-[#272727]' : 'hover:bg-gray-100'
            }`}
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className={`absolute right-0 mt-2 w-80 sm:w-96 rounded-xl shadow-2xl border py-2 z-50 max-h-[480px] overflow-y-auto ${
                darkMode ? 'bg-[#212121] border-[#383838] text-white' : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-[#383838]">
                <h3 className="font-semibold text-sm">Notifications</h3>
                <button
                  onClick={markNotificationsRead}
                  className="text-xs text-blue-500 hover:underline flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Mark read
                </button>
              </div>

              {notifications.length === 0 ? (
                <div className="p-6 text-center text-sm text-gray-500">No new notifications</div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 px-4 py-3 border-b text-xs transition-colors ${
                      darkMode ? 'border-[#2d2d2d] hover:bg-[#2a2a2a]' : 'border-gray-100 hover:bg-gray-50'
                    } ${!item.read ? (darkMode ? 'bg-[#2b2b2b]/50' : 'bg-blue-50/50') : ''}`}
                  >
                    <img
                      src={item.channelAvatar}
                      alt={item.channelName}
                      className="w-9 h-9 rounded-full object-cover shrink-0 mt-0.5"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-xs line-clamp-1">{item.channelName}</p>
                      <p className="text-gray-400 mt-0.5 line-clamp-2">{item.videoTitle}</p>
                      <span className="text-[10px] text-gray-500 mt-1 block">{item.timeAgo}</span>
                    </div>
                    <img
                      src={item.videoThumbnail}
                      alt="Thumbnail"
                      className="w-14 h-9 rounded object-cover shrink-0 ml-1"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            id="user-profile-btn"
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
              setShowCreateMenu(false);
            }}
            className="w-8 h-8 rounded-full overflow-hidden ml-1 ring-2 ring-transparent hover:ring-red-500 transition-all focus:outline-none"
            title="User Settings"
          >
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>

          {showUserMenu && (
            <div
              className={`absolute right-0 mt-2 w-64 rounded-xl shadow-2xl border py-2 z-50 ${
                darkMode ? 'bg-[#212121] border-[#383838] text-white' : 'bg-white border-gray-200 text-gray-900'
              }`}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-[#383838]">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-semibold text-sm">Alex Developer</p>
                  <p className="text-xs text-gray-400">@alexdev_2026</p>
                </div>
              </div>

              {/* Dark mode switch inside profile menu */}
              <button
                id="theme-toggle-btn"
                onClick={() => setDarkMode((prev) => !prev)}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-xs transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
                  <span>Appearance: {darkMode ? 'Dark' : 'Light'}</span>
                </div>
                <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold">
                  {darkMode ? 'DARK' : 'LIGHT'}
                </span>
              </button>

              <button
                onClick={() => {
                  alert('Navigating to YouTube Account Settings');
                  setShowUserMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>

              <button
                onClick={() => {
                  alert('YouTube Help & Support drawer opened.');
                  setShowUserMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Help</span>
              </button>

              <button
                onClick={() => {
                  alert('Send Feedback dialog opened.');
                  setShowUserMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs transition-colors ${
                  darkMode ? 'hover:bg-[#383838]' : 'hover:bg-gray-100'
                }`}
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Send feedback</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
