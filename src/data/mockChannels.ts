import { Channel, NotificationItem } from '../types';

export const INITIAL_CHANNELS: Channel[] = [
  {
    id: 'c1',
    name: 'ELITE TALES',
    handle: '@EliteTales13',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    subscribers: '770 subscribers',
    subscriberCountNum: 770,
    videoCount: '120',
    description: "Welcome to Elite Tales — your source for the most fascinating stories about the world's richest, most powerful, and most influential people. From royal families and hidden luxury lifestyles to untold billionaire secrets, we bring",
    verified: false,
    category: 'Society & Luxury',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '1 hour ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60,
    links: [
      { title: 'Instagram', url: 'https://instagram.com' }
    ],
    recentVideos: [
      {
        id: 'v101',
        title: 'The Secret Lifestyles of the World\'s Top 0.001%',
        thumbnailUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80',
        duration: '14:20',
        views: '45K views',
        publishedAt: '1 hour ago',
        description: "From private island fortresses to underground vaults, here is how the hyper-wealthy live.",
        likeCount: '3.2K',
        commentCount: '410'
      }
    ]
  },
  {
    id: 'c2',
    name: 'Brain Station Advanced',
    handle: '@BrainStationAdvanced',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
    subscribers: '443K subscribers',
    subscriberCountNum: 443000,
    videoCount: '310',
    description: 'Business Enquiry - videos.brainstation@gmail.com Subscribe To Become a Math Genius :)',
    verified: true,
    category: 'Science & Edu',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '3 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 180,
    links: [
      { title: 'Brain Station Math', url: 'https://brainstation.edu' }
    ],
    recentVideos: [
      {
        id: 'v201',
        title: 'How High Schoolers Solve Impossible Math Olympiad Problems',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80',
        duration: '18:45',
        views: '120K views',
        publishedAt: '3 hours ago',
        description: 'Step by step breakdown of advanced geometry and calculus tricks.',
        likeCount: '12K',
        commentCount: '890'
      }
    ]
  },
  {
    id: 'c3',
    name: 'The Inner Circle Trader',
    handle: '@InnerCircleTrader',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
    subscribers: '2.18M subscribers',
    subscriberCountNum: 2180000,
    videoCount: '850',
    description: 'I am the Mentor of your Mentor. I am "The Ghost In The Machine". The Author & Creator of "Smart Money Concepts" and what many erroneously call "Wyckoff Theory". There is absolutely nothing like what you are going to',
    verified: true,
    category: 'Finance & Markets',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '4 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 240,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v301',
        title: 'Smart Money Concepts & Liquidity Pool Execution Masterclass',
        thumbnailUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop&q=80',
        duration: '45:10',
        views: '340K views',
        publishedAt: '4 hours ago',
        description: 'Understanding institutional order flow and precision entry models.',
        likeCount: '35K',
        commentCount: '2.4K'
      }
    ]
  },
  {
    id: 'c4',
    name: 'MrBallen',
    handle: '@MrBallen',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80',
    subscribers: '11.1M subscribers',
    subscriberCountNum: 11100000,
    videoCount: '620',
    description: 'I tell strange, dark & mysterious stories. Listen to MrBallen\'s Podcast on SiriusXM Podcasts Plus, or anywhere you get your podcasts! 👉 https://lnk.to/mrballenSV Follow me on Instagram, Twitter and the rest of social media 👉',
    verified: true,
    category: 'Storytelling & Mystery',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '5 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 300,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v401',
        title: '3 Places You Cannot Go And People Who Went Anyway',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&auto=format&fit=crop&q=80',
        duration: '26:15',
        views: '1.8M views',
        publishedAt: '5 hours ago',
        description: 'Strange stories of forbidden caves and trespassing horror encounters.',
        likeCount: '180K',
        commentCount: '12K'
      }
    ]
  },
  {
    id: 'c5',
    name: 'Ray Amjad',
    handle: '@RayAmjad',
    avatarUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&auto=format&fit=crop&q=80',
    subscribers: '125K subscribers',
    subscriberCountNum: 125000,
    videoCount: '190',
    description: 'Software engineering, tech setups, productivity workflows, and minimalist developer tools.',
    verified: false,
    category: 'Tech & Coding',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: true,
    lastActive: '1 day ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 24,
    recentVideos: [
      {
        id: 'v501',
        title: 'My Ultimate Desk Setup for Coding and Deep Work',
        thumbnailUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80',
        duration: '12:30',
        views: '65K views',
        publishedAt: '1 day ago',
        description: 'Ergonomic chairs, Ultrawide monitors, and productivity hacks.',
        likeCount: '4.8K',
        commentCount: '320'
      }
    ]
  },
  {
    id: 'c6',
    name: 'ゾゾゾ - ZOZOZO',
    handle: '@ZOZOZO',
    avatarUrl: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80',
    subscribers: '980K subscribers',
    subscriberCountNum: 980000,
    videoCount: '140',
    description: 'Japanese horror and urban legend exploration team. Real ghost hunting, haunted location visits, and paranormal investigations.',
    verified: false,
    category: 'Horror & Exploration',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '6 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 360,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v601',
        title: 'Exploring Japan\'s Most Haunted Abandoned Tunnel',
        thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
        duration: '32:10',
        views: '410K views',
        publishedAt: '6 hours ago',
        description: 'Night investigation into real urban folklore in Japan.',
        likeCount: '38K',
        commentCount: '1.9K'
      }
    ]
  },
  {
    id: 'c7',
    name: 'BuzzFeed Unsolved Network',
    handle: '@BuzzFeedUnsolved',
    avatarUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&auto=format&fit=crop&q=80',
    subscribers: '5.4M subscribers',
    subscriberCountNum: 5400000,
    videoCount: '890',
    description: 'True crime, supernatural mysteries, historical conspiracy theories, and ghost hunting hosted by Ryan and Shane.',
    verified: true,
    category: 'True Crime & Mystery',
    isLive: true,
    liveTitle: '🔴 24/7 Supernatural & True Crime Marathon',
    liveViewers: '12,400 watching',
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: 'Live now',
    lastActiveTimestamp: Date.now(),
    recentVideos: [
      {
        id: 'v701',
        title: '24/7 Supernatural & True Crime Marathon',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&auto=format&fit=crop&q=80',
        duration: 'LIVE',
        views: '12K watching',
        publishedAt: 'Started 2 hours ago',
        description: 'Non-stop episodes of BuzzFeed Unsolved Supernatural and True Crime.',
        likeCount: '120K',
        commentCount: '5.4K',
        isLive: true
      }
    ]
  },
  {
    id: 'c8',
    name: 'Nexpo',
    handle: '@Nexpo',
    avatarUrl: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&auto=format&fit=crop&q=80',
    subscribers: '3.2M subscribers',
    subscriberCountNum: 3200000,
    videoCount: '150',
    description: 'Investigating the dark corners of the internet, ARG mysteries, obscure horror media, disturbing websites, and internet rabbit holes.',
    verified: true,
    category: 'Documentary & Web',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: true,
    lastActive: '8 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 480,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v801',
        title: 'Disturbing Things from the Depths of the Internet Vol. 16',
        thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
        duration: '42:15',
        views: '890K views',
        publishedAt: '8 hours ago',
        description: 'Uncovering strange digital ARG games and online mysteries.',
        likeCount: '92K',
        commentCount: '6.1K'
      }
    ]
  },
  {
    id: 'c9',
    name: 'Mr. Nightmare',
    handle: '@MrNightmare',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80',
    subscribers: '6.5M subscribers',
    subscriberCountNum: 6500000,
    videoCount: '340',
    description: 'True horror stories submitted by listeners, animated horror narration, unsettling real life encounters, and night shift scary stories.',
    verified: true,
    category: 'Horror & Narration',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '10 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 600,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v901',
        title: '3 True Creepy Night Shift Horror Stories',
        thumbnailUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80',
        duration: '19:40',
        views: '1.1M views',
        publishedAt: '10 hours ago',
        description: 'Real scary stories sent in by security guards and late night workers.',
        likeCount: '98K',
        commentCount: '4.5K'
      }
    ]
  },
  {
    id: 'c10',
    name: 'Chills',
    handle: '@Chills',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80',
    subscribers: '6.1M subscribers',
    subscriberCountNum: 6100000,
    videoCount: '410',
    description: 'Top 15 scary countdowns, mysterious video footage, unexplainable sightings, and unnerving viral clips narrated with iconic voice.',
    verified: true,
    category: 'Horror & Narration',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: true,
    lastActive: '12 hours ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 720,
    hasUnreadActivity: true,
    recentVideos: [
      {
        id: 'v1001',
        title: 'Top 10 Scary Videos That Will Make You Question Reality',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&auto=format&fit=crop&q=80',
        duration: '15:20',
        views: '750K views',
        publishedAt: '12 hours ago',
        description: 'Unexplained caught on camera countdown.',
        likeCount: '62K',
        commentCount: '3.1K'
      }
    ]
  },
  {
    id: 'c11',
    name: 'Nuke\'s Top 5',
    handle: '@NukesTop5',
    avatarUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    subscribers: '4.1M subscribers',
    subscriberCountNum: 4100000,
    videoCount: '190',
    description: 'Did you see it? Top 5 scary ghost videos and paranormal encounters caught on camera by explorers worldwide.',
    verified: true,
    category: 'Horror & Narration',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '1 day ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 24,
    recentVideos: [
      {
        id: 'v1101',
        title: 'Top 5 Ghost Videos So Scary You Will Need To Turn The Lights On',
        thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
        duration: '22:15',
        views: '1.4M views',
        publishedAt: '1 day ago',
        description: 'Chilling paranormal evidence submitted by viewers.',
        likeCount: '110K',
        commentCount: '7.8K'
      }
    ]
  },
  {
    id: 'c12',
    name: 'Corpse Husband',
    handle: '@CorpseHusband',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&auto=format&fit=crop&q=80',
    subscribers: '7.5M subscribers',
    subscriberCountNum: 7500000,
    videoCount: '80',
    description: 'Deep voice horror story narrations, gaming streams, Among Us highlights, and original dark pop music.',
    verified: true,
    category: 'Horror & Music',
    isLive: false,
    notificationSetting: 'all',
    isSubscribed: true,
    lastActive: '2 days ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 48,
    recentVideos: [
      {
        id: 'v1201',
        title: 'True Scary Stories Told In A Deep Voice',
        thumbnailUrl: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=600&auto=format&fit=crop&q=80',
        duration: '35:12',
        views: '3.1M views',
        publishedAt: '2 days ago',
        description: 'Late night horror story readings.',
        likeCount: '290K',
        commentCount: '18K'
      }
    ]
  }
];

