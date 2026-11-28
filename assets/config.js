const local = location.hostname === '127.0.0.1' || location.hostname === 'localhost';

export const apiOrigin = local ? '' : 'https://leonida-gids-api.alex-263.workers.dev';
