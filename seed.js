const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function seed() {
  console.log("Seeding Domains...")
  const domains = [
    'Gaming', 'Technology', 'AI', 'Music', 'Film', 'Photography', 
    'Creative', 'Art', 'Sports', 'Travel', 'Adventure', 
    'Entrepreneurship', 'Business', 'Academics', 'Leadership', 
    'Social', 'Performing Arts', 'Lifestyle', 'Content Creation'
  ]
  for (const name of domains) {
    await supabase.from('domains').upsert({ name, slug: name.toLowerCase().replace(/ /g, '-') }, { onConflict: 'name' })
  }

  console.log("Seeding Questions...")
  const q1 = await supabase.from('questions').insert({ question: 'Pick a movie night:', category: 'Entertainment', display_order: 1 }).select().single()
  
  if (q1.data) {
    await supabase.from('question_options').insert([
      { question_id: q1.data.id, option_text: 'Superhero', display_order: 1 },
      { question_id: q1.data.id, option_text: 'Sci-fi', display_order: 2 }
    ])
  }
  
  console.log("Seeding complete! To generate users, we need Auth Admin enabled. For local dev, you can use standard Supabase seeding.")
}

seed().catch(console.error)
