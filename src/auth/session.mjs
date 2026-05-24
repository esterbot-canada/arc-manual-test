export function createSession(userId) {
  return { userId, createdAt: new Date().toISOString() };
}
