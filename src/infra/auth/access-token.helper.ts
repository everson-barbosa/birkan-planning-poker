import * as cookie from 'cookie';

const ACCESS_TOKEN_KEY = 'access_token';

export function extractAccessTokenFromHeader(req: any) {
  const cookies = cookie.parse(req.handshake.headers.cookie || '');
  const accessToken = cookies[ACCESS_TOKEN_KEY];

  if (!accessToken) return null;

  return accessToken;
}
