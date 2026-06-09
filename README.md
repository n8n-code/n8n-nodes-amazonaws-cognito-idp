# @n8n-dev/n8n-nodes-amazonaws-cognito-idp

![amazonaws-cognito-idp Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-cognito-idp.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-cognito-idp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-cognito-idp API integrations by hand.**

Every time you connect n8n to amazonaws-cognito-idp, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-cognito-idp took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-cognito-idp
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-cognito-idp`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-cognito-idp API** → paste your API key
3. Drag the **amazonaws-cognito-idp** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Default | Post add custom attributes, Post admin add user to group, Post admin confirm sign up, Post admin create user, Post admin delete user, Post admin delete user attributes, Post admin disable provider for user, Post admin disable user, Post admin enable user, Post admin forget device, Post admin get device, Post admin get user, Post admin initiate auth, Post admin link provider for user, Post admin list devices, Post admin list groups for user, Post admin list user auth events, Post admin remove user from group, Post admin reset user password, Post admin respond to auth challenge, Post admin set user mfa preference, Post admin set user password, Post admin set user settings, Post admin update auth event feedback, Post admin update device status, Post admin update user attributes, Post admin user global sign out, Post associate software token, Post change password, Post confirm device, Post confirm forgot password, Post confirm sign up, Post create group, Post create identity provider, Post create resource server, Post create user import job, Post create user pool, Post create user pool client, Post create user pool domain, Post delete group, Post delete identity provider, Post delete resource server, Post delete user, Post delete user attributes, Post delete user pool, Post delete user pool client, Post delete user pool domain, Post describe identity provider, Post describe resource server, Post describe risk configuration, Post describe user import job, Post describe user pool, Post describe user pool client, Post describe user pool domain, Post forget device, Post forgot password, Post get csv header, Post get device, Post get group, Post get identity provider by identifier, Post get signing certificate, Post get ui customization, Post get user, Post get user attribute verification code, Post get user pool mfa config, Post global sign out, Post initiate auth, Post list devices, Post list groups, Post list identity providers, Post list resource servers, Post list tags for resource, Post list user import jobs, Post list user pool clients, Post list user pools, Post list users, Post list users in group, Post resend confirmation code, Post respond to auth challenge, Post revoke token, Post set risk configuration, Post set ui customization, Post set user mfa preference, Post set user pool mfa config, Post set user settings, Post sign up, Post start user import job, Post stop user import job, Post tag resource, Post untag resource, Post update auth event feedback, Post update device status, Post update group, Post update identity provider, Post update resource server, Post update user attributes, Post update user pool, Post update user pool client, Post update user pool domain, Post verify software token, Post verify user attribute |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-cognito-idp docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-cognito-idp OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-cognito-idp** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-cognito-idp API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
