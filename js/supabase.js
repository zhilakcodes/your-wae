// Supabase Client Initialization
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://ppuyzwkxksqfthgfujjn.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwdXl6d2t4a3NxZnRoZ2Z1ampuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0Mjc4MTcsImV4cCI6MjA4ODAwMzgxN30.ylT5jJraRkFsTUiWMre2amvQe3sfC8JauyRtRGkHsDI'

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/+esm'

/**
 * Initialize and export Supabase client
 * This client is used throughout the application for database queries,
 * authentication, real-time subscriptions, and file uploads
 */
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default supabase
