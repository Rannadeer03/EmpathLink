# EmpathLink Security & Privacy Documentation

## Table of Contents
1. [Security Architecture](#security-architecture)
2. [Authentication & Authorization](#authentication--authorization)
3. [Data Protection](#data-protection)
4. [Row Level Security (RLS)](#row-level-security-rls)
5. [End-to-End Encryption](#end-to-end-encryption-e2ee)
6. [Privacy Policy](#privacy-policy)
7. [Compliance](#compliance)
8. [Incident Response](#incident-response)

## Security Architecture

### Threat Model

EmpathLink is designed to protect against:

1. **Unauthorized Access** - Prevent users from accessing data they shouldn't
2. **Data Leakage** - Minimize collection and prevent accidental exposure of PII
3. **Man-in-the-Middle Attacks** - Use TLS for all communications
4. **Malicious Content** - Screen for harmful, illegal, or policy-violating content
5. **Account Takeover** - Enforce strong auth, session security, and MFA options

### Security Principles

1. **Encryption by Default** - All data in transit is encrypted (TLS 1.3+)
2. **Data Minimization** - Collect only necessary information
3. **Least Privilege** - Each user/role gets minimal required access
4. **Privacy by Design** - Users control their data and privacy settings
5. **Transparency** - Clear policies and user controls
6. **Audit Logging** - All sensitive actions are logged

## Authentication & Authorization

### OAuth 2.0 with Google

#### Why Google OAuth?

- **No Password Storage** - Users authenticate with Google, we don't store passwords
- **Battle-Tested** - Leverages Google's security infrastructure
- **User Convenience** - Single sign-on, no new password to remember
- **Optional MFA** - Google handle MFA on their end

#### Flow

```
1. User clicks "Sign in with Google"
2. Browser redirects to Google OAuth consent screen
3. User authorizes EmpathLink to access profile + email
4. Google redirects back with ID token
5. Frontend sends ID token to backend
6. Backend verifies token with Google's servers
7. Backend creates/updates user record in Supabase
8. Backend issues JWT access/refresh tokens
9. Frontend stores tokens in localStorage (secure-http-only in production)
10. Frontend uses JWT for all subsequent API requests
```

#### JWT Tokens

**Access Token:**
- **Expiry:** 1 hour
- **Content:** User ID, email (hashed), roles
- **Usage:** Authentication for API requests
- **Storage:** Local storage (frontend), Authorization header (HTTP only)

**Refresh Token:**
- **Expiry:** 30 days
- **Content:** User ID
- **Usage:** Get new access tokens without re-authenticating
- **Storage:** Secure HTTP-only cookie (production) or localStorage (development)

#### Role-Based Access Control (RBAC)

Roles define what users can do:

| Role | Permissions |
|------|-------------|
| `user` | Can create posts, follow users, join circles, report content |
| `verified_user` | All user permissions + immune to some rate limits |
| `facilitator` | Can host listening circles + verified user permissions |
| `moderator` | Can review reports, take moderation actions, view audit logs |
| `admin` | Full access to all features + user management |
| `service` | Server-to-server communication (limited use) |

### Session Management

#### Security Settings

- **Session Timeout:** 60 minutes of inactivity
- **CSRF Protection:** Supabase handles via SameSite cookies
- **Token Rotation:** Refresh tokens are rotated on each use
- **Logout on Password Change:** Forces re-authentication

#### Session Invalidation

Sessions are revoked when:
1. User explicitly logs out
2. User changes password
3. Admin revokes session
4. Refresh token expires (30 days)
5. Suspicious activity detected

## Data Protection

### Data Classification

| Classification | Examples | Protection |
|---|---|---|
| **Public** | Posts (visibility=public), user display names | Accessible to all authenticated users |
| **Internal** | Profile information, follower lists | Access controlled by RLS + user privacy settings |
| **Sensitive** | Email (hashed), activity logs, conversation history | Server-side encryption + RLS |
| **PII** | Phone numbers (if collected), payment info | Encrypted + minimal retention |

### Encryption

#### In Transit

- **TLS 1.3+** - All HTTP traffic encrypted
- **HSTS** - Force HTTPS for 1 year
- **Certificate Pinning** - Optional for mobile apps (future)
- **Perfect Forward Secrecy** - Ephemeral session keys

#### At Rest

- **Database Encryption** - Supabase provides server-side encryption
- **E2EE for DMs** - Client-side encryption for direct messages (optional)
- **Storage Encryption** - Media files encrypted in Supabase Storage

#### E2EE for Direct Messages

**How It Works:**
```
1. Two users establish connection
2. Exchange public keys via server (over TLS)
3. Compute shared secret using ECDH (Elliptic Curve Diffie-Hellman)
4. Encrypt messages with AES-256-GCM using derived key
5. Server stores only ciphertext, cannot decrypt
6. Recipient decrypts with shared secret
7. Session keys rotated regularly (Perfect Forward Secrecy)
```

**Implementation:**
- Use WebCrypto API (native browser encryption)
- 256-bit ECDH key agreement
- AES-256-GCM for message encryption
- PBKDF2 for key derivation
- Auto-rotation of session keys every 30 days

### Data Retention

| Data Type | Retention | Reason |
|---|---|---|
| User Records | Until deletion | Core identity |
| Public Posts | Until deletion | Content ownership |
| Private Posts | Until deletion | User content |
| Activity Logs | 90 days | Security auditing |
| Deleted Content | 30 days | Recovery window |
| Listening Circle Recordings | 72 hours (or per user setting) | Ephemeral by design |
| Audit Logs | 365 days | Compliance |

### Data Deletion

**User-Initiated Deletion:**
- User requests account deletion via /api/privacy/delete-account
- Email verification sent
- Soft delete performed (marked as deleted)
- Hard delete after 30-day recovery window
- Associated content (posts, etc.) deleted or anonymized

**Automatic Deletion:**
- Expired stories: Automatic after 24-72 hours
- Ephemeral messages: Per user retention settings
- Session recordings: 72 hours unless opted for permanent storage

## Row Level Security (RLS)

### Overview

RLS is database-level security that enforces permissions in PostgreSQL. The database itself prevents unauthorized access—even compromised application code cannot bypass it.

### RLS Policies

#### Users Table

```sql
-- Users can view public profiles or their own
CREATE POLICY users_view ON users
  FOR SELECT USING (
    id = auth.uid()
    OR NOT is_private
    OR 'admin' IN (SELECT roles FROM users WHERE id = auth.uid())
  );

-- Users can only update their own record
CREATE POLICY users_update ON users
  FOR UPDATE USING (id = auth.uid())
  WITH CHECK (id = auth.uid());
```

#### Posts Table

```sql
-- Public posts visible to all
-- Follower-only posts visible to followers
-- Circle posts visible only to circle members
-- Private posts visible only to owner
CREATE POLICY posts_view ON posts
  FOR SELECT USING (
    visibility = 'public'
    OR author_id = auth.uid()
    OR (visibility = 'followers' AND is_follower(auth.uid(), author_id))
    OR (visibility IN ('circle', 'private') AND is_circle_member(auth.uid(), id))
  );
```

#### Direct Messages Table

```sql
-- Only conversation members can view messages
CREATE POLICY dm_view ON direct_messages
  FOR SELECT USING (
    is_conversation_member(auth.uid(), conversation_id)
    OR 'moderator' IN (SELECT roles FROM users WHERE id = auth.uid())
  );
```

### Audit Trail

Every RLS check is evaluated in the SQL WHERE clause. To audit RLS denials:

```sql
-- View queries that would have been denied by RLS
SELECT * FROM audit_logs
WHERE action = 'rls_denial'
ORDER BY created_at DESC;
```

## End-to-End Encryption (E2EE)

### Use Cases

1. **1:1 Direct Messages** - Optional encryption for private conversations
2. **Sensitive Circle Recordings** - User can opt to encrypt recordings

### Implementation

#### On the Client

```typescript
// Generate ECDH keypairs
const keyPair = await window.crypto.subtle.generateKey(
  { name: "ECDH", namedCurve: "P-256" },
  true,
  ["deriveKey", "deriveBits"]
);

// Export public key to send to other user
const publicKeyJwk = await window.crypto.subtle.exportKey("jwk", keyPair.publicKey);

// Derive shared secret from other user's public key
const sharedSecret = await window.crypto.subtle.deriveBits(
  { name: "ECDH", public: otherUserPublicKey },
  keyPair.privateKey,
  256
);

// Encrypt message
const iv = window.crypto.getRandomValues(new Uint8Array(12));
const encryptedData = await window.crypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  symmetricKey,
  new TextEncoder().encode(messageText)
);
```

#### On the Server

```python
# Server receives ciphertext and IV
# Server cannot decrypt (no key access)
# Server stores only: ciphertext, IV, metadata

message = {
  "ciphertext": base64_encoded_ciphertext,
  "iv": base64_encoded_iv,
  "timestamp": datetime.now(),
  "sender_id": sender_id  # Metadata only
}
```

#### On the Recipient

```typescript
// Recipient has the shared secret
// Uses their private key to derive same shared secret
// Decrypts the message

const decryptedData = await window.crypto.subtle.decrypt(
  { name: "AES-GCM", iv },
  symmetricKey,
  ciphertext
);

const messageText = new TextDecoder().decode(decryptedData);
```

### Limitations of E2EE

- **No Server-Side Moderation** - Server cannot scan encrypted messages for harmful content
- **Key Loss** - If user loses keys, messages cannot be recovered
- **Search Limitation** - Cannot search encrypted messages
- **Backup Complexity** - Key backup must be encrypted with user password

### Workaround: Opt-In Transcript Sharing

Users can voluntarily send a plaintext transcript to:
1. Moderators for review
2. Coaches for feedback
3. Third-party AI for analysis

This is user-initiated and logged.

## Privacy Policy

### Data We Collect

We minimize data collection to only what's necessary:

#### Required
- **Display Name** - For profile
- **Email (hashed)** - For account recovery
- **Google OAuth Sub** - For authentication
- **Locale/Language** - For localization
- **Consent Records** - For GDPR compliance

#### Optional
- **Profile Picture** - For display (user uploads)
- **Bio** - For profile (user provided)
- **Links/Website** - For profile (user provided)
- **Emergency Contact Info** - For safety (opt-in)

#### System-Generated
- **Activity Logs** - For security auditing
- **Empathy Score** - Derived from engagement
- **Badges** - Based on achievements
- **IP Address** - Stored with actions for audit

### Data We Don't Collect

We explicitly avoid collecting:
- ❌ Search history (we don't log searches into persistent data)
- ❌ Browsing history (we don't track page visits)
- ❌ Precise location data (users opt-in for location)
- ❌ Third-party cookies (no tracking pixels)
- ❌ Biometric data
- ❌ Payment information (handled by Stripe, not stored)

### Third-Party Sharing

**We DO NOT share data with third parties except:**

1. **Supabase** - Cloud database/auth provider
   - Terms: https://supabase.com/privacy

2. **Google OAuth** - Authentication
   - Only exchanges auth tokens
   - No profile data shared

3. **Sentry** (optional) - Error tracking
   - Only error logs, no PII
   - Can be disabled

### User Rights

Users have the right to:

1. **Access** - Download all their data
   - `POST /api/privacy/export`
   
2. **Delete** - Remove their account
   - `POST /api/privacy/delete-account`
   - 30-day recovery window
   
3. **Portability** - Export in standard format
   - Data includes: posts, comments, followers, messages (unencrypted only)
   
4. **Privacy Controls** - Manage who sees what
   - `is_private` toggle
   - `visibility` settings on posts
   - Block users

### Cookies & Storage

| Type | Purpose | Retention |
|------|---------|-----------|
| `access_token` | Authentication | Session (1 hour) |
| `refresh_token` | Token refresh | 30 days |
| `user_id` | Quick user lookup | Session |

- **No tracking cookies** installed
- **No localStorage tracking** for analytics
- All cookies are first-party only

## Compliance

### GDPR (General Data Protection Regulation)

**Applies to:** EU residents

**Our Compliance:**
- ✅ Consent management (recorded with timestamp + IP)
- ✅ Data minimization (minimal PII collection)
- ✅ Right to access (export feature)
- ✅ Right to delete (account deletion)
- ✅ Right to portability (JSON export)
- ✅ Right to be forgotten (soft delete + permanent deletion)
- ✅ Data Processing Agreement (with Supabase)
- ✅ Breach notification (within 72 hours)

**Data Controller:** EmpathLink (your org)
**Data Processor:** Supabase

### CCPA (California Consumer Privacy Act)

**Applies to:** California residents

**Our Compliance:**
- ✅ Disclose data collection practices
- ✅ Right to know (export feature)
- ✅ Right to delete (account deletion)
- ✅ Right to opt-out of sale
- ✅ Non-discrimination for exercising rights

**Note:** EmpathLink does not sell user data

### Child Safety (COPPA)

**Applies to:** Users under 13

- Requires parental consent for users under 13
- Additional safeguards on messaging
- Stricter content moderation
- No targeted advertising

## Incident Response

### Potential Incidents

1. **Data Breach** - Unauthorized access to user data
2. **Account Compromise** - User account hacked
3. **Service Outage** - System unavailable
4. **Malware/DDoS** - Attack on infrastructure
5. **Privacy Violation** - Accidental exposure of PII

### Response Procedures

#### Data Breach

**If a breach is discovered:**

1. **Immediate Actions (0-1 hour)**
   - Isolate affected systems
   - Stop the breach if ongoing
   - Preserve evidence

2. **Assessment (1-24 hours)**
   - Determine what data was accessed
   - Identify affected users
   - Assess breach severity

3. **Notification (24-72 hours)**
   - Notify affected users via email
   - Provide clear, understandable explanation
   - Offer free credit monitoring (if applicable)
   - GDPR: Notify authorities if required

4. **Recovery (24 hours - ongoing)**
   - Patch vulnerability
   - Reset tokens if needed
   - Deploy fixes
   - Monitor for further issues

#### Account Compromise

**Signs of compromise:**
- Unusual activity on account
- Password change didn't work
- Two-factor authentication disabled
- Posts/messages not made by user

**User recovery:**
- Strong password reset
- Re-enable 2FA
- Review session activity
- Report suspicious posts

### Security Testing

- **Quarterly Penetration Testing** - Third-party security firm
- **OWASP Top 10 Review** - Annual compliance check
- **Dependency Scanning** - Weekly automated checks
- **Code Review** - All changes reviewed before merge
- **Rate Limiting Tests** - Monthly load testing

### Security Updates

- **Critical CVEs** - Patched within 24 hours
- **High CVEs** - Patched within 1 week
- **Medium CVEs** - Patched within 2 weeks
- **Low CVEs** - Patched in next release

## Responsible Disclosure

If you find a security vulnerability:

1. **DO NOT** post publicly
2. Email: `security@empathlink.example.com`
3. Include:
   - Description of vulnerability
   - Steps to reproduce
   - Potential impact
4. **We will respond within 48 hours**
5. **Provide 30-day disclosure period for fixes**

## Resources

- **OWASP Security Guidelines**: https://owasp.org
- **NIST Cybersecurity Framework**: https://www.nist.gov/cyberframework
- **GDPR Text**: https://gdpr-info.eu
- **Privacy by Design**: https://en.wikipedia.org/wiki/Privacy_by_design

## Latest Update

**Version:** 1.0  
**Last Updated:** March 9, 2024  
**Next Review:** September 9, 2024  

---

**Questions?** Contact: privacy@empathlink.example.com
