export type NotificationSetting = 'all' | 'personalized' | 'none';

export type ViewMode = 'grid' | 'list' | 'compact';

export type SortOption = 'alphabetical' | 'activity' | 'relevance' | 'subscribers';

export type CategoryFilter = 'All' | 'Tech & Coding' | 'Gaming' | 'Science & Edu' | 'Music & Lofi' | 'Food & Cooking' | 'Live Now';

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: string;
  views: string;
  publishedAt: string;
  description?: string;
  likeCount?: string;
  commentCount?: string;
  isLive?: boolean;
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  bannerUrl: string;
  subscribers: string;
  subscriberCountNum: number;
  videoCount: string;
  description: string;
  verified: boolean;
  category: string;
  isLive?: boolean;
  liveTitle?: string;
  liveViewers?: string;
  notificationSetting: NotificationSetting;
  isSubscribed: boolean;
  lastActive: string;
  lastActiveTimestamp: number; // for sorting
  hasUnreadActivity?: boolean;
  recentVideos: Video[];
  featuredVideo?: Video;
  links?: { title: string; url: string }[];
}

export interface NotificationItem {
  id: string;
  channelName: string;
  channelAvatar: string;
  videoTitle: string;
  videoThumbnail: string;
  timeAgo: string;
  read: boolean;
  type: 'upload' | 'live' | 'community';
}
