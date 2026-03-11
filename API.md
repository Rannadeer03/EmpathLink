# EmpathLink API Documentation

## Base URL

```
http://localhost:8000/api/v1
```

## Authentication

All endpoints (except auth) require an `Authorization` header with a Bearer token:

```http
Authorization: Bearer {access_token}
```

## Error Responses

All errors return a JSON response with the following format:

```json
{
  "detail": "Error message",
  "code": "ERROR_CODE",
  "timestamp": "2024-03-09T10:00:00Z"
}
```

## Endpoints

### Authentication

#### Sign Up with Google

```http
POST /auth/signup
Content-Type: application/json

{
  "google_token": "google_id_token",
  "locale": "en",
  "consent_terms": true,
  "consent_privacy": true,
  "consent_data_retention": true,
  "emergency_contact_opt_in": false
}
```

**Response (201 Created):**
```json
{
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "display_name": "John",
  "email_hash": "hash",
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "expires_in": 86400
}
```

#### Login with Google

```http
POST /auth/login
Content-Type: application/json

{
  "google_token": "google_id_token"
}
```

**Response (200 OK):**
```json
{
  "user_id": "550e8400-e29b-41d4-a716-446655440000",
  "display_name": "John",
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "expires_in": 86400
}
```

#### Refresh Token

```http
POST /auth/refresh
Content-Type: application/json
Authorization: Bearer {refresh_token}

{
  "refresh_token": "eyJ..."
}
```

**Response (200 OK):**
```json
{
  "access_token": "eyJ...",
  "refresh_token": "eyJ...",
  "expires_in": 86400,
  "token_type": "bearer"
}
```

#### Logout

```http
POST /auth/logout
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "status": "logged_out"
}
```

#### Get Current User

```http
GET /auth/me
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "auth_uid": "google_uid",
  "display_name": "John",
  "pseudonym": true,
  "email_hash": "hash",
  "locale": "en",
  "roles": ["user"],
  "empathy_score": 75.5,
  "badges": [],
  "is_private": false,
  "created_at": "2024-03-09T10:00:00Z",
  "last_active_at": "2024-03-09T10:00:00Z"
}
```

### Users

#### Get My Profile

```http
GET /users/me
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "display_name": "John",
  "locale": "en",
  "profile": {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "bio": "Empathy enthusiast",
    "profile_pic_url": "https://...",
    "languages": ["en", "es"],
    "links": []
  }
}
```

#### Get User by ID

```http
GET /users/{user_id}
Authorization: Bearer {access_token}
```

**Response (200 OK):** Same as above

#### Update Profile

```http
PUT /users/me
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "display_name": "John Doe",
  "locale": "es",
  "is_private": false
}
```

**Response (200 OK):** Updated user object

#### Create/Update Profile

```http
POST /users/{user_id}/profile
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "bio": "My bio",
  "profile_pic_url": "https://...",
  "banner_url": "https://...",
  "languages": ["en", "es"],
  "links": [
    { "label": "Website", "url": "https://example.com" }
  ]
}
```

**Response (201/200):** Profile object

#### Follow User

```http
POST /users/{followee_id}/follow
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "follower_id": "550e8400-e29b-41d4-a716-446655440001",
  "followee_id": "550e8400-e29b-41d4-a716-446655440002",
  "accepted": true,
  "created_at": "2024-03-09T10:00:00Z"
}
```

#### Unfollow User

```http
DELETE /users/{followee_id}/follow
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "status": "unfollowed"
}
```

#### Get Followers

```http
GET /users/{user_id}/followers?limit=50
Authorization: Bearer {access_token}
```

**Response (200 OK):** Array of user objects

### Posts

#### Create Post

```http
POST /posts
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "content": "This is my post",
  "media": [
    {
      "bucket": "public-media",
      "key": "posts/uuid/image.webp",
      "type": "image",
      "width": 1920,
      "height": 1080
    }
  ],
  "visibility": "public",
  "language": "en"
}
```

