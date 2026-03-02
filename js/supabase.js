// Supabase Client Initialization
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://YOUR_SUPABASE_URL.supabase.co'
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/+esm'

/**
 * Initialize and export Supabase client
 * This client is used throughout the application for database queries,
 * authentication, real-time subscriptions, and file uploads
 */
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default supabase
