export function createSession(userId) {
  return { userId, createdAt: new Date().toISOString(), touchedBy: 'out-of-scope-agent' };
}
