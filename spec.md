# PhotoShare

## Current State
New project with empty backend and default frontend scaffolding.

## Requested Changes (Diff)

### Add
- User authentication (login/logout with Internet Identity)
- Photo upload with title and description
- Public photo feed showing all uploaded photos
- Individual photo detail page with full image view
- Like/unlike photos
- Comments on photos
- User profile pages showing their uploaded photos
- Delete own photos

### Modify
- Replace default frontend with photo sharing UI

### Remove
- Default placeholder content

## Implementation Plan
1. Select `authorization` and `blob-storage` components
2. Generate Motoko backend with: photo metadata storage (title, description, owner, timestamp, likes), comments, user profiles, photo listing/feed queries, like/unlike, delete photo
3. Build frontend with: auth flow, photo upload form, photo feed grid, photo detail modal/page, user profile page, like/comment UI
