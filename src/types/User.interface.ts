export interface IUserLoginResponse {
  access_token: string;
}

export default interface IUser {
  id: number;
  email: string;
  passwordHash: string;
  address: string;
  name: string;
  restoreToken: string | null;
  phone: string;
}
