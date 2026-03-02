/**
 * Authentication module for YourWae
 * Handles login, registration, session management, and role-based routing
 */

import supabase from './supabase.js'
import { showToast, showLoader, hideLoader, isValidEmail, isValidPhone } from './utils.js'

/**
 * Check if user is authenticated
 * If not, redirect to login page
 * @param {string} requiredRole - Optional specific role to check for
 */
export async function requireAuth(requiredRole = null) {
  const user = await checkAuth()

  if (!user) {
    window.location.href = '/auth/login.html'
    return
  }

  if (requiredRole) {
    const profile = await getCurrentUserProfile()
    if (profile?.role !== requiredRole) {
      window.location.href = '/index.html'
    }
  }

  return user
}

/**
 * Check if user has an active session
 * @returns {Promise<object|null>} User object or null
 */
export async function checkAuth() {
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) throw error
    return data.session?.user || null
  } catch (error) {
    console.error('Auth check error:', error)
    return null
  }
}

/**
 * Get current user's profile (role, town, etc.)
 * @returns {Promise<object|null>} Profile object or null
 */
export async function getCurrentUserProfile() {
  const user = await checkAuth()
  if (!user) return null

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching profile:', error)
    return null
  }
}

/**
 * Register a new user with email and password
 * @param {object} userData - {email, password, fullName, role, townId}
 * @returns {Promise<object>} Result object with success, user, error
 */
export async function register(userData) {
  const { email, password, fullName, role, townId } = userData

  // Validation
  if (!email || !isValidEmail(email)) {
    return { success: false, error: 'Invalid email address' }
  }
  if (!password || password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' }
  }
  if (!fullName || fullName.trim().length < 2) {
    return { success: false, error: 'Full name must be at least 2 characters' }
  }
  if (!role) {
    return { success: false, error: 'Please select a role' }
  }

  try {
    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password
    })

    if (authError) throw authError

    const userId = authData.user?.id
    if (!userId) throw new Error('Failed to get user ID')

    // Create profile entry
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        full_name: fullName,
        role,
        town_id: townId || null,
        created_at: new Date().toISOString()
      })

    if (profileError) throw profileError

    return {
      success: true,
      user: authData.user
    }
  } catch (error) {
    console.error('Registration error:', error)
    return {
      success: false,
      error: error.message || 'Registration failed'
    }
  }
}

/**
 * Login user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<object>} Result object with success, user, profile, error
 */
export async function login(email, password) {
  if (!email || !password) {
    return { success: false, error: 'Email and password are required' }
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error

    // Fetch user profile to get role
    const profile = await getCurrentUserProfile()

    return {
      success: true,
      user: data.user,
      profile
    }
  } catch (error) {
    console.error('Login error:', error)
    return {
      success: false,
      error: error.message || 'Login failed'
    }
  }
}

/**
 * Login with Google OAuth
 * @returns {Promise<object>} Result object with success, user, error
 */
export async function loginWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/auth/callback.html'
      }
    })

    if (error) throw error
    return { success: true }
  } catch (error) {
    console.error('Google login error:', error)
    return {
      success: false,
      error: error.message || 'Google login failed'
    }
  }
}

/**
 * Logout the current user
 * @returns {Promise<object>} Result object with success, error
 */
export async function logout() {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error

    // Clear any stored cart data
    localStorage.removeItem('cart')

    return { success: true }
  } catch (error) {
    console.error('Logout error:', error)
    return {
      success: false,
      error: error.message || 'Logout failed'
    }
  }
}

/**
 * Get all available towns
 * @returns {Promise<array>} Array of town objects
 */
export async function getTowns() {
  try {
    const { data, error } = await supabase
      .from('towns')
      .select('*')
      .eq('is_active', true)
      .order('name', { ascending: true })

    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Error fetching towns:', error)
    return []
  }
}

/**
 * Check if email already exists
 * @param {string} email - Email to check
 * @returns {Promise<boolean>}
 */
export async function emailExists(email) {
  try {
    const { data, error } = await supabase.auth.admin.listUsers()
    // Note: This requires admin access. For public signup, you might need a different approach
    return false // Placeholder - handle server-side validation instead
  } catch (error) {
    console.error('Error checking email:', error)
    return false
  }
}

/**
 * Route user to appropriate dashboard based on role
 * @param {object} profile - User profile object with role
 */
export function redirectToDashboard(profile) {
  if (!profile || !profile.role) {
    window.location.href = '/index.html'
    return
  }

  const redirectMap = {
    'customer': '/customer/home.html',
    'store_owner': '/store-owner/dashboard.html',
    'rider': '/rider/dashboard.html',
    'admin': '/admin/dashboard.html'
  }

  const redirectUrl = redirectMap[profile.role] || '/index.html'
  window.location.href = redirectUrl
}

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {object} updates - Object with fields to update
 * @returns {Promise<object>} Result object with success, data, error
 */
export async function updateProfile(userId, updates) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return { success: true, data }
  } catch (error) {
    console.error('Error updating profile:', error)
    return {
      success: false,
      error: error.message || 'Failed to update profile'
    }
  }
}
