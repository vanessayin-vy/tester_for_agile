import React, { useState, useMemo } from 'react';
import {
  LayoutGrid,
  List,
  ArrowUpDown,
  Search,
  Plus,
  SlidersHorizontal,
  Bell,
  CheckCircle2,
  Tv,
  Flame,
  Radio,
  Filter
} from 'lucide-react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ChannelCard } from './components/ChannelCard';
import { ChannelListItem } from './components/ChannelListItem';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { ChannelDetailModal } from './components/ChannelDetailModal';
import { DiscoverChannelsModal } from './components/DiscoverChannelsModal';
import { INITIAL_CHANNELS, DISCOVER_CHANNELS, INITIAL_NOTIFICATIONS } from './data/mockChannels';
import {
  Channel,
  NotificationItem,
  NotificationSetting,
  SortOption,
  Video,
  ViewMode
} from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [sortOption, setSortOption] = useState<SortOption>('relevance');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [localSearch, setLocalSearch] = useState<string>('');

  // Channel & Subscriptions State
  const [channels, setChannels] = useState<Channel[]>(INITIAL_CHANNELS);
  const [discoverList, setDiscoverList] = useState<Channel[]>(DISCOVER_CHANNELS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Modal States
  const [selectedVideo, setSelectedVideo] = useState<{ video: Video; channel: Channel } | null>(null);
  const [visitingChannel, setVisitingChannel] = useState<Channel | null>(null);
  const [showDiscoverModal, setShowDiscoverModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Subscribe / Unsubscribe
  const handleToggleSubscribe = (channelId: string) => {
    setChannels((prev) =>
      prev.map((c) => {
        if (c.id === channelId) {
          const nextState = !c.isSubscribed;
          triggerToast(
            nextState ? `Subscribed to ${c.name}` : `Unsubscribed from ${c.name}`
          );
          return { ...c, isSubscribed: nextState };
        }
        return c;
      })
    );
  };

  // Update Notification Bell Setting
  const handleNotificationChange = (channelId: string, level: NotificationSetting) => {
    setChannels((prev) =>
      prev.map((c) => {
        if (c.id === channelId) {
          triggerToast(`Notification setting updated to "${level}" for ${c.name}`);
          return { ...c, notificationSetting: level };
        }
        return c;
      })
    );
  };

  // Add new channel from discover list
  const handleSubscribeFromDiscover = (channel: Channel) => {
    const newChannel = { ...channel, isSubscribed: true };
    setChannels((prev) => [newChannel, ...prev]);
    setDiscoverList((prev) => prev.filter((c) => c.id !== channel.id));
    triggerToast(`Subscribed to ${channel.name}!`);
  };

  // Mark all notifications read
  const markNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Categories list
  const categoryOptions = [
    'All',
    'Tech & Coding',
    'Gaming',
    'Science & Edu',
    'Music & Lofi',
    'Food & Cooking',
    'Live Now'
  ];

  // Filtered & Sorted Subscribed Channels
  const filteredChannels = useMemo(() => {
    return channels
      .filter((c) => c.isSubscribed)
      .filter((c) => {
        // Search Filter (header query or local query)
        const query = (searchQuery || localSearch).toLowerCase();
        if (query) {
          const matchesName = c.name.toLowerCase().includes(query);
          const matchesHandle = c.handle.toLowerCase().includes(query);
          const matchesCat = c.category.toLowerCase().includes(query);
          const matchesVideo = c.recentVideos.some((v) => v.title.toLowerCase().includes(query));
          if (!matchesName && !matchesHandle && !matchesCat && !matchesVideo) return false;
        }

        // Category Filter
        if (selectedCategory === 'Live Now') return c.isLive;
        if (selectedCategory !== 'All' && c.category !== selectedCategory) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'alphabetical') {
          return a.name.localeCompare(b.name);
        }
        if (sortOption === 'subscribers') {
          return b.subscriberCountNum - a.subscriberCountNum;
        }
        if (sortOption === 'relevance') {
          return a.verified === b.verified ? 0 : a.verified ? -1 : 1;
        }
        // Default 'activity': newest or live first
        if (a.isLive && !b.isLive) return -1;
        if (!a.isLive && b.isLive) return 1;
        return b.lastActiveTimestamp - a.lastActiveTimestamp;
      });
  }, [channels, searchQuery, localSearch, selectedCategory, sortOption]);

  return (
    <div
      className={`min-h-screen w-full flex flex-col font-sans transition-colors ${
        darkMode ? 'bg-[#0f0f0f] text-gray-100' : 'bg-[#f9f9f9] text-gray-900'
      }`}
    >
      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        notifications={notifications}
        markNotificationsRead={markNotificationsRead}
        onOpenDiscoverModal={() => setShowDiscoverModal(true)}
      />

      {/* App Body: Sidebar + Main Content Feed */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Drawer Navigation */}
        <Sidebar
          darkMode={darkMode}
          collapsed={sidebarCollapsed}
          subscribedChannels={channels.filter((c) => c.isSubscribed)}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSelectChannel={(c) => setVisitingChannel(c)}
          onOpenDiscoverModal={() => setShowDiscoverModal(true)}
        />

        {/* Main Content Area */}
        <main
          id="yt-main-feed"
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 max-w-7xl mx-auto w-full"
        >
          {/* Main Feed Header / Breadcrumb */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-7 h-7 text-red-600 fill-current" />
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  All subscriptions
                </h1>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {filteredChannels.length} channels • Manage notification preferences & view latest updates
              </p>
            </div>

            {/* Actions Bar: Search, View Switcher, Sort Dropdown */}
            <div className="flex items-center gap-2 flex-wrap">
              {/* Local Feed Search Box */}
              <div
                className={`flex items-center px-3 py-1.5 rounded-full border text-xs ${
                  darkMode ? 'bg-[#1e1e1e] border-[#333333]' : 'bg-white border-gray-300'
                }`}
              >
                <Search className="w-3.5 h-3.5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Filter subscriptions..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="bg-transparent outline-none w-28 sm:w-36 text-xs"
                />
              </div>

              {/* View Mode Switcher */}
              <div
                className={`flex items-center p-1 rounded-full border ${
                  darkMode ? 'bg-[#1e1e1e] border-[#333333]' : 'bg-white border-gray-300'
                }`}
              >
                <button
                  id="view-grid-btn"
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-full transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-red-600 text-white shadow-sm'
                      : darkMode
                      ? 'text-gray-400 hover:text-white'
                      : 'text-gray-600 hover:text-black'
                  }`}
                  title="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  id="view-list-btn"
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-full transition-colors ${
                    viewMode === 'list'
                      ? 'bg-red-600 text-white shadow-sm'
                      : darkMode
                      ? 'text-gray-400 hover:text-white'
                      : 'text-gray-600 hover:text-black'
                  }`}
                  title="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full border text-xs font-semibold ${
                  darkMode ? 'bg-[#1e1e1e] border-[#333333]' : 'bg-white border-gray-300'
                }`}
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                <select
                  id="sort-option-select"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="bg-transparent outline-none cursor-pointer text-xs"
                >
                  <option value="activity" className={darkMode ? 'bg-[#1e1e1e]' : 'bg-white'}>
                    New activity
                  </option>
                  <option value="alphabetical" className={darkMode ? 'bg-[#1e1e1e]' : 'bg-white'}>
                    A - Z
                  </option>
                  <option value="subscribers" className={darkMode ? 'bg-[#1e1e1e]' : 'bg-white'}>
                    Most subscribers
                  </option>
                  <option value="relevance" className={darkMode ? 'bg-[#1e1e1e]' : 'bg-white'}>
                    Most relevant
                  </option>
                </select>
              </div>

              {/* Add Creator / Discover Button */}
              <button
                onClick={() => setShowDiscoverModal(true)}
                className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Manage Subscriptions</span>
              </button>
            </div>
          </div>

          {/* Category Chips Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-6">
            {categoryOptions.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border shrink-0 ${
                    isSelected
                      ? 'bg-red-600 border-red-600 text-white shadow-md'
                      : darkMode
                      ? 'bg-[#222222] border-[#333333] hover:bg-[#2e2e2e] text-gray-200'
                      : 'bg-white border-gray-300 hover:bg-gray-100 text-gray-800'
                  }`}
                >
                  {cat === 'Live Now' && <Radio className="w-3 h-3 inline mr-1 text-red-500 animate-pulse" />}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Subscriptions Content Section */}
          {filteredChannels.length === 0 ? (
            <div
              className={`text-center py-16 px-4 rounded-3xl border my-6 ${
                darkMode ? 'bg-[#181818] border-[#2b2b2b]' : 'bg-white border-gray-200'
              }`}
            >
              <Tv className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold mb-1">No channels found</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto mb-4">
                Try resetting your search filter or discover new creators to populate your feed.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setLocalSearch('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-full text-xs font-bold hover:bg-red-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChannels.map((channel) => (
                <ChannelCard
                  key={channel.id}
                  channel={channel}
                  darkMode={darkMode}
                  onNotificationChange={handleNotificationChange}
                  onToggleSubscribe={handleToggleSubscribe}
                  onVisitChannel={(c) => setVisitingChannel(c)}
                  onPlayVideo={(v, c) => setSelectedVideo({ video: v, channel: c })}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredChannels.map((channel) => (
                <ChannelListItem
                  key={channel.id}
                  channel={channel}
                  darkMode={darkMode}
                  onNotificationChange={handleNotificationChange}
                  onToggleSubscribe={handleToggleSubscribe}
                  onVisitChannel={(c) => setVisitingChannel(c)}
                  onPlayVideo={(v, c) => setSelectedVideo({ video: v, channel: c })}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayerModal
          video={selectedVideo.video}
          channel={selectedVideo.channel}
          darkMode={darkMode}
          onClose={() => setSelectedVideo(null)}
          onToggleSubscribe={handleToggleSubscribe}
        />
      )}

      {/* Channel Detail Page Modal */}
      {visitingChannel && (
        <ChannelDetailModal
          channel={visitingChannel}
          darkMode={darkMode}
          onClose={() => setVisitingChannel(null)}
          onToggleSubscribe={handleToggleSubscribe}
          onPlayVideo={(v, c) => setSelectedVideo({ video: v, channel: c })}
        />
      )}

      {/* Discover / Add Channels Modal */}
      {showDiscoverModal && (
        <DiscoverChannelsModal
          discoverChannels={discoverList}
          darkMode={darkMode}
          onClose={() => setShowDiscoverModal(false)}
          onSubscribe={handleSubscribeFromDiscover}
        />
      )}

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-red-600 text-white px-4 py-3 rounded-xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
