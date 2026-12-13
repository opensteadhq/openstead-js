import { createClient } from '@supabase/supabase-js'

const { OPENSTEAD_URL, OPENSTEAD_PUBLISHABLE_KEY, OPENSTEAD_CHECK_TABLE } = process.env
if (!OPENSTEAD_URL || !OPENSTEAD_PUBLISHABLE_KEY || !OPENSTEAD_CHECK_TABLE) {
  throw Error('Set the project URL, publishable key and a readable table name')
}
const project = createClient(OPENSTEAD_URL, OPENSTEAD_PUBLISHABLE_KEY, { auth: { persistSession: false } })
const { error } = await project.from(OPENSTEAD_CHECK_TABLE).select('*', { head: true }).limit(1)
if (error) throw Error('Openstead Data API check failed: ' + error.code)
console.log('Openstead Data API responded through the JavaScript SDK')
