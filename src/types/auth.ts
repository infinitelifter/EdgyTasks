export type AuthResponse = {
  access_token: string;
  token_type: 'bearer';
  expires: number;
  expires_in: number;
};

export type DecodedToken = {
  sub: string;
  email: string;
  first_name: string;
  last_name: string;
  exp?: number;
  iat?: number;
};
