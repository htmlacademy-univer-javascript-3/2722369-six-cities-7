export type User = {
  name: string;
  avatarUrl: string;
  isPro: boolean;
};

export type AuthInfo = {
  email: string;
  token: string;
};

export type LoginData = {
  email: string;
  password: string;
};
