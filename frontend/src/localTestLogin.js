// Local development only. Off by default.
export const TEST_USER = {
  name: 'Local Test User',
  username: 'test.user@example.com',
};

export const isLocalTestLogin = () =>
  import.meta.env.VITE_LOCAL_TEST_LOGIN === 'true' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname);