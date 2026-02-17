'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/server'

export async function toggleFavorite(propertyId: string) {
  const supabase = await createClient()

  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()

  if (error || !session?.user) {
    return { error: 'Not authenticated' }
  
  }

  const userId = session.user.id

  // Check if exists
  const { data: existing } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', userId)
    .eq('property_id', propertyId)
    .maybeSingle()

  if (existing) {
    // Remove
    await supabase.from('favorites').delete().eq('id', existing.id)

    revalidatePath('/favorites')

    return {
      success: true,
      isFavorite: false,
      action: 'removed',
    }
  }

  // Add
  await supabase.from('favorites').insert({
    user_id: userId,
    property_id: propertyId,
  })

  revalidatePath('/favorites')

  return {
    success: true,
    isFavorite: true,
    action: 'added',
  }
}

export async function checkIsFavorite(propertyId: string) {
  const supabase = await createClient()

  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session?.user) {
    return { isFavorite: false }
  }

  const { data } = await supabase
    .from('favorites')
    .select('id')
    .eq('user_id', session.user.id)
    .eq('property_id', propertyId)
    .maybeSingle()

  return { isFavorite: !!data }
}

export async function getUserFavorites() {
  const supabase = await createClient()

  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session?.user) {
    return { favorites: [], error: 'Not authenticated' }
  }

  const { data, error } = await supabase
    .from('favorites')
    .select(`
      id,
      property_id,
      created_at,
      property:properties (
        *,
        owner:users_profiles!properties_owner_id_fkey(*),
        broker:users_profiles!properties_broker_id_fkey(*)
      )
    `)
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false })

  if (error) {
    return { favorites: [], error: error.message }
  }

  return { favorites: data || [] }
}