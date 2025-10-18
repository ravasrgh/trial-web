import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gdlvahctrybqjpnirzzg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdkbHZhaGN0cnlicWpwbmlyenpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MjkwOTEsImV4cCI6MjA3NjMwNTA5MX0.YMYkdrC2U_Gyps6c5Vdme71NgShlm5Hjm2Wb0bgkUgk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)