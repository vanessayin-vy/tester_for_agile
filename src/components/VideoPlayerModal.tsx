import React, { useState } from 'react';
import {
  X,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Bookmark,
  MessageSquare,
  CheckCircle2,
  Send,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2
} from 'lucide-react';
import { Channel, Video } from '../types';

interface VideoPlayerModalProps {
  video: Video;
  channel: Channel;
  darkMode: boolean;
  onClose: () => void;
  onToggleSubscribe: (channelId: string) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video,
  channel,
  darkMode,
  onClose,
  onToggleSubscribe
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likes, setLikes] = useState(12400);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Awesome content as always! Really loved the breakdown.',
    'This explained the core concepts better than any textbook.',
    'Subscribed immediately! Keep up the amazing uploads 🔥'
  ]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([newComment.trim(), ...comments]);
    setNewComment('');
  };

  const handleLike = () => {
    if (hasLiked) {
      setLikes((l) => l - 1);
      setHasLiked(false);
    } else {
      setLikes((l) => l + 1);
      setHasLiked(true);
    }
  };

  return (
    <div
      id="video-player-modal"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
    >
      <div
        className={`w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl my-auto transition-colors border ${
          darkMode ? 'bg-[#0f0f0f] border-[#2c2c2c] text-white' : 'bg-white border-gray-200 text-gray-900'
        }`}
      >
        {/* Header Close Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-[#272727]">
          <span className="text-xs font-semibold text-gray-400">YouTube Player</span>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-full hover:${darkMode ? 'bg-[#272727]' : 'bg-gray-100'}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas / Frame */}
        <div className="relative aspect-video bg-black flex items-center justify-center group overflow-hidden">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          {/* Animated Overlay gradient when playing/paused */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 flex flex-col justify-between p-4 opacity-100 group-hover:opacity-100 transition-opacity">
            <div className="flex justify-between items-start">
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {video.isLive ? 'LIVE' : 'PLAYING'}
              </span>
              <button
                onClick={onClose}
                className="text-white hover:text-red-500 bg-black/50 p-1.5 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Player Controls Bar */}
            <div className="space-y-2">
              {/* Progress Bar */}
              <div className="w-full h-1 bg-white/30 rounded cursor-pointer relative overflow-hidden">
                <div className="h-full bg-red-600 w-2/5" />
              </div>

              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-red-500">
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>

                  <button onClick={() => setIsMuted(!isMuted)} className="hover:text-red-500">
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>

                  <span>{video.isLive ? '02:14:10 / LIVE' : `04:12 / ${video.duration}`}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button onClick={() => alert('Full screen mode toggle')} className="hover:text-red-500">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Info Section */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[40vh] overflow-y-auto">
          <h2 className="text-lg sm:text-xl font-bold leading-tight">{video.title}</h2>

          {/* Channel Card & Video Action Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-gray-200 dark:border-[#272727]">
            <div className="flex items-center gap-3">
              <img
                src={channel.avatarUrl}
                alt={channel.name}
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="flex items-center gap-1 font-bold text-sm">
                  <span>{channel.name}</span>
                  {channel.verified && <CheckCircle2 className="w-3.5 h-3.5 text-gray-400 fill-current" />}
                </div>
                <p className="text-xs text-gray-400">{channel.subscribers} subscribers</p>
              </div>

              <button
                onClick={() => onToggleSubscribe(channel.id)}
                className={`ml-2 px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  channel.isSubscribed
                    ? darkMode
                      ? 'bg-[#272727] text-gray-200 hover:bg-[#383838]'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    : 'bg-red-600 hover:bg-red-700 text-white'
                }`}
              >
                {channel.isSubscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </div>

            {/* Like, Share, Save */}
            <div className="flex items-center gap-2 flex-wrap">
              <div
                className={`flex items-center rounded-full border overflow-hidden text-xs font-semibold ${
                  darkMode ? 'bg-[#222222] border-[#383838]' : 'bg-gray-100 border-gray-300'
                }`}
              >
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                    hasLiked ? 'text-red-500 font-bold' : ''
                  } ${darkMode ? 'hover:bg-[#333333]' : 'hover:bg-gray-200'}`}
                >
                  <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-current' : ''}`} />
                  <span>{likes.toLocaleString()}</span>
                </button>
                <div className="w-[1px] h-4 bg-gray-400 dark:bg-gray-600" />
                <button
                  className={`px-3 py-1.5 ${darkMode ? 'hover:bg-[#333333]' : 'hover:bg-gray-200'}`}
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Video link copied to clipboard!');
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  darkMode ? 'bg-[#222222] border-[#383838] hover:bg-[#333333]' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <button
                onClick={() => alert('Saved to Watch Later playlist')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
                  darkMode ? 'bg-[#222222] border-[#383838] hover:bg-[#333333]' : 'bg-gray-100 border-gray-300 hover:bg-gray-200'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Save</span>
              </button>
            </div>
          </div>

          {/* Video Description */}
          <div
            className={`p-3 rounded-xl text-xs space-y-1 ${
              darkMode ? 'bg-[#222222]' : 'bg-gray-100'
            }`}
          >
            <p className="font-semibold text-gray-400">
              {video.views} • {video.publishedAt}
            </p>
            <p className="leading-relaxed text-gray-300 dark:text-gray-200">
              {video.description || 'Welcome to this official channel upload. Make sure to like and subscribe for more daily tech updates.'}
            </p>
          </div>

          {/* Comments Section */}
          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-sm flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-red-500" />
              <span>{comments.length} Comments</span>
            </h4>

            {/* Add Comment Input */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className={`flex-1 px-3 py-1.5 rounded-xl text-xs outline-none border ${
                  darkMode
                    ? 'bg-[#181818] border-[#383838] focus:border-red-500'
                    : 'bg-white border-gray-300 focus:border-red-500'
                }`}
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700 flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Comments List */}
            <div className="space-y-2">
              {comments.map((c, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl text-xs border ${
                    darkMode ? 'bg-[#181818] border-[#2c2c2c]' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <p className="font-semibold text-red-500 text-[11px]">@viewer_{idx + 1}</p>
                  <p className="mt-0.5 text-gray-300 dark:text-gray-200">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
