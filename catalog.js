const abilities = [
  {
    "group": "Conversation",
    "name": "/google",
    "kind": "Command",
    "description": "Search Google for a query",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/urban",
    "kind": "Command",
    "description": "Look up a term on Urban Dictionary with multiple definitions",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/ping",
    "kind": "Command",
    "description": "Replies with \"Pong!\"",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/avatar",
    "kind": "Command",
    "description": "Get the avatar of a user.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "name": "/server-info",
    "kind": "Command",
    "description": "Displays information about the server.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/help",
    "kind": "Command",
    "description": "Provides a list of available commands and their descriptions.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/translate",
    "kind": "Command",
    "description": "Translate text using Reverso",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "Translate (Reverso)",
    "kind": "Message menu",
    "description": "Right-click a message to translate it with Reverso.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "/miri-understanding",
    "kind": "Command",
    "description": "Toggle Miri's visible message-understanding layer for this server.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "name": "/autonomy",
    "kind": "Command",
    "description": "Miri's autonomy ceiling for a channel (off/quiet/auto/lively), or show the learned policy.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Memory & identity",
    "url": "stats.html",
    "name": "/emotion",
    "kind": "Command",
    "description": "Private views of Miri's simulated emotional state",
    "access": "Creator",
    "subcommands": [
      "status",
      "history",
      "causes",
      "needs",
      "conflicts",
      "baseline",
      "reflection",
      "development",
      "dashboard"
    ]
  },
  {
    "group": "Memory & identity",
    "name": "/self",
    "kind": "Command",
    "description": "Private creator controls for Miri",
    "access": "Creator",
    "subcommands": [
      "status",
      "inspect",
      "diagnose",
      "architecture",
      "changes",
      "proposals",
      "approve",
      "submit",
      "evaluate",
      "reject",
      "defer",
      "pause",
      "resume"
    ]
  },
  {
    "group": "Games & stories",
    "name": "/ocmodify",
    "kind": "Command",
    "description": "Modify OC counts for Royals or High Class",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "url": "customization.html",
    "name": "/set-channels",
    "kind": "Command",
    "description": "Set a server channel for a specific purpose.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "url": "customization.html",
    "name": "/set-greetings",
    "kind": "Command",
    "description": "Configure welcome and goodbye messages for your server.",
    "access": "Staff",
    "subcommands": [
      "welcome",
      "goodbye",
      "view"
    ]
  },
  {
    "group": "Server tools",
    "url": "customization.html",
    "name": "/set-roles",
    "kind": "Command",
    "description": "Set a server role for a specific purpose.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "url": "customization.html",
    "name": "/set-ticket-category",
    "kind": "Command",
    "description": "Sets the ticket category for the server.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Planning",
    "name": "/meeting",
    "kind": "Command",
    "description": "Create a meeting embed for the staff channel.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Planning",
    "name": "/editmeeting",
    "kind": "Command",
    "description": "Edit an existing meeting",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Planning",
    "name": "/cancelmeeting",
    "kind": "Command",
    "description": "Cancel an existing meeting",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Planning",
    "name": "/listmeetings",
    "kind": "Command",
    "description": "Shows all upcoming meetings",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/auto-purge",
    "kind": "Command",
    "description": "Set up automatic message deletion for a channel (messages older than 7 days)",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/afk",
    "kind": "Command",
    "description": "Set or remove your AFK status.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Planning",
    "name": "/create-event",
    "kind": "Command",
    "description": "Create a roleplay event",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "url": "games.html?play=quests",
    "name": "/balance",
    "kind": "Command",
    "description": "Check balance",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/balance-clear",
    "kind": "Command",
    "description": "Clear a user's balance or everyone's",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/buy-ticket",
    "kind": "Command",
    "description": "Buy a lottery ticket",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/give",
    "kind": "Command",
    "description": "Give currency to a user (Admin only)",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/giveaway",
    "kind": "Command",
    "description": "Start a giveaway",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/leaderboard",
    "kind": "Command",
    "description": "Views the richest members in the server.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/lotterypool",
    "kind": "Command",
    "description": "View the current lottery pool",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "name": "/poker-table",
    "kind": "Command",
    "description": "Start a poker table",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "url": "games.html?play=quests",
    "name": "/quests",
    "kind": "Command",
    "description": "Open your quest board and claim completed quest rewards.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "url": "games.html?play=slots",
    "name": "/slots",
    "kind": "Command",
    "description": "Spin the slot machine!",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/winners",
    "kind": "Command",
    "description": "Automatically gives the top 5 richest members the weekly reward role, and resets balances bi-weekly.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/remove",
    "kind": "Command",
    "description": "Remove currency from a user (Admin only)",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/daily",
    "kind": "Command",
    "description": "Claim your daily reward! (24h cooldown)",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "url": "games.html?play=quests",
    "name": "/convert",
    "kind": "Command",
    "description": "Convert between primary and secondary currency.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "name": "/lottery",
    "kind": "Command",
    "description": "Start a lottery from the pool",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "url": "games.html?play=blackjack",
    "name": "/blackjack",
    "kind": "Command",
    "description": "Play blackjack.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "url": "games.html?play=poker",
    "name": "/poker",
    "kind": "Command",
    "description": "Play Poker vs Dealer",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "name": "/bonk",
    "kind": "Command",
    "description": "bonk a member!",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "name": "/roll",
    "kind": "Command",
    "description": "roll a dice",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "name": "/sandwich",
    "kind": "Command",
    "description": "Make me a sandwich!",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Games & stories",
    "name": "/music",
    "kind": "Command",
    "description": "Give someone temporary music access",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Economy",
    "url": "settings.html",
    "name": "/premium",
    "kind": "Command",
    "description": "Get a link to manage server premium state from the dashboard.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "name": "/embed-make",
    "kind": "Command",
    "description": "Make an embed message",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Creator",
    "url": "creator.html",
    "name": "/leave-guild",
    "kind": "Command",
    "description": "Force Miri to leave a guild by ID (creator only).",
    "access": "Creator",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/ticket",
    "kind": "Command",
    "description": "Open the ticket menu",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Server tools",
    "name": "/knowledge",
    "kind": "Command",
    "description": "View or add operational knowledge entries for this server.",
    "access": "Discord",
    "subcommands": [
      "add",
      "list",
      "view"
    ]
  },
  {
    "group": "Moderation",
    "name": "/purge",
    "kind": "Command",
    "description": "Delete multiple messages at once.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/modpanel",
    "kind": "Command",
    "description": "Open a moderation panel for a user.",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/modlog",
    "kind": "Command",
    "description": "Show moderation actions for a user",
    "access": "Staff",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/verify",
    "kind": "Command",
    "description": "Verify a member or show verification instructions.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Conversation",
    "name": "/miri-impressions",
    "kind": "Command",
    "description": "View Miri impressions on users she has interacted with.",
    "access": "Discord",
    "subcommands": []
  },
  {
    "group": "Moderation",
    "name": "/whitelist",
    "kind": "Command",
    "description": "Manage whitelists for Miri (channels or users).",
    "access": "Staff",
    "subcommands": [
      "channel",
      "user"
    ]
  },
  {
    "group": "Moderation",
    "name": "/blacklist",
    "kind": "Command",
    "description": "Manage this server's threat/blacklist entries.",
    "access": "Staff",
    "subcommands": [
      "add",
      "remove",
      "list"
    ]
  },
  {
    "group": "Server tools",
    "name": "send message",
    "kind": "Ask Miri",
    "description": "Post an announcement in a server channel.",
    "access": "Staff"
  },
  {
    "group": "Conversation",
    "name": "dm user",
    "kind": "Ask Miri",
    "description": "Ask Miri to send you a private message.",
    "access": "Discord"
  },
  {
    "group": "Conversation",
    "name": "react",
    "kind": "Ask Miri",
    "description": "Ask for an emoji reaction to a message.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "pin message",
    "kind": "Ask Miri",
    "description": "Pin a message in the current channel.",
    "access": "Staff"
  },
  {
    "group": "Memory & identity",
    "name": "save memory",
    "kind": "Ask Miri",
    "description": "Ask me to remember a preference, event or project.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "search memory",
    "kind": "Ask Miri",
    "description": "Look up something you’ve asked me to remember.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "get self history",
    "kind": "Ask Miri",
    "description": "Ask about changes to my self-model.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "forget memory",
    "kind": "Ask Miri",
    "description": "Ask me to forget a saved detail.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "set directive",
    "kind": "Ask Miri",
    "description": "Set a lasting preference such as your time zone or whether to ping you.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "list open threads",
    "kind": "Ask Miri",
    "description": "Review unfinished conversations.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "close thread",
    "kind": "Ask Miri",
    "description": "Mark a conversation topic as resolved.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "summarise channel",
    "kind": "Ask Miri",
    "description": "Catch up on recent messages in a channel.",
    "access": "Discord"
  },
  {
    "group": "Creator",
    "name": "get recent logs",
    "kind": "Ask Miri",
    "description": "Review recent errors and warnings.",
    "access": "Creator"
  },
  {
    "group": "Planning",
    "name": "list confirmations",
    "kind": "Ask Miri",
    "description": "Check actions waiting for approval.",
    "access": "Creator"
  },
  {
    "group": "Planning",
    "name": "withdraw confirmation",
    "kind": "Ask Miri",
    "description": "Withdraw a pending request.",
    "access": "Discord"
  },
  {
    "group": "Creator",
    "name": "explain unanswered",
    "kind": "Ask Miri",
    "description": "Check why a message went unanswered.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "run diagnostics",
    "kind": "Ask Miri",
    "description": "Check the health of Miri’s systems.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "what changed",
    "kind": "Ask Miri",
    "description": "Review recent changes.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "list repo",
    "kind": "Ask Miri",
    "description": "Browse project files.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "read repo file",
    "kind": "Ask Miri",
    "description": "Read a project file.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "recent commits",
    "kind": "Ask Miri",
    "description": "Review recent commits.",
    "access": "Creator"
  },
  {
    "group": "Server tools",
    "name": "set autonomy",
    "kind": "Ask Miri",
    "description": "Adjust how often I join a channel conversation.",
    "access": "Staff"
  },
  {
    "group": "Planning",
    "url": "reminders.html",
    "name": "list reminders",
    "kind": "Ask Miri",
    "description": "See your next ten pending reminders.",
    "access": "Discord"
  },
  {
    "group": "Planning",
    "name": "schedule check",
    "kind": "Ask Miri",
    "description": "Schedule a one-time follow-up check.",
    "access": "Discord"
  },
  {
    "group": "Planning",
    "url": "reminders.html",
    "name": "schedule reminder",
    "kind": "Ask Miri",
    "description": "Schedule a Discord DM for yourself.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "get member",
    "kind": "Ask Miri",
    "description": "Look up a server member.",
    "access": "Discord"
  },
  {
    "group": "Memory & identity",
    "name": "get user context",
    "kind": "Ask Miri",
    "description": "Review available context about a member.",
    "access": "Staff"
  },
  {
    "group": "Server tools",
    "name": "list channels",
    "kind": "Ask Miri",
    "description": "Find channels in this server.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "get channel info",
    "kind": "Ask Miri",
    "description": "Look up a channel.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "get rules",
    "kind": "Ask Miri",
    "description": "Find your server’s rules.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "list roles",
    "kind": "Ask Miri",
    "description": "See available server roles.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "get server info",
    "kind": "Ask Miri",
    "description": "Look up server details.",
    "access": "Discord"
  },
  {
    "group": "Server tools",
    "name": "ping role",
    "kind": "Ask Miri",
    "description": "Mention a role with a message.",
    "access": "Staff"
  },
  {
    "group": "Moderation",
    "name": "suggest moderation action",
    "kind": "Ask Miri",
    "description": "Submit an action for moderator approval.",
    "access": "Staff"
  },
  {
    "group": "Planning",
    "name": "run plan",
    "kind": "Ask Miri",
    "description": "Organise several actions into a plan with confirmations.",
    "access": "Staff"
  },
  {
    "group": "Economy",
    "url": "games.html?play=quests",
    "name": "get balance",
    "kind": "Ask Miri",
    "description": "Check your server balance.",
    "access": "Discord"
  },
  {
    "group": "Economy",
    "name": "give currency",
    "kind": "Ask Miri",
    "description": "Adjust a member’s virtual balance.",
    "access": "Staff"
  },
  {
    "group": "Games & stories",
    "name": "roll dice",
    "kind": "Ask Miri",
    "description": "Roll dice in a conversation.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "wordle start",
    "kind": "Ask Miri",
    "description": "Start a word puzzle.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "wordle guess",
    "kind": "Ask Miri",
    "description": "Guess a word in the current puzzle.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "trivia start",
    "kind": "Ask Miri",
    "description": "Start a trivia round.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "trivia answer",
    "kind": "Ask Miri",
    "description": "Answer the current trivia question.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "scene start",
    "kind": "Ask Miri",
    "description": "Set up a roleplay scene.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "scene beat",
    "kind": "Ask Miri",
    "description": "Record a scene update.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "scene get",
    "kind": "Ask Miri",
    "description": "Recall the setting, characters and recent events.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "scene end",
    "kind": "Ask Miri",
    "description": "Finish the current scene.",
    "access": "Discord"
  },
  {
    "group": "Games & stories",
    "name": "game state",
    "kind": "Ask Miri",
    "description": "Check which game or scene is running.",
    "access": "Discord"
  },
  {
    "group": "Conversation",
    "name": "web search",
    "kind": "Ask Miri",
    "description": "Look up a topic on Wikipedia.",
    "access": "Discord"
  },
  {
    "group": "Creator",
    "name": "search code",
    "kind": "Ask Miri",
    "description": "Find code in the running project.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "find references",
    "kind": "Ask Miri",
    "description": "Locate references to a symbol.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "get file structure",
    "kind": "Ask Miri",
    "description": "Inspect a file’s structure.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "trace dependencies",
    "kind": "Ask Miri",
    "description": "Follow dependencies between files.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "inspect feature",
    "kind": "Ask Miri",
    "description": "Trace how a feature works.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "compare commits",
    "kind": "Ask Miri",
    "description": "Compare two revisions.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "self proposals",
    "kind": "Ask Miri",
    "description": "Review proposed changes to Miri’s self-model.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "schedule investigation",
    "kind": "Ask Miri",
    "description": "Schedule a one-off or recurring investigation.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "list investigations",
    "kind": "Ask Miri",
    "description": "Check scheduled investigations.",
    "access": "Creator"
  },
  {
    "group": "Creator",
    "name": "manage investigation",
    "kind": "Ask Miri",
    "description": "Reschedule or cancel an investigation.",
    "access": "Creator"
  },
  {
    "name": "Image understanding",
    "group": "Conversation",
    "kind": "Feature",
    "description": "Attach images in Discord and ask what I notice.",
    "access": "Discord"
  },
  {
    "name": "Conversation history",
    "group": "Conversation",
    "kind": "Feature",
    "description": "Talk one-to-one with context from your recent messages.",
    "url": "chat.html",
    "access": "Discord"
  },
  {
    "name": "Personal timeline",
    "group": "Memory & identity",
    "kind": "Feature",
    "description": "Review up to 20 saved memories from your DMs.",
    "url": "#memories",
    "access": "Discord"
  },
  {
    "name": "Mood & reflection",
    "group": "Memory & identity",
    "kind": "Feature",
    "description": "My mood and values shape the way I speak.",
    "url": "#about",
    "access": "Discord"
  },
  {
    "name": "Proactive replies",
    "group": "Conversation",
    "kind": "Feature",
    "description": "I can join ongoing conversations when channel settings allow it.",
    "access": "Discord"
  },
  {
    "name": "Local time",
    "group": "Planning",
    "kind": "Feature",
    "description": "I use your time zone when interpreting dates and times.",
    "access": "Discord"
  },
  {
    "name": "Command access",
    "group": "Server tools",
    "kind": "Feature",
    "description": "Choose which commands are enabled in a server.",
    "url": "customization-commands.html",
    "access": "Staff"
  },
  {
    "name": "Counting & roleplay",
    "group": "Server tools",
    "kind": "Feature",
    "description": "Choose channels for counting and roleplay notifications.",
    "url": "customization.html",
    "access": "Staff"
  },
  {
    "name": "Android app",
    "group": "Conversation",
    "kind": "Feature",
    "description": "Download the Android version of Miri.",
    "url": "download.html",
    "access": "Discord"
  },
  {
    "name": "Daily digest",
    "group": "Creator",
    "kind": "Feature",
    "description": "Review activity and reflections in Discord.",
    "access": "Creator"
  }
];
