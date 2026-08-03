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

interface ChannelListItemProps {
  channel: Channel;
  darkMode: boolean;
  onNotificationChange: (channelId: string, level: NotificationSetting) => void;
  onToggleSubscribe: (channelId: string) => void;
  onVisitChannel: (channel: Channel) => void;
  onPlayVideo: (video: Video, channel: Channel) => void;
}

export const ChannelListItem: React.FC<ChannelListItemProps> = ({
  channel,
  darkMode,
  onNotificationChange,
  onToggleSubscribe,
  onVisitChannel,
  onPlayVideo
}) => {
  const [showBellDropdown, setShowBellDropdown] = useState(false);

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
      id={`channel-list-item-${channel.id}`}
      className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        darkMode
          ? 'bg-[#181818] border-[#2c2c2c] hover:border-[#3e3e3e] hover:shadow-lg'
          : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
    >
      {/* Left: Avatar & Info */}
      <div className="flex items-start gap-4 flex-1 min-w-0">
        <div className="relative shrink-0 cursor-pointer" onClick={() => onVisitChannel(channel)}>
          <img
            src={channel.avatarUrl}
            alt={channel.name}
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 ${
              channel.isLive ? 'border-red-600 ring-2 ring-red-600/50' : darkMode ? 'border-[#2c2c2c]' : 'border-white shadow'
            }`}
            referrerPolicy="no-referrer"
          />
          {channel.isLive && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md whitespace-nowrap">
              <Radio className="w-2.5 h-2.5 animate-pulse" /> LIVE
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              onClick={() => onVisitChannel(channel)}
              className="font-bold text-base sm:text-lg hover:text-red-500 cursor-pointer truncate transition-colors"
            >
              {channel.name}
            </h3>
            {channel.verified && (
              <CheckCircle2 className="w-4 h-4 text-gray-400 fill-current shrink-0" title="Verified Creator" />
            )}
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                darkMode ? 'bg-[#282828] text-gray-300' : 'bg-gray-100 text-gray-700'
              }`}
            >
              {channel.category}
            </span>
          </div>

          <p className="text-xs text-gray-400 font-mono mt-0.5">
            {channel.handle} • {channel.subscribers} subscribers • {channel.videoCount} videos
          </p>

          <p className="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed">
            {channel.description}
          </p>

          {/* Quick latest video preview badge */}
          {channel.recentVideos.length > 0 && (
            <div
              onClick={() => onPlayVideo(channel.recentVideos[0], channel)}
              className={`inline-flex items-center gap-2 mt-3 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                darkMode ? 'bg-[#222222] hover:bg-[#2b2b2b] text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
              }`}
            >
              <Play className="w-3.5 h-3.5 text-red-500 fill-current shrink-0" />
              <span className="truncate max-w-[280px] sm:max-w-[380px]">
                Latest: {channel.recentVideos[0].title}
              </span>
              <span className="text-[10px] text-gray-400 shrink-0">({channel.recentVideos[0].publishedAt})</span>
            </div>
          )}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
        {/* Subscribe Toggle */}
        <button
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

        {/* Bell dropdown */}
        {channel.isSubscribed && (
          <div className="relative">
            <button
              onClick={() => setShowBellDropdown(!showBellDropdown)}
              className={`p-2 rounded-full transition-colors flex items-center gap-0.5 ${
                darkMode ? 'hover:bg-[#2a2a2a] bg-[#222222]' : 'hover:bg-gray-200 bg-gray-100'
              }`}
            >
              {getBellIcon()}
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </button>

            {showBellDropdown && (
              <div
                className={`absolute right-0 bottom-full md:bottom-auto md:top-full mb-2 md:mt-2 w-48 rounded-xl shadow-2xl border py-1.5 z-30 ${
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

        {/* Visit Channel */}
        <button
          onClick={() => onVisitChannel(channel)}
          className={`p-2 rounded-full transition-colors ${
            darkMode ? 'hover:bg-[#2a2a2a] text-gray-300' : 'hover:bg-gray-100 text-gray-700'
          }`}
          title="Visit Channel"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
