---
name: Clerk account linking
description: VCM Suite's chosen rule for linking existing local accounts to Clerk identities.
---

Link existing VCM Suite accounts to Clerk identities by verified primary email. Preserve the existing local user ID and associated data; store the Clerk ID when the database supports it, and do not link an unverified email or one already owned by a different local account.

**Why:** The user chose to link existing accounts so members can keep their saved work and purchases.

**How to apply:** Keep email verification and conflict checks in Clerk's just-in-time local-user provisioning. Add the Clerk ID column to production before relying on stable identity mapping across email changes.
