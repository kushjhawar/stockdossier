import { WatchlistItem, ChatMessage } from "./types"

const KEYS = {
  watchlist: "stockdossier_watchlist",
  chatHistory: "stockdossier_chat_history",
  recentSearches: "stockdossier_recent_searches",
} as const

function get<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function set<T>(key: string, value: T): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage full or unavailable
  }
}

// Watchlist
export function getWatchlist(): WatchlistItem[] {
  return get<WatchlistItem[]>(KEYS.watchlist, [])
}

export function addToWatchlist(item: WatchlistItem): void {
  const list = getWatchlist()
  if (!list.find((i) => i.name.toLowerCase() === item.name.toLowerCase())) {
    list.unshift(item)
    set(KEYS.watchlist, list)
  }
}

export function removeFromWatchlist(name: string): void {
  const list = getWatchlist().filter(
    (i) => i.name.toLowerCase() !== name.toLowerCase()
  )
  set(KEYS.watchlist, list)
}

export function isInWatchlist(name: string): boolean {
  return getWatchlist().some(
    (i) => i.name.toLowerCase() === name.toLowerCase()
  )
}

export function updateWatchlistDossier(
  name: string,
  dossier: import("./types").CompanyDossier
): void {
  const list = getWatchlist()
  const idx = list.findIndex(
    (i) => i.name.toLowerCase() === name.toLowerCase()
  )
  if (idx !== -1) {
    list[idx].dossier = dossier
    list[idx].lastResearched = new Date().toISOString()
    list[idx].sector = dossier.overview.sector
    set(KEYS.watchlist, list)
  }
}

// Chat history
export function getChatHistory(): ChatMessage[] {
  return get<ChatMessage[]>(KEYS.chatHistory, [])
}

export function addChatMessage(msg: ChatMessage): void {
  const history = getChatHistory()
  history.push(msg)
  set(KEYS.chatHistory, history)
}

export function clearChatHistory(): void {
  set(KEYS.chatHistory, [])
}

// Recent searches
export function getRecentSearches(): string[] {
  return get<string[]>(KEYS.recentSearches, [])
}

export function addRecentSearch(name: string): void {
  let searches = getRecentSearches()
  searches = searches.filter((s) => s.toLowerCase() !== name.toLowerCase())
  searches.unshift(name)
  if (searches.length > 8) searches = searches.slice(0, 8)
  set(KEYS.recentSearches, searches)
}
