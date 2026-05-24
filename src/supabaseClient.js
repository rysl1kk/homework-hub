import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bmuobodfvgtvfjzsypld.supabase.co'
const supabaseAnonKey = 'sb_publishable_8mR26s24igHCc9TlHHzKNA_vCn72X3P'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)