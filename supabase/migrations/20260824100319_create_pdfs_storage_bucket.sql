/*
# Create PDFs Storage Bucket

1. New Storage
   - Creates a public storage bucket named 'pdfs' for hosting course PDF materials
   - Public access allows anyone with the URL to download PDFs (no auth required for reads)
   
2. Security
   - Public SELECT policy so PDFs can be downloaded by anyone (course materials are not secret)
   - INSERT/UPDATE/DELETE restricted to service_role (admin only)
*/

INSERT INTO storage.buckets (id, name, public) 
VALUES ('pdfs', 'pdfs', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public PDF read access" ON storage.objects;
CREATE POLICY "Public PDF read access"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'pdfs');
