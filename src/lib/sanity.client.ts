import { createClient } from 'next-sanity'

export const client = createClient({
  projectId: '55xfdyid', // Id del proyecto
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false, 
})