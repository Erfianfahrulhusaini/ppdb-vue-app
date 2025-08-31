// src/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mqcgntlenzyjrqginddf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1xY2dudGxlbnp5anJxZ2luZGRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyOTU4NzQsImV4cCI6MjA3MTg3MTg3NH0.0aDmikLjL7NX2Z9XxUCnY9yM_oH4HWv0eZOnd3xR4eU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)