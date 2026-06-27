import { createBrowserClient } from '@supabase/ssr'
import { getSupabaseConfig } from './supabase-env'

const { supabaseUrl, supabaseAnonKey } = getSupabaseConfig()
const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

export default supabase
