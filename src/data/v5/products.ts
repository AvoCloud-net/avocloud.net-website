/* v5 product pages · copy taken from the live site's own pages (baxi, entree, edugrade) and data files; FAQs for Baxi and Entree are new and derived only from that copy. */
export type Sec = Record<string, any>;
export const PRODUCTS: Record<string, any> = {
 "baxi": {
  "lang": "en",
  "name": "Baxi",
  "shape": "swirl",
  "color": "#6a70d0",
  "chips": [
   "Discord",
   "Moderation",
   "Security"
  ],
  "links": [
   [
    "Invite Baxi ↗",
    "/baxi/invite/"
   ],
   [
    "Dashboard ↗",
    "https://baxi.avocloud.net/"
   ],
   [
    "Discord ↗",
    "/discord/"
   ]
  ],
  "desc": "A modern, privacy-focused Discord moderation bot with an AI chat filter, a global spammer database and a web dashboard.",
  "facts": [
   [
    "Platform",
    "Discord"
   ],
   [
    "Modules",
    "34"
   ],
   [
    "Price",
    "Free"
   ]
  ],
  "nav": [
   [
    "Overview",
    "s-intro"
   ],
   [
    "Modules",
    "s-grid"
   ],
   [
    "Compare",
    "s-compare"
   ],
   [
    "Privacy",
    "s-privacy"
   ],
   [
    "Get started",
    "s-start"
   ]
  ],
  "sections": [
   {
    "t": "intro",
    "id": "s-intro",
    "h": "Hi, meet Baxi.",
    "p": [
     "Baxi is a modern, privacy-focused Discord bot designed to make server management safer, smarter, and easier. It combines powerful moderation tools, an AI-powered chat filter, cross-server global chat, and much more, all configurable through an easy-to-use web dashboard.",
     "Baxi is developed and operated by Avocloud.net, a software company in Wels, Austria. We build privacy-friendly tools for Discord communities and run the bot on our own infrastructure."
    ],
    "cards": [
     [
      "Privacy by design",
      "Baxi stores only what your server actually needs, nothing more. Every feature is opt-in, and no personal data or messages are retained beyond what is strictly required to operate the feature you enabled."
     ],
     [
      "Run by us",
      "Baxi is hosted and maintained by Avocloud.net. Updates, fixes and support come from one team, and you configure everything in the dashboard."
     ]
    ]
   },
   {
    "t": "chapter",
    "id": "s-chapter",
    "steps": [
     [
      "Local chat filter: word lists, toxicity model, phishing links",
      ""
     ],
     [
      "Network-wide trust scoring and a shared spammer database",
      ""
     ],
     [
      "Cases & appeals, tickets, leveling, honeypot and more",
      ""
     ],
     [
      "Everything configured in the web dashboard",
      ""
     ]
    ]
   },
   {
    "t": "grid",
    "id": "s-grid",
    "h": "34 modules. All free.",
    "p": "Search what Baxi can do. Nothing is locked behind a paywall.",
    "items": [
     [
      "Moderation",
      "Ban, kick, unban, mute, warn and bulk-delete via slash commands, with temporary durations that Baxi lifts automatically. Every action is a numbered case with exactly one DM to the user (reason, duration, case number and an <strong>Appeal</strong> button). The warn system auto-escalates at configurable thresholds: mute → kick → ban. <code>/case</code> shows a member's full history, <code>/note</code> keeps private staff notes."
     ],
     [
      "Appeals",
      "Users appeal a case from the DM button or the web page, for their own cases only, once per case and within 14 days. Appeals land in a review queue for your team. Cases and notes are kept one year, closed review items 30 days."
     ],
     [
      "Chat Filter",
      "Local, multi-stage filtering with no external API: SafeText lexicons that see through obfuscated spellings and l33t speak (German and English), a local toxicity model that only runs when needed, and real-time phishing URL detection against an updated blocklist. A three-step sensitivity slider decides how strict it is; borderline messages go to the review queue instead of being deleted. Each layer can be toggled per server."
     ],
     [
      "Language Gate",
      "Keeps a server or single channels to German and/or English. Detection is local and cautious: short texts, slang, dialect and mixed-language chat are left alone, only clearly foreign messages are removed, with a short notice that disappears after 10 seconds. No warning, no case, no DM. Staff, free channels and bots are exempt."
     ],
     [
      "Anti-Spam",
      "Detects message floods, duplicate messages and mention spam in real time. Automatically warns or mutes the offending user based on configurable thresholds. Channel and role whitelists keep mod channels exempt."
     ],
     [
      "Global Chat",
      "Cross-server chatroom that relays messages between all participating Baxi servers as embeds with sender info. Supports images, GIFs and reply threading across servers. Always filtered by Chat Filter and Anti-Spam — flagged users are blocked network-wide."
     ],
     [
      "Honeypot",
      "A trap channel for spam bots. Whoever writes there is removed through the normal case flow (case number, one DM, audit-log reason) and the message is deleted. Action is ban, kick or 24 h mute; a ban also deletes the member's recent messages in all channels. Staff and bots are ignored. Setup can create the channel for you."
     ],
     [
      "Ticket System",
      "Members open support tickets via a configurable button panel with multiple ticket types. Staff can claim tickets and close them with a confirmation step — Baxi generates a transcript and sends it to the user automatically. The panel reposts itself if deleted."
     ],
     [
      "Custom Commands",
      "Create server-specific triggers that auto-reply with text or rich embeds. Supports variables like <code>{user}</code>, <code>{server}</code> and <code>{membercount}</code> for dynamic responses. Configured entirely via the dashboard — no prefix required."
     ],
     [
      "Welcomer",
      "Sends customizable welcome and farewell embeds when members join or leave, with template variables (<code>{user}</code>, <code>{server}</code>, <code>{membercount}</code>). Optionally renders a banner image with the member's avatar and member count on a custom background. Separate channels and colors for welcome and leave."
     ],
     [
      "Web Dashboard",
      "Configure every Baxi feature through a Discord OAuth2-protected web interface at <a href=\"https://baxi.avocloud.net/\" rel=\"noreferrer\" class=\"accent-link\">baxi.avocloud.net</a>. All settings are managed in one place — no slash commands or config files needed. Changes apply instantly."
     ],
     [
      "Auto-Roles",
      "Automatically assigns configured roles to every new member on join. Set up once in the dashboard — Baxi handles it silently from there."
     ],
     [
      "Staff Roles",
      "One shared staff-roles setting used by tickets and suggestions. The notification channel doubles as the staff channel for open items."
     ],
     [
      "Livestream Tracker",
      "Tracks Twitch, YouTube and TikTok and posts rich embeds when a streamer goes live, with title, game, viewer count and thumbnail. Automatically renames the Discord channel to show 🔴/⚫ status. Optional role ping per streamer. YouTube needs no API key."
     ],
     [
      "YouTube Video Alerts",
      "Polls YouTube RSS feeds every 10 minutes and posts an embed with title, thumbnail and link when a tracked channel uploads a new video. No API key required. Supports an optional role ping per channel."
     ],
     [
      "Live Stats Channels",
      "Voice channels that show live server statistics — members, humans, bots, channels, roles. Updated every 10 minutes, and only when a value actually changes, to respect Discord rate limits. Custom name templates per stat."
     ],
     [
      "Temp Voice",
      "Joining a designated trigger channel instantly creates a private temporary voice channel for that user. The channel is automatically deleted when the last member leaves. Channel name template and category are configurable."
     ],
     [
      "Prism — Trust Scoring",
      "Tracks moderation events network-wide across all Baxi servers and assigns every user a trust score (0–100) based on severity and frequency of violations. Scores decay over time with good behavior and recover automatically — with velocity penalties for burst violations. Users below a critical threshold are auto-flagged across all participating servers and unflagged once they recover."
     ],
     [
      "Global User Flagging",
      "Shared database of flagged users across all Baxi servers. Use <strong>/scan_users</strong> to check your server for known bad actors before issues arise. Manual admin flags override automatic Prism scoring."
     ],
     [
      "Reaction &amp; Button Roles",
      "Configurable role panels where members self-assign roles by clicking buttons. Each panel supports custom title, colors and per-button emoji/label, with a <code>max_roles</code> limit for mutual exclusion groups. Persistent across bot restarts."
     ],
     [
      "Auto-Slowmode",
      "Monitors message frequency in channels and automatically enables slowmode when a threshold is exceeded. Removes it again after a configurable duration. Threshold, interval and slowmode delay are all adjustable per server."
     ],
     [
      "Verification",
      "Button-based verification panel that grants a configured role on click. Three modes: instant, CAPTCHA (5-character alphanumeric modal) or custom server password. The panel reposts itself automatically if deleted."
     ],
     [
      "Minigames",
      "Three built-in community games: a <strong>Counting Game</strong> (configurable no-double-count and reactions, high score per server), a <strong>Flag Quiz</strong> with hints and points, and <strong>One Word Story</strong>. Each runs in its own configurable channel and can be enabled independently."
     ],
     [
      "Suggestions",
      "Members submit ideas in a designated channel; Baxi reformats them as embeds with upvote/downvote buttons and auto-creates a discussion thread. Staff can accept, decline or comment via modal — decisions are recorded on the embed with reviewer name and timestamp."
     ],
     [
      "Poll System",
      "Create polls with up to 10 answer options via <code>/poll</code>, with optional image and duration. Members vote via buttons with live counts, and staff get an overview of running polls via <code>/pollstatus</code>."
     ],
     [
      "Giveaway",
      "Start a giveaway in any text channel via <code>/giveaway</code>. Members enter by clicking a button — the live participant count updates on the button in real time. When the duration expires, winners are drawn randomly, announced via embed, and notified by DM. Supports custom winner messages, configurable winner count (1–20), and an optional image attachment."
     ],
     [
      "Leveling System",
      "Members earn XP from chatting (once per 60 seconds, only for messages that passed anti-spam and the chat filter) and from time in voice channels (5 XP per full minute, not deafened, with another human present, not in the AFK channel). One level is derived from both. Level-up announcements in the same channel, a dedicated channel or off, plus role rewards at milestones. <code>/rank</code> shows a rank card, <code>/leaderboard</code> the top members."
     ],
     [
      "Pulse, Insights &amp; Wrapped",
      "<code>/pulse</code> shows when and how your community is active, the best time to post, personal streaks and rank, plus a weekly recap post. <code>/insights</code> adds server statistics including voice time. <strong>Wrapped</strong> is a yearly personal summary card."
     ],
     [
      "Community Extras",
      "<strong>Starboard</strong> with weekly throwbacks, a <strong>Quote Book</strong> (<code>/quote</code>), <strong>Time Capsule</strong> messages delivered later (<code>/capsule</code>), <strong>Birthdays</strong> (<code>/birthday</code>) and optional <strong>invite tracking</strong> (<code>/invites</code>, off by default)."
     ],
     [
      "Sticky Messages",
      "Pins a message to the bottom of a channel by re-posting it whenever newer messages push it up. A 4-second debounce prevents excessive re-posting during active conversations. Per-channel configuration via the dashboard."
     ],
     [
      "Auto-Release",
      "Automatically publishes every message sent in a Discord announcement (news) channel, pushing it to all following servers without any manual action. Optionally ignores bot messages and reacts with a check mark on each published post. Per-channel configuration via the dashboard."
     ],
     [
      "Music Player",
      "Play music in voice channels via <code>/music play</code> — YouTube, SoundCloud or live radio (Hitradio Ö3, KroneHit, FM4 or any custom whitelisted stream URL). Full queue, skip, pause, volume and per-server source whitelist. Max song duration and queue length are configurable from the dashboard."
     ],
     [
      "Embed Art",
      "Embeds with a title or fields get a small animated, transparent dither graphic as thumbnail in the avocloud brand style. The shape follows the command (shield for bans, bars for stats, spiral for help); red embeds show a “!”, green ones a check mark. Can be switched off per server under General."
     ],
     [
      "DiscordGate",
      "Link Minecraft accounts to Discord. Verified members get auto-roles, in-game perks and an optional join announcement in your server. Members run <code>/link</code> to start the flow — configure roles and announcement channel from the dashboard."
     ]
    ],
    "search": true
   },
   {
    "t": "compare",
    "id": "s-compare",
    "h": "Why Baxi?",
    "p": "Baxi is fully free, with no features locked behind a paywall. Here is how it stacks up against popular alternatives. Based on publicly available information, which may change over time.",
    "rows": [
     {
      "feature": "Moderation (warn / kick / ban / timeout)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PARTIAL",
        "tip": "Basic commands free; full auto-mod plugin is premium"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "AI Chat Filter",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Anti-Spam",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Auto-Slowmode",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Button / Reaction Roles",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "PARTIAL",
        "tip": "3 messages free, unlimited with premium"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Verification System",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "PARTIAL"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Ticket System",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Welcome Messages",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PARTIAL",
        "tip": "Basic text free; custom images/embeds premium"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Auto-Roles",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "FREE"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Custom Commands",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PARTIAL",
        "tip": "Basic free; advanced automations premium"
       },
       "carl": {
        "status": "PARTIAL",
        "tip": "Tagscript free; advanced features limited"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Temp Voice Channels",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Live Tracking (Twitch, YouTube, TikTok)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "PARTIAL",
        "tip": "Twitch: 5 channels free; no TikTok"
       },
       "dyno": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "YouTube notifications available; Twitch/TikTok limited"
       }
      }
     },
     {
      "feature": "YouTube Video Alerts",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "YouTube upload notifications available; limited channels"
       }
      }
     },
     {
      "feature": "Network-wide Safety (Prism + Flagging)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Minigames",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "Some fun commands, no structured minigames"
       }
      }
     },
     {
      "feature": "Suggestion System",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "PARTIAL"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Poll System (2–10 answers, image upload, auto-close)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PARTIAL",
        "tip": "Basic yes/no polls free; no image upload, no duration/auto-close"
       },
       "carl": {
        "status": "PARTIAL",
        "tip": "Reaction-based polls free; no image upload, no duration/auto-close"
       },
       "dyno": {
        "status": "PARTIAL",
        "tip": "Basic multiple-choice polls free; no image upload, no auto-close"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "Basic polls available; no image upload, no duration/auto-close"
       }
      }
     },
     {
      "feature": "Giveaway",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Premium only"
       },
       "carl": {
        "status": "FREE"
       },
       "dyno": {
        "status": "FREE"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "Basic giveaway available; limited features"
       }
      }
     },
     {
      "feature": "Sticky Messages",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Leveling System",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PARTIAL",
        "tip": "Basic XP free; role rewards and custom messages premium"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "FREE"
       }
      }
     },
     {
      "feature": "Auto-Release (auto-publish news channels)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "FREE",
        "tip": "Autopublish available for news channels"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Music Player (YouTube, SoundCloud, Radio)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "PREMIUM",
        "tip": "Music plugin requires premium"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "PARTIAL",
        "tip": "Limited music features"
       }
      }
     },
     {
      "feature": "DiscordGate (Minecraft account linking)",
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "NONE"
       },
       "dyno": {
        "status": "NONE"
       },
       "probot": {
        "status": "NONE"
       }
      }
     },
     {
      "feature": "Fully Free",
      "bold": true,
      "values": {
       "baxi": {
        "status": "FREE"
       },
       "mee6": {
        "status": "NONE"
       },
       "carl": {
        "status": "PARTIAL"
       },
       "dyno": {
        "status": "PARTIAL"
       },
       "probot": {
        "status": "PARTIAL"
       }
      }
     }
    ],
    "bots": [
     [
      "baxi",
      "Baxi"
     ],
     [
      "mee6",
      "MEE6"
     ],
     [
      "carl",
      "Carl-bot"
     ],
     [
      "dyno",
      "Dyno"
     ],
     [
      "probot",
      "ProBot"
     ]
    ]
   },
   {
    "t": "replaces",
    "id": "s-replaces",
    "h": "Baxi can replace",
    "items": [
     [
      "MEE6 Premium",
      "Button Roles, Custom Commands, Auto-Mod. All free in Baxi."
     ],
     [
      "Verification bots",
      "Button, CAPTCHA, and password verification built right in."
     ],
     [
      "Temp voice bots",
      "Automatic user-created voice channels without a dedicated bot."
     ],
     [
      "Multi-bot setups",
      "Replace MEE6 + Dyno + a role bot. Baxi covers it all in one."
     ]
    ]
   },
   {
    "t": "privacy2",
    "id": "s-privacy",
    "h": "Your data, your control.",
    "p": "Baxi follows a strict minimal data collection principle. Every feature is opt-in, and when you enable one, only the data that feature actually requires is stored. Nothing is collected in the background. If you disable a feature, its data is no longer used.",
    "a": [
     "Stored (only if the feature is enabled)",
     [
      "Chat filter logs, only for removed messages",
      "Server configuration, your dashboard settings",
      "Global chat images, for cross-server delivery"
     ]
    ],
    "b": [
     "Never stored",
     [
      "Regular messages or chat history",
      "Personal data or user profiles",
      "Tracking or analytics data",
      "Private information of any kind"
     ]
    ]
   },
   {
    "t": "steps",
    "id": "s-start",
    "h": "Installation & setup",
    "p": "Official hosted bot. Get started in seconds. No setup required.",
    "items": [
     [
      "Invite the bot",
      "Add Baxi to your Discord server with one click."
     ],
     [
      "Open the dashboard",
      "Sign in with Discord and pick your server."
     ],
     [
      "Switch on what you need",
      "Every module is opt-in. Configure it in the dashboard, no commands to learn."
     ]
    ]
   },
   {
    "t": "faq",
    "id": "s-faq",
    "h": "Questions and answers.",
    "items": [
     [
      "Does Baxi cost anything?",
      "No. Baxi is fully free, and no features are locked behind a paywall."
     ],
     [
      "How do I add Baxi to my server?",
      "Invite Baxi with the invite link, then open the dashboard, sign in with Discord and pick your server. No setup required."
     ],
     [
      "What data does Baxi store?",
      "Only what a feature needs, and only if you enabled it: chat filter logs for removed messages, your server configuration, and global chat images for cross-server delivery. Regular messages, personal data and tracking data are never stored."
     ],
     [
      "Do I have to host anything myself?",
      "No. Baxi is hosted and maintained by Avocloud.net on our own infrastructure. Updates, fixes and support come from one team."
     ],
     [
      "What is Prism?",
      "Prism tracks moderation events network-wide across all Baxi servers and gives every user a trust score from 0 to 100, based on how severe and how frequent violations are. Scores decay over time with good behavior and recover automatically."
     ],
     [
      "Can Baxi replace my other bots?",
      "Often, yes. Baxi covers button roles, custom commands, auto-mod, verification, temporary voice channels and more in one bot, so you can drop MEE6 Premium features, a separate verification bot or a temp voice bot."
     ],
     [
      "Where do I get help?",
      "Join our Discord for support and updates, or email support@avocloud.net."
     ]
    ]
   },
   {
    "t": "cta",
    "id": "s-cta",
    "h": "Need help with Baxi?",
    "p": "Join the Discord for support and updates, or write to us.",
    "buttons": [
     [
      "Discord ↗",
      "/discord/"
     ],
     [
      "support@avocloud.net",
      "mailto:support@avocloud.net"
     ]
    ]
   }
  ]
 },
 "entree": {
  "lang": "en",
  "name": "Entree",
  "logo": "/assets/images/entree/entree-wordmark-on-dark-transparent.svg",
  "shape": "dots",
  "color": "#4aa3b8",
  "chips": [
   "Events",
   "Ticketing",
   "QR check-in"
  ],
  "links": [
   [
    "Contact us",
    "/mail/"
   ],
   [
    "See it live ↗",
    "https://helenenbuehne.at"
   ]
  ],
  "desc": "Sell tickets online and at the door, scan QR codes at entry, and manage everything from a single dashboard.",
  "facts": [
   [
    "Platform",
    "Web, no app"
   ],
   [
    "Roles",
    "Admin · Box office · Door"
   ],
   [
    "Status",
    "In production"
   ]
  ],
  "nav": [
   [
    "Overview",
    "s-intro"
   ],
   [
    "Features",
    "s-grid"
   ],
   [
    "How it works",
    "s-steps"
   ],
   [
    "Roles",
    "s-roles"
   ],
   [
    "Get started",
    "s-cta"
   ]
  ],
  "sections": [
   {
    "t": "intro",
    "id": "s-intro",
    "h": "Everything you need to run event ticketing.",
    "p": [
     "Entree is a complete web-based ticketing system for events of any size. Guests buy tickets through a clean online shop, receive a PDF with a unique QR code, and get scanned in at the door, with no app required on either side.",
     "Administrators get a live dashboard showing real-time ticket sales, revenue estimates, and event statistics. Box office staff can sell tickets on-site. Door staff use any smartphone to scan and validate QR codes instantly."
    ],
    "cards": [
     [
      "Active in production",
      "Entree powers the ticketing for Helenenbühne Sattledt, a parish theater group in Sattledt, Austria. Every season, ticket sales and door scanning run entirely through Entree."
     ],
     [
      "Run by us",
      "Entree is developed, hosted and maintained by Avocloud.net. Get in touch if you want to run your event on it."
     ]
    ]
   },
   {
    "t": "chapter",
    "id": "s-chapter",
    "steps": [
     [
      "Online ticket shop, no customer account needed",
      ""
     ],
     [
      "PDF ticket with a unique QR code, sent by email",
      ""
     ],
     [
      "Door check-in with any smartphone",
      ""
     ],
     [
      "Live dashboard for sales, revenue and remaining tickets",
      ""
     ]
    ]
   },
   {
    "t": "grid",
    "id": "s-grid",
    "h": "What Entree does for you.",
    "items": [
     [
      "Online ticket shop",
      "Guests visit your event page, pick their tickets, and pay, all in a browser. No account required. Works on desktop and mobile."
     ],
     [
      "QR code check-in",
      "Scan tickets at the door using any smartphone. Instant validation: valid, already used, or unknown."
     ],
     [
      "Flexible payment",
      "Accept card payments via Stripe online, or handle cash sales at the box office, both managed in one system."
     ],
     [
      "Automatic PDF tickets",
      "After purchase, guests receive a PDF ticket with a unique QR code by email, automatically. Downloadable any time."
     ],
     [
      "Admin dashboard",
      "Live overview of sold and remaining tickets, revenue, and event stats. Manage dates, upload images, and configure your event in one place."
     ],
     [
      "German & English",
      "Full interface available in German and English, for your guests and your team."
     ]
    ]
   },
   {
    "t": "steps",
    "id": "s-steps",
    "h": "From setup to sold-out.",
    "items": [
     [
      "Create your event",
      "Set up your event in the admin panel: add dates, ticket prices, and event details."
     ],
     [
      "Share the shop link",
      "Point your guests to the ticket shop URL. They pick their tickets, fill in their info, and pay."
     ],
     [
      "Guests get their ticket",
      "A PDF ticket with a unique QR code lands in their inbox automatically right after purchase."
     ],
     [
      "Scan at the door",
      "Door staff open the handheld interface on any phone and scan QR codes. Valid or invalid, instant answer."
     ]
    ]
   },
   {
    "t": "roles",
    "id": "s-roles",
    "h": "The right access for everyone.",
    "items": [
     [
      "Admin",
      "Full access",
      "Manages the entire system: events, dates, ticket settings, revenue stats, and user access. Has access to all sections."
     ],
     [
      "Ticketflow",
      "Box office",
      "For box office staff. Sells tickets on-site for cash or card. No access to admin settings or statistics."
     ],
     [
      "Handheld",
      "Door scanner",
      "Mobile-optimized view for door staff. Scan QR codes and see immediate feedback: valid, already used, or not found. No other access."
     ]
    ]
   },
   {
    "t": "quote",
    "id": "s-quote",
    "q": "Entree handles our entire ticket workflow every season, from online sales to door scanning. It just works.",
    "by": "Helenenbühne Sattledt · Parish theater group · Sattledt, Austria",
    "link": [
     "helenenbuehne.at ↗",
     "https://helenenbuehne.at"
    ]
   },
   {
    "t": "faq",
    "id": "s-faq",
    "h": "Questions and answers.",
    "items": [
     [
      "Do guests need an account to buy tickets?",
      "No. Guests pick their tickets and pay in the browser, without creating an account."
     ],
     [
      "Does anyone need to install an app?",
      "No. Entree runs in the browser. Door staff scan QR codes with any smartphone."
     ],
     [
      "How do guests receive their tickets?",
      "Right after purchase a PDF ticket with a unique QR code is sent by email automatically. It can be downloaded again at any time."
     ],
     [
      "What happens when a ticket is scanned?",
      "The door staff get an instant answer: valid, already used, or unknown."
     ],
     [
      "Can we sell tickets at the box office?",
      "Yes. Box office staff use the Ticketflow role to sell tickets on-site for cash or card, without access to admin settings or statistics."
     ],
     [
      "How do guests pay online?",
      "Card payments online run through Stripe. Cash and card sales at the box office are managed in the same system."
     ],
     [
      "Is Entree available in German?",
      "Yes. The full interface is available in German and English, for your guests and your team."
     ],
     [
      "How do we get started?",
      "Tell us about your event. We set up Entree for it and run it for you. Entree is hosted and maintained by Avocloud.net."
     ]
    ]
   },
   {
    "t": "cta",
    "id": "s-cta",
    "h": "Ready to run your event?",
    "p": "Tell us about your event and we will set up Entree for it. Questions are welcome too.",
    "buttons": [
     [
      "Contact us",
      "/mail/"
     ]
    ]
   }
  ]
 },
 "edugrade": {
  "lang": "de",
  "name": "EduGrade",
  "shape": "wave",
  "color": "#5f9b78",
  "chips": [
   "Bildung",
   "Verschlüsselt",
   "DSGVO"
  ],
  "links": [
   [
    "Schullizenz anfragen",
    "mailto:support@avocloud.net?subject=EduGrade%20Schullizenz"
   ],
   [
    "EduGrade öffnen ↗",
    "https://edugrade.at"
   ]
  ],
  "desc": "Die Notenverwaltung für Lehrkräfte und Schulen: Klassen, Noten und Anwesenheit im Browser, AES-256-GCM-verschlüsselt.",
  "facts": [
   [
    "Plattform",
    "Web, jedes Gerät"
   ],
   [
    "Verschlüsselung",
    "AES-256-GCM"
   ],
   [
    "Datenschutz",
    "DSGVO-konform"
   ]
  ],
  "nav": [
   [
    "Überblick",
    "s-intro"
   ],
   [
    "Alltag",
    "s-chapter"
   ],
   [
    "Ablauf",
    "s-steps"
   ],
   [
    "Datenschutz",
    "s-privacy"
   ],
   [
    "FAQ",
    "s-faq"
   ]
  ],
  "sections": [
   {
    "t": "intro",
    "id": "s-intro",
    "h": "Weniger Verwaltung. Mehr Zeit für Unterricht.",
    "p": [
     "Notenlisten in Excel, Fehlzeiten im Kalender, Durchschnitte mit dem Taschenrechner. EduGrade ersetzt das durch ein Werkzeug, das für den Schulalltag gebaut ist."
    ],
    "cards": []
   },
   {
    "t": "audience",
    "id": "s-aud",
    "h": "Wer sind Sie?",
    "who": [
     {
      "id": "lehrkraft",
      "tab": "Lehrkraft",
      "h": "Weniger Rechnen, mehr Unterrichten.",
      "p": [
       [
        "Noten in Sekunden",
        "Note, Kategorie und Gewichtung eintragen. Durchschnitt, Endnote und Trend stehen sofort da."
       ],
       [
        "Fehlzeiten im Griff",
        "Anwesenheit und Verspätungen erfassen. EduGrade warnt, wenn die Mindestpräsenz unterschritten wird."
       ],
       [
        "Schüler informieren sich selbst",
        "Link, QR-Code und persönlicher PIN verteilen. Rückfragen zur Note erübrigen sich."
       ],
       [
        "Gespräche vorbereiten",
        "PDF-Bericht pro Schüler oder Klasse, oder direkt drucken."
       ]
      ]
     },
     {
      "id": "schulleitung",
      "tab": "Schulleitung",
      "h": "Eine Lösung, die niemanden aufhält.",
      "p": [
       [
        "Keine Einführung nötig",
        "EduGrade läuft im Browser. Es gibt nichts zu installieren und nichts auszurollen, und ein Tutorial begleitet den ersten Login."
       ],
       [
        "Für die ganze Schule",
        "Neben persönlichen Accounts gibt es Organisations-Accounts für Schulen und Bildungseinrichtungen."
       ],
       [
        "Ein Ansprechpartner",
        "Schullizenz direkt bei uns, ohne Ticket-System und ohne Zwischenhändler."
       ],
       [
        "Aus Österreich",
        "Entwickelt und betrieben von Avocloud.net in Österreich. Keine Werbung."
       ]
      ]
     },
     {
      "id": "it",
      "tab": "IT & Datenschutz",
      "h": "Wenig, was Sie betreuen müssen.",
      "p": [
       [
        "Kein Server an der Schule",
        "Keine Installation, keine Wartung, keine Updates, die Sie einspielen müssen."
       ],
       [
        "Verschlüsselt, Zero-Knowledge",
        "Alle Daten sind mit AES-256-GCM verschlüsselt. Auch wir können sie nicht lesen."
       ],
       [
        "Kontrollierte Freigabe",
        "Der Schüler-Zugang ist zeitbegrenzt und läuft über persönliche, sechsstellige PINs."
       ],
       [
        "Daten gehören Ihnen",
        "Backup als .edugrade-Datei, Berichte als PDF. Fragen zur Auftragsverarbeitung beantworten wir direkt."
       ]
      ]
     }
    ]
   },
   {
    "t": "chapter",
    "id": "s-chapter",
    "steps": [
     [
      "Die Klassenliste steht in Minuten.",
      "Klassen anlegen, Schüler einzeln eintragen oder als CSV-Liste importieren. Schuljahre laufen parallel, und Fächer haben je Schuljahr eigene Regeln, auch für die Anwesenheit."
     ],
     [
      "Eintragen. Der Durchschnitt rechnet sich selbst.",
      "Noten mit Kategorien, Gewichtung und Plus/Minus erfassen. Pro Schüler sehen Sie Durchschnitt, Endnote, Trend, den Vergleich zum Klassenschnitt und den Notenverlauf über das Schuljahr, getrennt nach Semestern."
     ],
     [
      "Fehlzeiten erfassen, Grenzen im Blick behalten.",
      "Anwesenheit, Verspätungen und Abwesenheiten schnell festhalten. Unterschreitet jemand die Mindestpräsenz des Fachs, warnt EduGrade automatisch."
     ],
     [
      "Noten teilen, ohne Daten aus der Hand zu geben.",
      "Für die Klasse entsteht ein zeitbegrenzter Zugangslink mit QR-Code. Jeder Schüler meldet sich mit einem persönlichen, sechsstelligen PIN an. Die PINs werden nur im Moment der Erstellung angezeigt."
     ]
    ]
   },
   {
    "t": "steps",
    "id": "s-steps",
    "h": "Von der Einrichtung bis zum Zeugnis.",
    "p": "Keine Schulung nötig, keine IT beteiligt. Öffnen und loslegen.",
    "items": [
     [
      "Einmal einrichten",
      "Account anlegen, Schultyp und Standardfächer wählen, Klasse und Schüler importieren. Beim ersten Login führt ein Tutorial durch die wichtigsten Schritte."
     ],
     [
      "Im Unterricht eintragen",
      "Note oder Fehlzeit in wenigen Klicks erfassen, am Rechner oder am Tablet. Es gibt nichts zu installieren und nichts zu synchronisieren."
     ],
     [
      "Schüler einsehen lassen",
      "Zugangslink, QR-Code und persönliche PINs erzeugen und verteilen. Schüler sehen ihre Noten selbst, ohne Rückfragen an Sie."
     ],
     [
      "Zum Elterngespräch und Zeugnis",
      "PDF-Bericht pro Schüler oder für die ganze Klasse exportieren, oder direkt drucken."
     ]
    ]
   },
   {
    "t": "flow",
    "id": "s-privacy",
    "h": "Noten sind sensible Daten. Wir behandeln sie so.",
    "p": "Datenschutz ist bei EduGrade keine Zusatzfunktion, sondern die Grundlage: Was Sie eintragen, können nur Sie lesen.",
    "nodes": [
     [
      "Ihr Gerät",
      "Hier liegen Passwort und Recovery-Key. Ohne beide bleiben Ihre Noten unlesbar.",
      "AES-256-GCM"
     ],
     [
      "Unser Server",
      "Speichert nur Verschlüsseltes. Wir haben keinen Schlüssel und können nichts einsehen.",
      "Zero-Knowledge"
     ],
     [
      "Schüler",
      "Sehen nur, was Sie freigeben, und nur mit ihrem persönlichen, zeitbegrenzten Zugang.",
      "Link + PIN"
     ]
    ],
    "note": "Der Recovery-Key ist die einzige Notlösung. Das ist die Kehrseite echter Verschlüsselung, und wir sagen es von Anfang an: Wer Passwort und Key verliert, verliert auch die Daten. Bewahren Sie den Key sicher auf, zum Beispiel ausgedruckt im Schulsafe.",
    "badges": [
     "AES-256-GCM",
     "Zero-Knowledge",
     "DSGVO",
     "Aus Österreich",
     "Keine Werbung"
    ]
   },
   {
    "t": "faq",
    "id": "s-faq",
    "h": "Fragen aus dem Lehrerzimmer und der Schulleitung.",
    "items": [
     [
      "Muss unsere Schule etwas installieren oder einrichten?",
      "Nein. EduGrade läuft im Browser, auf Schulrechnern ebenso wie auf privaten Geräten. Es gibt keine Installation, keinen Server an der Schule und keinen Wartungsaufwand für Ihre IT."
     ],
     [
      "Wer kann die Noten lesen?",
      "Nur die Lehrkraft, der die Daten gehören. Alle Daten sind mit AES-256-GCM verschlüsselt, nach dem Zero-Knowledge-Prinzip: Auch wir können sie nicht einsehen. Schüler sehen nur das, was Sie über Link und PIN freigeben."
     ],
     [
      "Was passiert, wenn ich mein Passwort vergesse?",
      "Bei der Registrierung erhalten Sie einen Recovery-Key. Er ist die einzige Möglichkeit, den Zugang wiederherzustellen. Das ist der Preis echter Verschlüsselung: Ohne Passwort und ohne Recovery-Key können auch wir die Daten nicht entschlüsseln. Bewahren Sie den Key deshalb sicher auf, zum Beispiel ausgedruckt im Schulsafe."
     ],
     [
      "Wie sehen Schüler ihre Noten?",
      "Sie erzeugen für die Klasse einen zeitbegrenzten Zugangslink samt QR-Code. Jeder Schüler meldet sich mit einem persönlichen, sechsstelligen PIN an. Die PINs werden nur einmal angezeigt, danach lassen sie sich nicht mehr einsehen. Der Zugang kann jederzeit neu erzeugt werden."
     ],
     [
      "Können wir unsere Daten mitnehmen?",
      "Ja. Sie können Ihre Daten als Backup-Datei (.edugrade) sichern und Berichte als PDF exportieren."
     ],
     [
      "Gibt es Accounts für die ganze Schule?",
      "Ja. Neben persönlichen Lehrer-Accounts gibt es Organisations-Accounts für Schulen und Bildungseinrichtungen. Wie das bei Ihnen aussehen kann, klären wir im Gespräch."
     ],
     [
      "Was kostet EduGrade?",
      "EduGrade wird als Lizenz an Schulen und Bildungseinrichtungen vergeben. Schreiben Sie uns für ein Angebot oder einen Testzugang."
     ],
     [
      "Wir haben Fragen zu Datenschutz und Auftragsverarbeitung.",
      "Schreiben Sie uns an <a href=\"mailto:support@avocloud.net\">support@avocloud.net</a>. EduGrade wird von Avocloud.net in Österreich entwickelt und betrieben, und wir beantworten Fragen Ihrer Datenschutzbeauftragten direkt."
     ]
    ]
   },
   {
    "t": "cta",
    "id": "s-cta",
    "h": "Bereit für weniger Papierkram?",
    "p": "EduGrade wird als Lizenz an Schulen und Bildungseinrichtungen vergeben. Schreiben Sie uns für ein Angebot oder einen Testzugang, wir antworten direkt.",
    "buttons": [
     [
      "Schullizenz anfragen",
      "mailto:support@avocloud.net?subject=EduGrade%20Schullizenz"
     ],
     [
      "EduGrade öffnen ↗",
      "https://edugrade.at"
     ]
    ]
   }
  ]
 }
};
export const PRODUCT_UI: Record<string, Record<string,string>> = {"en": {"back": "All products", "more": "More from us", "contact": "Contact", "imprint": "Imprint", "search": "Search modules", "none": "No module matches.", "all": "All", "only": "Free in Baxi only", "tab": "Home", "facts": "Facts"}, "de": {"back": "Alle Produkte", "more": "Mehr von uns", "contact": "Kontakt", "imprint": "Impressum", "search": "Module suchen", "none": "Kein Treffer.", "all": "Alle", "only": "Nur bei uns kostenlos", "tab": "Start", "facts": "Fakten"}};
export const OTHER_PRODUCTS: Record<string, string[]> = {"baxi": ["Baxi", "#6a70d0", "A verified Discord bot with an intelligent chat filter, a global spammer database, and a web dashboard.", "/baxi/"], "entree": ["Entree", "#4aa3b8", "Event ticketing with a built-in shop, payment, automatic email delivery and QR code check-in.", "/entree/"], "edugrade": ["EduGrade", "#5f9b78", "Notenverwaltung für Lehrkräfte: Klassen, Noten und Anwesenheit, verschlüsselt.", "/edugrade/"], "craftattack": ["Craft Attack", "#c0654a", "Our community Minecraft server. Calm survival with Java and Bedrock crossplay.", "/craftattack/"], "discordgate": ["DiscordGate", "#8068b8", "A Minecraft plugin that requires Discord account linking before players can join.", "https://modrinth.com/plugin/discordgate"], "avolink": ["AvoLink", "#b89a4a", "A link shortener and Linktree alternative.", "https://avolink.net"]};
