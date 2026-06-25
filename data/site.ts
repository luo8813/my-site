export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface SiteData {
  name: string;
  nameEn: string;
  tagline: string;
  bio: string;
  location: string;
  hobbies: string[];
  skills: string[];
  socials: SocialLink[];
}

export const siteData: SiteData = {
  name: "罗浙鑫",
  nameEn: "Zhexin Luo",
  tagline: "创意 · 探索 · 表达",
  bio: "生于 2007，热爱运动与创作。用镜头记录世界，用代码构建想法，用脚步探索未知。",
  location: "中国",
  hobbies: [
    "🏀 篮球",
    "🏓 乒乓球",
    "🏸 羽毛球",
    "🏐 排球",
    "🎬 电影",
    "🎵 音乐",
    "🧗 户外探险",
    "🎨 媒体创作",
  ],
  skills: ["运动达人", "影视创作", "户外探索", "设计思维"],
  socials: [
    { label: "Bilibili", url: "#", icon: "bilibili" },
    { label: "小红书", url: "#", icon: "xiaohongshu" },
    { label: "微博", url: "#", icon: "weibo" },
    { label: "抖音", url: "#", icon: "tiktok" },
  ],
};
