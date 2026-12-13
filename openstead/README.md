# Connect JavaScript and TypeScript to Openstead Studio

Copy the **Project URL** and **publishable or anon key** from Studio’s Connect dialog. Use the project gateway URL, with no `/rest/v1` suffix. Keep service-role keys out of browser, mobile, and agent configurations.

Local preview gateway URLs only work on the Studio host. Use a host-side client during local development and a reachable HTTPS project URL for remote devices or deployed apps. Local browser apps may use loopback development origins.

Install `@supabase/supabase-js` from npm. The compatible API client takes the Openstead project endpoint directly.

```js
import { createClient } from '@supabase/supabase-js'

const client = createClient(projectUrl, publishableKey)
const { data, error } = await client.from('example').select('*').limit(1)
if (error) throw error
```

Use the framework’s public environment variable convention for the URL and publishable key. For server-rendered sessions, see [Studio SSR](https://github.com/openstead-tech/studio-ssr/tree/main/openstead).

Replace `example` in sample queries with a table your project exposes and permits through RLS.
