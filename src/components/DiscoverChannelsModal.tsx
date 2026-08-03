import React from 'react';
import { X, CheckCircle2, UserPlus, Sparkles } from 'lucide-react';
import { Channel } from '../types';

interface DiscoverChannelsModalProps {
  discoverChannels: Channel[];
  darkMode: boolean;
  onClose: () => void;
  onSubscribe: (channel: Channel) => void;
}

export const DiscoverChannelsModal: React.FC<DiscoverChannelsModalProps> = ({
  discoverChannels,
  darkMode,
  onClose,
  onSubscribe
}) => {
  return (
    <div
      id="discover-channels-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div
        className={`w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl my-auto transition-colors border ${
          darkMode ? 'bg-[#0f0f0f] border-[#2c2c2c] text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-[#272727]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-500" />
            <h2 className="font-bold text-base sm:text-lg">Discover New Creators</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-full hover:${darkMode ? 'bg-[#272727]' : 'bg-gray-100'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <p className="text-xs text-gray-400">
            Recommended channels based on your watch preferences and subscription history.
          </p>

          <div className="space-y-3">
            {discoverChannels.map((channel) => (
              <div
                key={channel.id}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  darkMode ? 'bg-[#181818] border-[#2a2a2a]' : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 pr-3">
                  <img
                    src={channel.avatarUrl}
                    alt={channel.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <h4 className="font-bold text-sm truncate">{channel.name}</h4>
                      {channel.verified && <CheckCircle2 className="w-3.5 h-3.5 text-gray-400 fill-current" />}
                    </div>
                    <p className="text-xs text-gray-400 font-mono">
                      {channel.handle} • {channel.subscribers}
                    </p>
                    <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{channel.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => onSubscribe(channel)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 shadow-md"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Subscribe</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
