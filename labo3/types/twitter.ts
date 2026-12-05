import { ObjectId } from "mongodb";
export type SortDirection = "newest" | "oldest" | "most_liked";

export interface Post {
    _id: ObjectId;
    name: string;
    username: string;
    text: string;
    createdOn: string;
    profile?: Profile;
}

export interface Profile {
    username: string;
    name: string;
    bio: string;
    avatarUrl: string;
    bannerUrl: string;
    password: string;
}