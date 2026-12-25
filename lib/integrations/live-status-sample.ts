const minutesAgo = (mins: number) => new Date(Date.now() - mins * 60_000).toISOString()

export function sampleSpotify() {
  const durationMs = 240_000
  return {
    playing: true, paused: false, type: "track", track: "Sample Song With Quite A Long Name (feat. A Guest)", artist: "Sample Artist, A Guest",
    albumArt: null, url: "https://open.spotify.com", progressMs: Date.now() % durationMs, durationMs, device: "Sample Phone",
    tempo: { bpm: 104, energy: 0.72 }, lastPlayed: null,
  }
}

export function sampleLiveSnapshot() {
  return {
    macbook: {
      battery: 82, charging: true, lastSeen: minutesAgo(1), device: "SAMPLE-MBK",
      countryCode: "GB", timezone: "Europe/London", weatherCondition: "Cloudy", weatherEmoji: null, tempC: 9,
    },
    lenovo: { battery: 18, charging: false, lastSeen: minutesAgo(190), device: "SAMPLE-LNV-FED" },
    gpc: {
      online: true, lastSeen: minutesAgo(1), device: "SAMPLE-GPC", cpu: 12, gpu: 31,
      game: null, gameImage: null, lastGame: "Sample Racing Game", lastGameImage: null,
    },
    ps5: {
      online: false, busy: false, lastSeen: minutesAgo(9 * 1440), status: "Offline",
      game: null, gameImage: null, lastGame: "Sample Adventure Game", lastGameImage: null,
    },
    github: { repo: "sample-repo", relativeTime: "2d ago" },
    lanyard: {
      data: {
        discord_status: "online",
        active_on_discord_desktop: true,
        activities: [
          { type: 0, name: "Sample Editor", verb: "Coding", details: "Working on a private project" },
          { type: 0, name: "Sample Site", verb: "Reading" },
        ],
      },
    },
  }
}