export const DISCOVER_CHANNELS: Channel[] = [
  {
    id: 'dc1',
    name: 'The Primeagen',
    handle: '@ThePrimeagen',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80',
    subscribers: '650K',
    subscriberCountNum: 650000,
    videoCount: '980',
    description: 'Neovim zealot, Rust developer, and Netflix veteran. Live streams coding, tech news reactions, and algorithmic discussions.',
    verified: true,
    category: 'Tech & Coding',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: false,
    lastActive: '1 day ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 24,
    recentVideos: [
      {
        id: 'vd1',
        title: 'Why I Am Moving Away From TypeScript to Rust',
        thumbnailUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80',
        duration: '16:20',
        views: '380K views',
        publishedAt: '1 day ago'
      }
    ]
  },
  {
    id: 'dc2',
    name: 'Joshua Weissman',
    handle: '@JoshuaWeissman',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80',
    subscribers: '8.5M',
    subscriberCountNum: 8500000,
    videoCount: '490',
    description: 'Entertaining food videos, fermentations, sourdough, making fast food better at home, and culinary masterclasses.',
    verified: true,
    category: 'Food & Cooking',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: false,
    lastActive: '2 days ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 48,
    recentVideos: [
      {
        id: 'vd2',
        title: 'But Cheaper: Ultimate Homemade Smash Burgers',
        thumbnailUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
        duration: '14:35',
        views: '1.2M views',
        publishedAt: '2 days ago'
      }
    ]
  },
  {
    id: 'dc3',
    name: 'Colors Studio',
    handle: '@COLORSxSTUDIOS',
    avatarUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
    subscribers: '7.2M',
    subscriberCountNum: 7200000,
    videoCount: '1.8K',
    description: 'A unique aesthetic music platform showcasing exceptional talent from around the globe.',
    verified: true,
    category: 'Music & Lofi',
    isLive: false,
    notificationSetting: 'personalized',
    isSubscribed: false,
    lastActive: '3 days ago',
    lastActiveTimestamp: Date.now() - 1000 * 60 * 60 * 72,
    recentVideos: [
      {
        id: 'vd3',
        title: 'A COLORS SHOW - Live Acoustic Performance',
        thumbnailUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
        duration: '4:12',
        views: '540K views',
        publishedAt: '3 days ago'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    channelName: 'Fireship',
    channelAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    videoTitle: 'React 19 in 100 Seconds (And What You Need to Know)',
    videoThumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=80',
    timeAgo: '2 hours ago',
    read: false,
    type: 'upload'
  },
  {
    id: 'n2',
    channelName: 'Lofi Girl',
    channelAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    videoTitle: '🔴 lofi hip hop radio 📚 - beats to relax/study to is LIVE',
    videoThumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    timeAgo: 'Started 3 hours ago',
    read: false,
    type: 'live'
  },
  {
    id: 'n3',
    channelName: 'Gamer Nexus',
    channelAvatar: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=150&auto=format&fit=crop&q=80',
    videoTitle: 'RTX 5090 Thermal Benchmarks & Power Draw Leak',
    videoThumbnail: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&auto=format&fit=crop&q=80',
    timeAgo: '12 hours ago',
    read: true,
    type: 'upload'
  },
  {
    id: 'n4',
    channelName: 'Veritasium',
    channelAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    videoTitle: 'The Bizarre Physics of Quantum Entanglement',
    videoThumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
    timeAgo: '1 day ago',
    read: true,
    type: 'upload'
  }
];
