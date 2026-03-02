/**
 * Utility functions for the YourWae application
 * Includes helpers for formatting, notifications, loading states, etc.
 */

/**
 * Format a number as GHS currency
 * @param {number} amount - The amount to format
 * @returns {string} Formatted currency string (e.g., "GHS 50.00")
 */
export function formatPrice(amount) {
  if (!amount && amount !== 0) return 'GHS 0.00'
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
  }).format(amount)
}

/**
 * Show a toast notification at the top-right of the screen
 * @param {string} message - The message to display
 * @param {string} type - Type of notification: 'success', 'error', or 'info'
 * @param {number} duration - How long to show the toast in milliseconds (default: 4000)
 */
export function showToast(message, type = 'info', duration = 4000) {
  const toast = document.createElement('div')
  const bgColor = {
    success: '#10b981',
    error: '#ef4444',
    info: '#3b82f6'
  }[type] || '#3b82f6'

  const textColor = '#ffffff'

  toast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: ${bgColor};
    color: ${textColor};
    padding: 16px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    z-index: 9999;
    animation: slideIn 0.3s ease-out;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    max-width: 400px;
  `

  toast.textContent = message
  document.body.appendChild(toast)

  // Add animation styles if not already in document
  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style')
    style.id = 'toast-styles'
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  }

  // Remove toast after duration
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease-out'
    setTimeout(() => toast.remove(), 300)
  }, duration)
}

/**
 * Show a skeleton loader (placeholder for loading content)
 * @param {HTMLElement} container - The container to add loaders to
 * @param {number} count - How many skeleton cards to show
 */
export function showSkeletonLoader(container, count = 3) {
  if (!container) return

  container.innerHTML = ''

  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement('div')
    skeleton.className = 'skeleton-card'
    skeleton.style.cssText = `
      background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
      background-size: 200% 100%;
      animation: loading 1.5s infinite;
      height: 200px;
      margin-bottom: 16px;
      border-radius: 8px;
    `
    container.appendChild(skeleton)
  }

  // Add CSS animation if not already present
  if (!document.getElementById('skeleton-styles')) {
    const style = document.createElement('style')
    style.id = 'skeleton-styles'
    style.textContent = `
      @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
      }
    `
    document.head.appendChild(style)
  }
}

/**
 * Show a loading spinner overlay
 * @param {string} message - Optional message to display
 * @returns {HTMLElement} The loader element (call remove() to dismiss)
 */
export function showLoader(message = 'Loading...') {
  const loader = document.createElement('div')
  loader.id = 'loader-overlay'
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  `

  loader.innerHTML = `
    <div style="text-align: center; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);">
      <div style="
        width: 40px;
        height: 40px;
        border: 4px solid #f0f0f0;
        border-top: 4px solid #1A56DB;
        border-radius: 50%;
        margin: 0 auto 20px;
        animation: spin 1s linear infinite;
      "></div>
      <p style="color: #1F2937; font-weight: 500; margin: 0;">${message}</p>
    </div>
  `

  // Add spin animation if not already present
  if (!document.getElementById('loader-styles')) {
    const style = document.createElement('style')
    style.id = 'loader-styles'
    style.textContent = `
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `
    document.head.appendChild(style)
  }

  document.body.appendChild(loader)
  return loader
}

/**
 * Hide the loader
 * @param {HTMLElement} loader - The loader element to remove
 */
export function hideLoader(loader) {
  if (loader && loader.parentNode) {
    loader.remove()
  }
}

/**
 * Check if user has a valid session
 * Used to protect pages that require authentication
 * @param {object} supabase - Supabase client instance
 * @returns {Promise<object|null>} User object if session exists, null otherwise
 */
export async function checkSession(supabase) {
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) throw error
    return data.session?.user || null
  } catch (error) {
    console.error('Session check error:', error)
    return null
  }
}

/**
 * Get user profile from the profiles table
 * @param {object} supabase - Supabase client instance
 * @param {string} userId - The user's ID
 * @returns {Promise<object|null>} User profile or null if not found
 */
export async function getUserProfile(supabase, userId) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('Error fetching profile:', error)
    return null
  }
}

/**
 * Format a date to a readable string
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date (e.g., "Mar 2, 2026")
 */
export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

/**
 * Format date and time
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted datetime (e.g., "Mar 2, 2026 at 2:30 PM")
 */
export function formatDateTime(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}

/**
 * Capitalize first letter of a string
 * @param {string} str - The string to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Get the order status label and color
 * @param {string} status - Order status
 * @returns {object} Object with label and color properties
 */
export function getStatusBadge(status) {
  const badges = {
    'placed': { label: 'Placed', color: '#3b82f6' },
    'confirmed': { label: 'Confirmed', color: '#8b5cf6' },
    'rider_assigned': { label: 'Rider Assigned', color: '#06b6d4' },
    'picked_up': { label: 'Picked Up', color: '#f59e0b' },
    'en_route': { label: 'En Route', color: '#f97316' },
    'delivered': { label: 'Delivered', color: '#10b981' },
    'cancelled': { label: 'Cancelled', color: '#ef4444' }
  }
  return badges[status] || { label: status, color: '#6b7280' }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

/**
 * Validate phone number (basic check for Ghana)
 * @param {string} phone - Phone number
 * @returns {boolean}
 */
export function isValidPhone(phone) {
  const ghanaPhone = /^(\+233|0)[0-9]{9}$/
  return ghanaPhone.test(phone)
}

/**
 * Debounce function to avoid excessive function calls
 * @param {function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {function} Debounced function
 */
export function debounce(func, delay = 300) {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(this, args), delay)
  }
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 * @param {number} lat1 - Latitude of first point
 * @param {number} lon1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lon2 - Longitude of second point
 * @returns {number} Distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371 // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

/**
 * Estimate delivery time based on distance (in minutes)
 * Average speed considered: 30 km/h in urban area
 * @param {number} distanceKm - Distance in kilometers
 * @returns {string} Estimated time (e.g., "15 mins")
 */
export function estimateDeliveryTime(distanceKm) {
  const timeMinutes = Math.ceil((distanceKm / 30) * 60)
  return timeMinutes > 0 ? `${timeMinutes} mins` : '< 1 min'
}
