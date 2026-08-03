import React, { useState } from 'react';
import {
  CheckCircle2,
  Bell,
  BellOff,
  BellRing,
  ChevronDown,
  Play,
  ExternalLink,
  Radio,
  UserCheck,
  UserPlus
} from 'lucide-react';
import { Channel, NotificationSetting, Video } from '../types';

interface ChannelCardProps {
  channel: Channel;
  darkMode: boolean;
  onNotificationChange: (channelId: string, level: NotificationSetting) => void;
  onToggleSubscribe: (channelId: string) => void;
  onVisitChannel: (channel: Channel) => void;
  onPlayVideo: (video: Video, channel: Channel) => void;
}

export const ChannelCard: React.FC<ChannelCardProps> = ({
  channel,
  darkMode,
  onNotificationChange,
  onToggleSubscribe,
  onVisitChannel,
  onPlayVideo
}) => {
  const [showBellDropdown, setShowBellDropdown] = useState(false);
  const [showVideosDrawer, setShowVideosDrawer] = useState(false);

  const getBellIcon = () => {
    switch (channel.notificationSetting) {
      case 'all':
        return <BellRing className="w-4 h-4 text-red-500 fill-red-500/20" />;
      case 'personalized':
        return <Bell className="w-4 h-4 text-gray-400" />;
      case 'none':
        return <BellOff className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div
      id={`channel-card-${channel.id}`}
      className={`rounded-2xl border p-5 transition-all flex flex-col justify-between group relative ${
        darkMode
          ? 'bg-[#181818] border-[#2c2c2c] hover:border-[#3e3e3e] hover:shadow-xl hover:shadow-black/40'
          : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg'
      }`}
    >
      {/* Top Banner Accent */}
      <div className="relative h-20 -mx-5 -mt-5 mb-4 overflow-hidden rounded-t-2xl bg-gradient-to-r from-red-600/30 to-amber-500/20">
        <img
          src={channel.bannerUrl}
          alt={channel.name}
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {channel.isLive && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
            <Radio className="w-3 h-3 animate-pulse" /> LIVE NOW
          </span>
        )}
      </div>

      {/* Main Channel Info */}
      <div className="flex items-start gap-4 mb-4">
        <div className="relative shrink-0">
          <img
            src={channel.avatarUrl}
            alt={channel.name}
            className={`w-16 h-16 rounded-full object-cover border-2 ${
              channel.isLive ? 'border-red-600 ring-2 ring-red-600/50' : darkMode ? 'border-[#2c2c2c]' : 'border-white shadow'
            }`}
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3
              onClick={() => onVisitChannel(channel)}
              className="font-bold text-base hover:text-red-500 cursor-pointer truncate transition-colors"
            >
              {channel.name}
            </h3>
            {channel.verified && (
              <CheckCircle2 className="w-4 h-4 text-gray-400 fill-current shrink-0" title="Verified Creator" />
            )}
          </div>

          <p className="text-xs text-gray-400 mt-0.5 font-mono truncate">
            {channel.handle} • {channel.subscribers} subscribers
          </p>

          <span
            className={`inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-md ${
              darkMode ? 'bg-[#282828] text-gray-300' : 'bg-gray-100 text-gray-700'
            }`}
          >
            {channel.category}
          </span>
        </div>
      </div>

      {/* Description Snippet */}
      <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
        {channel.description}
      </p>

      {/* Recent Video Preview Pills / Thumbnails */}
      <div className="space-y-2 mb-4 border-t pt-3 border-gray-100 dark:border-[#272727]">
        <div className="flex items-center justify-between text-[11px] font-semibold text-gray-400">
          <span>Recent Uploads</span>
          <button
            onClick={() => setShowVideosDrawer(!showVideosDrawer)}
            className="text-red-500 hover:underline flex items-center gap-0.5"
          >
            {showVideosDrawer ? 'Hide' : 'View all'}
          </button>
        </div>

        {/* Show top video thumbnail */}
        {channel.recentVideos.length > 0 && (
          <div
            onClick={() => onPlayVideo(channel.recentVideos[0], channel)}
            className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all group/vid ${
              darkMode ? 'bg-[#222222] hover:bg-[#2a2a2a]' : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 bg-black">
              <img
                src={channel.recentVideos[0].thumbnailUrl}
                alt={channel.recentVideos[0].title}
                className="w-full h-full object-cover group-hover/vid:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1 rounded">
                {channel.recentVideos[0].duration}
              </span>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover/vid:opacity-100 transition-opacity">
                <Play className="w-5 h-5 text-white fill-current" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium line-clamp-1 group-hover/vid:text-red-500 transition-colors">
                {channel.recentVideos[0].title}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">
                {channel.recentVideos[0].views} • {channel.recentVideos[0].publishedAt}
              </p>
            </div>
          </div>
        )}

        {/* Expanded recent videos list */}
        {showVideosDrawer && channel.recentVideos.slice(1).map((video) => (
          <div
            key={video.id}
            onClick={() => onPlayVideo(video, channel)}
            className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all group/vid ${
              darkMode ? 'bg-[#222222] hover:bg-[#2a2a2a]' : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="relative w-16 h-10 rounded-lg overflow-hidden shrink-0 bg-black">
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover/vid:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1 rounded">
                {video.duration}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium line-clamp-1 group-hover/vid:text-red-500 transition-colors">
                {video.title}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">{video.views}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Actions: Subscribe status & Notification Bell */}
      <div className="flex items-center justify-between gap-2 border-t pt-3 border-gray-100 dark:border-[#272727]">
        {/* Subscribe / Subscribed Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            id={`sub-toggle-btn-${channel.id}`}
            onClick={() => onToggleSubscribe(channel.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
              channel.isSubscribed
                ? darkMode
                  ? 'bg-[#272727] hover:bg-red-600/20 text-gray-200 hover:text-red-400 border border-[#3a3a3a]'
                  : 'bg-gray-100 hover:bg-red-50 text-gray-800 hover:text-red-600 border border-gray-300'
                : 'bg-red-600 hover:bg-red-700 text-white shadow-md'
            }`}
          >
            {channel.isSubscribed ? (
              <>
                <UserCheck className="w-3.5 h-3.5" />
                <span>Subscribed</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Subscribe</span>
              </>
            )}
          </button>

          {/* Notification Bell Dropdown */}
          {channel.isSubscribed && (
            <div className="relative">
              <button
                id={`bell-dropdown-btn-${channel.id}`}
                onClick={() => setShowBellDropdown(!showBellDropdown)}
                className={`p-2 rounded-full transition-colors flex items-center gap-0.5 ${
                  darkMode ? 'hover:bg-[#2a2a2a] bg-[#222222]' : 'hover:bg-gray-200 bg-gray-100'
                }`}
                title="Notification options"
              >
                {getBellIcon()}
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {showBellDropdown && (
                <div
                  className={`absolute left-0 bottom-full mb-2 w-48 rounded-xl shadow-2xl border py-1.5 z-30 ${
                    darkMode ? 'bg-[#212121] border-[#383838] text-white' : 'bg-white border-gray-200 text-gray-900'
                  }`}
                >
                  <button
                    onClick={() => {
                      onNotificationChange(channel.id, 'all');
                      setShowBellDropdown(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs transition-colors ${
                      channel.notificationSetting === 'all' ? 'text-red-500 font-bold' : ''
                    } ${darkMode ? 'hover:bg-[#333333]' : 'hover:bg-gray-100'}`}
                  >
                    <BellRing className="w-4 h-4 text-red-500" />
                    <span>All notifications</span>
                  </button>

                  <button
                    onClick={() => {
                      onNotificationChange(channel.id, 'personalized');
                      setShowBellDropdown(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs transition-colors ${
                      channel.notificationSetting === 'personalized' ? 'text-blue-500 font-bold' : ''
                    } ${darkMode ? 'hover:bg-[#333333]' : 'hover:bg-gray-100'}`}
                  >
                    <Bell className="w-4 h-4" />
                    <span>Personalized</span>
                  </button>

                  <button
                    onClick={() => {
                      onNotificationChange(channel.id, 'none');
                      setShowBellDropdown(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs transition-colors ${
                      channel.notificationSetting === 'none' ? 'text-gray-400 font-bold' : ''
                    } ${darkMode ? 'hover:bg-[#333333]' : 'hover:bg-gray-100'}`}
                  >
                    <BellOff className="w-4 h-4 text-gray-400" />
                    <span>None</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Visit Channel Button */}
        <button
          onClick={() => onVisitChannel(channel)}
          className={`px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1 transition-colors ${
            darkMode ? 'hover:bg-[#2a2a2a] text-gray-300' : 'hover:bg-gray-100 text-gray-700'
          }`}
          title="Visit Channel"
        >
          <span>Channel</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
