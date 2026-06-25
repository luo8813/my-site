import { siteData } from "../../data/site";

/* ── Simple SVG icon map ── */
const socialIcons: Record<string, string> = {
  bilibili: "B",
  xiaohongshu: "X",
  weibo: "W",
  tiktok: "T",
};

/* ── SocialIcon component ── */
function SocialIcon({ icon, label }: { icon: string; label: string }) {
  const letter = socialIcons[icon] || icon.charAt(0).toUpperCase();
  return (
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 text-sm font-semibold tracking-wide text-white/60 group-hover:bg-accent-soft/20 group-hover:text-accent-soft transition-colors">
      {letter}
    </span>
  );
}

/* ── Bento card wrapper ── */
function BentoCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`glass-card p-6 sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

/* ── Main page ── */
export default function Home() {
  const { name, nameEn, tagline, bio, location, hobbies, skills, socials } =
    siteData;

  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* ── Gradient orbs ── */}
      <div className="gradient-orb w-[500px] h-[500px] bg-[#6c6cf0]/20 top-[-150px] left-[-100px]" />
      <div className="gradient-orb w-[400px] h-[400px] bg-[#f06c9b]/15 bottom-[-100px] right-[-80px]" />
      <div className="gradient-orb w-[300px] h-[300px] bg-[#5ce1e6]/10 top-[40%] right-[10%]" />

      {/* ── Content container ── */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 py-12 sm:py-20 sm:px-8">

        {/* ── Grid layout ── */}
        <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 sm:gap-5">

          {/* ── Column 1: Hero ── */}
          <div className="sm:col-span-4 flex flex-col justify-center">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[1.05] text-white">
              {name}
              <span className="block text-2xl sm:text-3xl md:text-4xl font-light text-text-secondary mt-2 sm:mt-3">
                {nameEn}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-accent-soft/80 font-medium mt-4 sm:mt-6 tracking-wide">
              {tagline}
            </p>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mt-3 sm:mt-4 max-w-lg">
              {bio}
            </p>
            <p className="text-xs text-text-secondary/60 mt-3">
              📍 {location}
            </p>
          </div>

          {/* ── Column 2: Avatar / initials placeholder ── */}
          <div className="sm:col-span-2 flex items-center justify-center sm:justify-end">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full glass-card flex items-center justify-center text-4xl sm:text-5xl font-bold text-white/80">
              {name.charAt(0)}
            </div>
          </div>

          {/* ── Bento Row 1: Skills + About ── */}
          <div className="sm:col-span-3">
            <BentoCard className="h-full">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/70 mb-4">
                ⚡ 特长
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3.5 py-1.5 text-sm rounded-full bg-white/5 border border-white/8 text-text-primary/90 font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </BentoCard>
          </div>

          <div className="sm:col-span-3">
            <BentoCard className="h-full">
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/70 mb-4">
                🎯 标签
              </h2>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-sm rounded-full bg-accent-soft/10 border border-accent-soft/20 text-accent-soft/90 font-medium">
                  2007后
                </span>
                <span className="px-3 py-1 text-sm rounded-full bg-accent-warm/10 border border-accent-warm/20 text-accent-warm/90 font-medium">
                  双子座
                </span>
                <span className="px-3 py-1 text-sm rounded-full bg-accent-teal/10 border border-accent-teal/20 text-accent-teal/90 font-medium">
                  创意者
                </span>
                <span className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/8 text-text-primary/90 font-medium">
                  运动家
                </span>
              </div>
            </BentoCard>
          </div>

          {/* ── Bento Row 2: Hobbies full width ── */}
          <div className="sm:col-span-6">
            <BentoCard>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/70 mb-4">
                🎮 爱好
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {hobbies.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-text-primary/85"
                  >
                    <span className="text-base">{h}</span>
                  </div>
                ))}
              </div>
            </BentoCard>
          </div>

          {/* ── Bento Row 3: Socials ── */}
          <div className="sm:col-span-6">
            <BentoCard>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/70 mb-4">
                🔗 关注我
              </h2>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.07] hover:border-white/15 transition-all text-sm text-text-primary/80 hover:text-white"
                  >
                    <SocialIcon icon={s.icon} label={s.label} />
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </BentoCard>
          </div>

          {/* ── Footer ── */}
          <div className="sm:col-span-6 mt-2 text-center">
            <p className="text-xs text-text-secondary/40 tracking-wide">
              © {new Date().getFullYear()} {name} · 用 ❤️ 创造
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}
