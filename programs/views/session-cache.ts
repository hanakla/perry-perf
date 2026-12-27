type Session = { user: string; expiresAt: number };

class SessionCache extends Map<string, Session> {
  // Leaves out the sessions that have expired.
  values() {
    return super.values().filter((s) => s.expiresAt > Date.now());
  }
}

function activeUsers(sessions: Map<string, Session>): string[] {
  const users: string[] = [];
  for (const s of sessions.values()) users.push(s.user);
  return users;
}

const cache = new SessionCache();
cache.set("a1", { user: "ann", expiresAt: Date.now() + 60_000 });
cache.set("b2", { user: "bob", expiresAt: Date.now() - 1 });
console.log(activeUsers(cache).join());
