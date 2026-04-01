const communityLinks = [
  {
    platform: "discord",
    icon: "bxl-discord-alt",
    title: "Discord Community",
    description: "Real-time support, voice chats, shared experiences, and friendly ADHD chaos.",
    href: "https://discord.com/servers/the-adhd-indian-806941792532168735/",
    btnIcon: "bx-headphone",
    btnLabel: "Join Discord",
  },
  {
    platform: "instagram",
    icon: "bxl-instagram",
    title: "Instagram",
    description: "Bite-sized ADHD tips, relatable content, and merch that gets your brain.",
    href: "https://www.instagram.com/the.adhd.indian/",
    btnIcon: "bx-camera",
    btnLabel: "Follow Instagram",
  },
  {
    platform: "reddit",
    icon: "bxl-reddit",
    title: "Reddit",
    description: "Ask questions, join discussions, share your journey with the ADHD community.",
    href: "https://www.reddit.com/r/adhdindia/",
    btnIcon: "bx-conversation",
    btnLabel: "Visit Subreddit",
  },
];

export default function FindYourPeople() {
  return (
    <section className="community-section" id="community-section">
      <div className="container">

        {/* Header */}
        <div className="community-header">
          <div className="section-title-wrap">
            <div className="section-icon">🧠</div>
            <h2>Find Your People</h2>
          </div>
          <p className="community-tagline" id="community-tagline">
            You&apos;re not alone in this maze
          </p>
        </div>

        {/* Grid */}
        <div className="community-grid">
          {communityLinks.map((item) => (
            <div
              key={item.platform}
              className="community-card"
              data-platform={item.platform}
            >
              <div className="card-icon">
                <i className={`bx ${item.icon}`}></i>
              </div>
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a
                  href={item.href}
                  className="card-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`bx ${item.btnIcon}`}></i>
                  <span>{item.btnLabel}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}