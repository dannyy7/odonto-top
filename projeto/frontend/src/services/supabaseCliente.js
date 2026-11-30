import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error(
    'Variáveis ausentes no frontend/.env ->',
    'VITE_SUPABASE_URL:', !!supabaseUrl,
    '| VITE_SUPABASE_KEY:', !!supabaseKey
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)