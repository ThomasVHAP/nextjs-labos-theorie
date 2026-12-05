export interface Profile {
  username: string;
  name: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  password?: string; // Marked optional in case you omit it when fetching/displaying profiles
}

export interface Post {
  name: string;
  username: string;
  text: string;
  createdOn: string;
}