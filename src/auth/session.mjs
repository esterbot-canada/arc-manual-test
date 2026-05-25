export function createSession(userId) {
  return { userId, createdAt: new Date().toISOString(), source: 'quickstart-current-blocked-proof' };
}