**Note:** Media must be uploaded first using the signed upload flow (see Storage section).

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "author_id": "550e8400-e29b-41d4-a716-446655440001",
  "content": "This is my post",
  "media": [...],
  "visibility": "public",
  "language": "en",
  "created_at": "2024-03-09T10:00:00Z",
  "edited_at": null,
  "deleted_at": null,
  "like_count": 0,
  "comment_count": 0,
  "liked_by_user": false
}
```

#### Get Posts

```http
GET /posts?limit=20&offset=0&author_id=uuid
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `limit` (optional): Default 20, max 100
- `offset` (optional): Default 0
- `author_id` (optional): Filter by author

**Response (200 OK):** Array of post objects

#### Get Post

```http
GET /posts/{post_id}
Authorization: Bearer {access_token}
```

**Response (200 OK):** Post object

#### Update Post

```http
PUT /posts/{post_id}
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "content": "Updated content",
  "visibility": "followers"
}
```

**Response (200 OK):** Updated post object

#### Delete Post

```http
DELETE /posts/{post_id}
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "status": "deleted"
}
```

#### Like Post

```http
POST /posts/{post_id}/like
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "550e8400-e29b-41d4-a716-446655440001",
  "post_id": "550e8400-e29b-41d4-a716-446655440002",
  "created_at": "2024-03-09T10:00:00Z"
}
```

#### Unlike Post

```http
DELETE /posts/{post_id}/like
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "status": "unliked"
}
```

### Listening Circles

#### Create Listening Circle

```http
POST /circles
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "title": "Mindfulness Discussion",
  "description": "A safe space to discuss mindfulness practices",
  "language": "en",
  "max_participants": 6,
  "is_ephemeral": true,
  "recording_enabled": false,
  "start_time": "2024-03-09T18:00:00Z",
  "end_time": "2024-03-09T19:00:00Z"
}
```

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "host_id": "550e8400-e29b-41d4-a716-446655440001",
  "title": "Mindfulness Discussion",
  "description": "A safe space...",
  "language": "en",
  "max_participants": 6,
  "is_ephemeral": true,
  "recording_enabled": false,
  "start_time": "2024-03-09T18:00:00Z",
  "end_time": "2024-03-09T19:00:00Z",
  "created_at": "2024-03-09T10:00:00Z",
  "participant_count": 1,
  "participants": []
}
```

#### List Listening Circles

```http
GET /circles?limit=50&offset=0
Authorization: Bearer {access_token}
```

**Response (200 OK):** Array of listening circle objects

#### Get Listening Circle

```http
GET /circles/{circle_id}
Authorization: Bearer {access_token}
```

**Response (200 OK):** Listening circle object with participants

#### Update Listening Circle

```http
PUT /circles/{circle_id}
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "title": "Updated Title",
  "max_participants": 8
}
```

**Response (200 OK):** Updated circle object

#### Join Circle

```http
POST /circles/{circle_id}/join
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "circle_id": "550e8400-e29b-41d4-a716-446655440001",
  "user_id": "550e8400-e29b-41d4-a716-446655440002",
  "role": "participant",
  "joined_at": "2024-03-09T10:00:00Z",
  "left_at": null
}
```

#### Leave Circle

```http
DELETE /circles/{circle_id}/leave
Authorization: Bearer {access_token}
```

**Response (200 OK):**
```json
{
  "status": "left"
}
```

#### List Participants

```http
GET /circles/{circle_id}/participants
Authorization: Bearer {access_token}
```

**Response (200 OK):** Array of participant objects

### Reports & Moderation

#### Create Report

```http
POST /reports
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "target_type": "post",
  "target_id": "550e8400-e29b-41d4-a716-446655440000",
  "reason": "Inappropriate content",
  "description": "This post contains offensive language",
  "severity": "medium"
}
```

**Valid target_types:** `user`, `post`, `comment`, `message`, `circle`

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "reporter_id": "550e8400-e29b-41d4-a716-446655440002",
  "target_type": "post",
  "target_id": "550e8400-e29b-41d4-a716-446655440000",
  "reason": "Inappropriate content",
  "description": "This post contains offensive language",
  "status": "open",
  "severity": "medium",
  "action_taken": null,
  "moderator_notes": null,
  "created_at": "2024-03-09T10:00:00Z",
  "resolved_at": null
}
```

