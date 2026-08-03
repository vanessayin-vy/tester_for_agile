import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  BellRing,
  UserCheck,
  UserPlus,
  Play,
  Share2,
  ExternalLink,
  Flame
} from 'lucide-react';
import { Channel, Video } from '../types';

interface ChannelDetailModalProps {
  channel: Channel;
  darkMode: boolean;
  onClose: () => void;
  onToggleSubscribe: (channelId: string) => void;
  onPlayVideo: (video: Video, channel: Channel) => void;
}

export const ChannelDetailModal: React.FC<ChannelDetailModalProps> = ({
  channel,
  darkMode,
  onClose,
  onToggleSubscribe,
  onPlayVideo
}) => {
  const [activeTab, setActiveTab] = useState<'videos' | 'shorts' | 'about'>('videos');

  return (
    <div
      id="channel-detail-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
    >
      <div
        className={`w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl my-auto transition-colors border max-h-[90vh] flex flex-col ${
          darkMode ? 'bg-[#0f0f0f] border-[#2c2c2c] text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Banner Header */}
        <div className="relative h-32 sm:h-44 w-full bg-gradient-to-r from-red-600 to-indigo-600 shrink-0">
          <img
            src={channel.bannerUrl}
            alt={channel.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Creator Info Section */}
        <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-[#272727] shrink-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={channel.avatarUrl}
                alt={channel.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-4 ring-red-600/30"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold">{channel.name}</h1>
                  {channel.verified && <CheckCircle2 className="w-5 h-5 text-gray-400 fill-current" />}
                </div>

                <p className="text-xs text-gray-400 font-mono mt-0.5">
                  {channel.handle} • {channel.subscribers} subscribers • {channel.videoCount} videos
                </p>

                <p className="text-xs text-gray-400 mt-1 max-w-lg line-clamp-1">
                  {channel.description}
                </p>
              </div>
            </div>

            {/* Subscribe & Action buttons */}
            <div className="flex items-center gap-2 self-stretch sm:self-center">
              <button
                onClick={() => onToggleSubscribe(channel.id)}
                className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  channel.isSubscribed
                    ? darkMode
                      ? 'bg-[#272727] text-gray-200 hover:bg-[#383838] border border-[#383838]'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200 border border-gray-300'
                    : 'bg-red-600 hover:bg-red-700 text-white shadow-lg'
                }`}
              >
                {channel.isSubscribed ? <UserCheck className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{channel.isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Channel link copied!');
                }}
                className={`p-2.5 rounded-full border transition-colors ${
                  darkMode ? 'bg-[#222222] border-[#383838] hover:bg-[#333333]' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                }`}
                title="Share Channel"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-6 mt-6 border-b border-gray-200 dark:border-[#272727] text-xs font-semibold">
            {(['videos', 'shorts', 'about'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2.5 capitalize transition-colors relative ${
                  activeTab === tab
                    ? 'text-red-500 font-bold border-b-2 border-red-500'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {activeTab === 'videos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {channel.recentVideos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => onPlayVideo(video, channel)}
                  className={`rounded-xl border overflow-hidden cursor-pointer transition-all group ${
                    darkMode
                      ? 'bg-[#181818] border-[#2a2a2a] hover:border-red-500/50'
                      : 'bg-gray-50 border-gray-200 hover:border-red-500/50'
                  }`}
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {video.duration}
                    </span>
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play className="w-8 h-8 text-white fill-current" />
                    </div>
                  </div>

                  <div className="p-3 space-y-1">
                    <p className="font-semibold text-xs line-clamp-2 group-hover:text-red-500 transition-colors">
                      {video.title}
                    </p>
                    <p className="text-[10px] text-gray-400">
                      {video.views} • {video.publishedAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'shorts' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-[9/16] rounded-xl bg-gradient-to-b from-indigo-900 to-black relative overflow-hidden group cursor-pointer"
                  onClick={() => alert(`Short #${i} playing!`)}
                >
                  <img
                    src={`https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80`}
                    alt="Short"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent p-3 flex flex-col justify-end">
                    <span className="text-white text-xs font-bold line-clamp-2">Quick Tech Hack #{i}</span>
                    <span className="text-[10px] text-gray-300 mt-1">1.2M views</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-bold text-sm mb-1">Description</h4>
                <p className="text-gray-300 leading-relaxed">{channel.description}</p>
              </div>

              <div className="border-t pt-3 border-gray-200 dark:border-[#272727]">
                <h4 className="font-bold text-sm mb-2">Channel Stats</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#181818] border-[#2c2c2c]' : 'bg-gray-100 border-gray-200'}`}>
                    <p className="text-gray-400">Total Subscribers</p>
                    <p className="text-sm font-bold mt-1">{channel.subscribers}</p>
                  </div>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#181818] border-[#2c2c2c]' : 'bg-gray-100 border-gray-200'}`}>
                    <p className="text-gray-400">Total Videos</p>
                    <p className="text-sm font-bold mt-1">{channel.videoCount}</p>
                  </div>
                  <div className={`p-3 rounded-xl border ${darkMode ? 'bg-[#181818] border-[#2c2c2c]' : 'bg-gray-100 border-gray-200'}`}>
                    <p className="text-gray-400">Primary Niche</p>
                    <p className="text-sm font-bold mt-1">{channel.category}</p>
                  </div>
                </div>
              </div>

              {channel.links && channel.links.length > 0 && (
                <div className="border-t pt-3 border-gray-200 dark:border-[#272727]">
                  <h4 className="font-bold text-sm mb-2">Links</h4>
                  <div className="flex items-center gap-2 flex-wrap">
                    {channel.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-blue-500 hover:underline text-xs bg-blue-500/10 px-3 py-1 rounded-full"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{link.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
