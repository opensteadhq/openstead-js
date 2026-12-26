# Openstead JavaScript SDK

Use the Openstead client to connect JavaScript and TypeScript applications to your project's Data API, Auth, Storage, Realtime, and Edge Functions. The client uses the upstream protocol implementation for compatibility.

## Install

```sh
npm install @openstead/client
```

Use `@openstead/ssr` for cookie-based sessions in Next.js and React Router.

### Build the package locally

From the `openstead/` directory in this repository, run `npm pack`. Then install the resulting tarball in your application:

```sh
npm install /path/to/openstead/openstead-client-0.1.0.tgz
```

## Connect to your project

Copy the **Project URL** and **publishable key** from the Openstead Dashboard's **Connect** dialog. A hosted project URL looks like `https://<project-ref>.ostead.click`. Use the same URL and the project's publishable key for the client:

```js
import { createClient } from '@openstead/client'

const openstead = createClient(projectUrl, publishableKey)
const { data, error } = await openstead.from('example').select('*').limit(1)
if (error) throw error
```

Replace `example` with a table your project exposes and the current session can read under its row-level security policies. Keep service-role keys out of browser and mobile apps. Use your framework's public environment variable convention for the project URL and publishable key.

Use `openstead.auth` for sessions, `openstead.storage` for files, `openstead.channel()` for Realtime, and `openstead.functions.invoke()` to call Edge Functions.