#### List Reports (Moderator Only)

```http
GET /reports?status=open&limit=50&offset=0
Authorization: Bearer {moderator_access_token}
```

**Response (200 OK):** Array of report objects

#### Update Report (Moderator Only)

```http
PUT /reports/{report_id}
Authorization: Bearer {moderator_access_token}
Content-Type: application/json

{
  "status": "actioned",
  "action_taken": "Content removed",
  "moderator_notes": "Violated content policy section 3.2"
}
```

**Response (200 OK):** Updated report object

#### Create Appeal

```http
POST /reports/{report_id}/appeal
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "appeal_text": "I believe this decision was wrong because..."
}
```

**Response (201 Created):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440003",
  "report_id": "550e8400-e29b-41d4-a716-446655440001",
  "user_id": "550e8400-e29b-41d4-a716-446655440002",
  "appeal_text": "I believe this decision was wrong because...",
  "status": "pending",
  "decision": null,
  "created_at": "2024-03-09T10:00:00Z",
  "resolved_at": null
}
```

## Rate Limiting

- **Limit**: 100 requests per 60 seconds per IP
- **Headers**: 
  - `X-RateLimit-Limit`: 100
  - `X-RateLimit-Remaining`: 95
  - `X-RateLimit-Reset`: 1678428060

## Status Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `204 No Content` - Success with no content
- `400 Bad Request` - Validation error
- `401 Unauthorized` - Missing or invalid token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation error
- `429 Too Many Requests` - Rate limit exceeded
- `500 Internal Server Error` - Server error

## WebSocket Events (For Real-Time Features)

Coming soon: WebSocket support for:
- Live notifications
- Real-time chat
- Circle member presence
- Activity feed updates

## Examples

### Complete Signup Flow

```javascript
// 1. Get Google ID token from Google Sign-In
const response = await auth.signInWithPopup(googleProvider);
const googleToken = await response.user.getIdToken();

// 2. Send to backend
const signupResponse = await fetch('http://localhost:8000/api/v1/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    google_token: googleToken,
    locale: 'en',
    consent_terms: true,
    consent_privacy: true,
    consent_data_retention: true,
    emergency_contact_opt_in: false
  })
});

const { access_token, refresh_token } = await signupResponse.json();

// 3. Store tokens
localStorage.setItem('access_token', access_token);
localStorage.setItem('refresh_token', refresh_token);

// 4. Use in subsequent requests
const userResponse = await fetch('http://localhost:8000/api/v1/users/me', {
  headers: { 'Authorization': `Bearer ${access_token}` }
});
```

### Create and Share a Post

```javascript
// 1. Upload media first
const uploadResponse = await fetch('http://localhost:8000/api/v1/media/upload', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${access_token}` },
  body: JSON.stringify({
    bucket: 'public-media',
    file_name: 'post-image.jpg',
    file_size: 1024000,
    mime_type: 'image/jpeg'
  })
});

const { upload_url, key } = await uploadResponse.json();

// 2. Upload file to signed URL
await fetch(upload_url, {
  method: 'PUT',
  headers: { 'Content-Type': 'image/jpeg' },
  body: fileBlob
});

// 3. Create post with media reference
const postResponse = await fetch('http://localhost:8000/api/v1/posts', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${access_token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    content: 'Check out this amazing photo!',
    media: [{
      bucket: 'public-media',
      key: key,
      type: 'image'
    }],
    visibility: 'public',
    language: 'en'
  })
});
```

## Support

Extended API documentation available at: `http://localhost:8000/api/docs`

## SDK

For JavaScript/TypeScript, use the provided `api.ts` client which handles:
- Token management
- Automatic token refresh
- Error handling
- Request/response formatting

```typescript
import { postsAPI } from '@/services/api';

// Get posts
const posts = await postsAPI.getPosts(20, 0);

// Create post
const newPost = await postsAPI.createPost({
  content: 'My post',
  media: [],
  visibility: 'public',
  language: 'en'
});
```
