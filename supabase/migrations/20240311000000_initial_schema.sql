-- Create a table for leads/budget requests
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service_type TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending' -- pending, contacted, completed
);

-- Create a table for contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policies (Allow anonymous inserts for contact forms)
CREATE POLICY "Allow anonymous inserts for leads" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous inserts for contact_messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Create policies (Restrict reads to authenticated users - e.g. admins)
-- Note: In a real app, you'd want to check for specific roles or admin status
CREATE POLICY "Allow authenticated users to read leads" ON leads FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users to read contact_messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');
