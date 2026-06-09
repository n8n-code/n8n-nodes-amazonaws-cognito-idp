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

<details>
<summary><b>Default</b> (101 operations)</summary>

- Post Add Custom Attributes
- Post Admin Add User To Group
- Post Admin Confirm Sign Up
- Post Admin Create User
- Post Admin Delete User
- Post Admin Delete User Attributes
- Post Admin Disable Provider For User
- Post Admin Disable User
- Post Admin Enable User
- Post Admin Forget Device
- Post Admin Get Device
- Post Admin Get User
- Post Admin Initiate Auth
- Post Admin Link Provider For User
- Post Admin List Devices
- Post Admin List Groups For User
- Post Admin List User Auth Events
- Post Admin Remove User From Group
- Post Admin Reset User Password
- Post Admin Respond To Auth Challenge
- Post Admin Set User MFA Preference
- Post Admin Set User Password
- Post Admin Set User Settings
- Post Admin Update Auth Event Feedback
- Post Admin Update Device Status
- Post Admin Update User Attributes
- Post Admin User Global Sign Out
- Post Associate Software Token
- Post Change Password
- Post Confirm Device
- Post Confirm Forgot Password
- Post Confirm Sign Up
- Post Create Group
- Post Create Identity Provider
- Post Create Resource Server
- Post Create User Import Job
- Post Create User Pool
- Post Create User Pool Client
- Post Create User Pool Domain
- Post Delete Group
- Post Delete Identity Provider
- Post Delete Resource Server
- Post Delete User
- Post Delete User Attributes
- Post Delete User Pool
- Post Delete User Pool Client
- Post Delete User Pool Domain
- Post Describe Identity Provider
- Post Describe Resource Server
- Post Describe Risk Configuration
- Post Describe User Import Job
- Post Describe User Pool
- Post Describe User Pool Client
- Post Describe User Pool Domain
- Post Forget Device
- Post Forgot Password
- Post Get CSV Header
- Post Get Device
- Post Get Group
- Post Get Identity Provider By Identifier
- Post Get Signing Certificate
- Post Get UI Customization
- Post Get User
- Post Get User Attribute Verification Code
- Post Get User Pool Mfa Config
- Post Global Sign Out
- Post Initiate Auth
- Post List Devices
- Post List Groups
- Post List Identity Providers
- Post List Resource Servers
- Post List Tags For Resource
- Post List User Import Jobs
- Post List User Pool Clients
- Post List User Pools
- Post List Users
- Post List Users In Group
- Post Resend Confirmation Code
- Post Respond To Auth Challenge
- Post Revoke Token
- Post Set Risk Configuration
- Post Set UI Customization
- Post Set User MFA Preference
- Post Set User Pool Mfa Config
- Post Set User Settings
- Post Sign Up
- Post Start User Import Job
- Post Stop User Import Job
- Post Tag Resource
- Post Untag Resource
- Post Update Auth Event Feedback
- Post Update Device Status
- Post Update Group
- Post Update Identity Provider
- Post Update Resource Server
- Post Update User Attributes
- Post Update User Pool
- Post Update User Pool Client
- Post Update User Pool Domain
- Post Verify Software Token
- Post Verify User Attribute

</details>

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
