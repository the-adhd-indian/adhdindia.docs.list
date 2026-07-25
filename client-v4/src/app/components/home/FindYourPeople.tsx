const communityLinks = [
  {
    platform: "discord",
    icon: "bxl-discord-alt",
    title: "Discord Community",
    description: "Real-time support, voice chats, shared experiences, and friendly ADHD chaos.",
    href: "https://discord.com/servers/the-adhd-indian-806941792532168735/",
    btnIcon: "bx-headphone",
    btnLabel: "Join Discord",
    color: "#5865F2",
    bg: "#EEF0FF",
    darkBg: "#5865F2/15",
  },
  {
    platform: "instagram",
    icon: "bxl-instagram",
    title: "Instagram",
    description: "Bite-sized ADHD tips, relatable content, and merch that gets your brain.",
    href: "https://www.instagram.com/the.adhd.indian/",
    btnIcon: "bx-camera",
    btnLabel: "Follow Instagram",
    color: "#E1306C",
    bg: "#FFEEF5",
    darkBg: "#E1306C/15",
  },
  {
    platform: "reddit",
    icon: "bxl-reddit",
    title: "Reddit",
    description: "Ask questions, join discussions, share your journey with the ADHD community.",
    href: "https://www.reddit.com/r/adhdindia/",
    btnIcon: "bx-conversation",
    btnLabel: "Visit Subreddit",
    color: "#FF4500",
    bg: "#FFF0EB",
    darkBg: "#FF4500/15",
  },
];

export default function FindYourPeople() {
  return (
    <section className="bg-white dark:bg-[#0d0b1e] py-20 border-b border-[#F0EEFF] dark:border-white/5" id="community-section">
      <div className="container mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#F4F3FF] dark:bg-white/10 shadow-sm text-3xl mb-5 border border-[#E8E6FF] dark:border-white/10">
            🧠
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1E1E3A] dark:text-white mb-3">
            Find Your People
          </h2>
          <p className="text-[#676781] dark:text-gray-400 text-[16px]">
            You&apos;re not alone in this maze
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {communityLinks.map((item) => (
            <div
              key={item.platform}
              className="group relative bg-white dark:bg-white/5 border border-[#E8E6FF] dark:border-white/10 rounded-3xl p-7 flex flex-col gap-5 hover:shadow-xl hover:shadow-[#8370FE]/8 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"
                style={{ background: `radial-gradient(circle at top left, ${item.color}08, transparent 70%)` }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: item.bg, color: item.color }}
              >
                <i className={`bx ${item.icon}`} />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-[17px] font-extrabold text-[#1E1E3A] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#676781] dark:text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Button */}
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13.5px] font-bold border-2 transition-all duration-200 w-fit"
                style={{
                  borderColor: item.color,
                  color: item.color,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = item.color;
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  (e.currentTarget as HTMLElement).style.color = item.color;
                }}
              >
                <i className={`bx ${item.btnIcon} text-base`} />
                {item.btnLabel}
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}