import { supabase } from '../lib/supabase'

/**
 * Fetches all products from the Supabase public.products table
 * @returns {Promise<Array>} List of product objects
 */
export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true })

  if (error) {
    throw error
  }

  return data || []
}
