import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PhotoResponse {
    id: PhotoId;
    title: string;
    likeCount: bigint;
    owner: Principal;
    blob: ExternalBlob;
    description: string;
    timestamp: Time;
    comments: Array<CommentResponse>;
}
export interface CommentResponse {
    commentId: CommentId;
    text: string;
    author: Principal;
    timestamp: Time;
}
export type Time = bigint;
export type PhotoId = string;
export type CommentId = string;
export interface UserProfile {
    displayName: string;
    photoCount: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(photoId: PhotoId, text: string): Promise<CommentId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deletePhoto(photoId: PhotoId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPhoto(photoId: PhotoId): Promise<PhotoResponse | null>;
    getPhotoFeed(): Promise<Array<PhotoResponse>>;
    getUserPhotos(user: Principal): Promise<Array<PhotoResponse>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    likePhoto(photoId: PhotoId): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    unlikePhoto(photoId: PhotoId): Promise<void>;
    uploadPhoto(title: string, description: string, blob: ExternalBlob): Promise<PhotoId>;
}
