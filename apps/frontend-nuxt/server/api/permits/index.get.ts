/**
 * API Gateway Route: GET /api/permits
 **/

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const backendUrl = config.backendApiUrl
  
  if (!backendUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Backend API URL is not configured'
    })
  }
  
  try {
    const query = getQuery(event)
    
    const response = await $fetch(`${backendUrl}/permit-applications`, {
      method: 'GET',
      query,
      timeout: 10000,
      onResponseError({ response }) {
        console.error('[API Gateway] Backend error:', {
          status: response.status,
          statusText: response.statusText,
          url: `${backendUrl}/permit-applications`
        })
      }
    })
    
    return response
  } catch (error: any) {
    
    if (error.name === 'FetchError' || error.cause?.code === 'ECONNREFUSED') {
      throw createError({
        statusCode: 503,
        statusMessage: 'Backend service is unavailable. Please try again later.',
        data: {
          code: 'BACKEND_UNAVAILABLE',
          originalError: process.env.NODE_ENV === 'development' ? error.message : undefined
        }
      })
    }
    
    if (error.name === 'TimeoutError' || error.message?.includes('timeout')) {
      throw createError({
        statusCode: 504,
        statusMessage: 'Request timeout. The backend service took too long to respond.',
        data: {
          code: 'BACKEND_TIMEOUT'
        }
      })
    }
    
    if (error.response || error.statusCode || error.status) {
      const statusCode = error.statusCode || error.status || error.response?.status || 500
      const statusMessage = error.statusMessage || error.message || error.response?.statusText || 'Failed to fetch permits from backend'
      
      throw createError({
        statusCode,
        statusMessage,
        data: error.data || error.response?.data
      })
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: 'An unexpected error occurred while fetching permits',
      data: {
        code: 'INTERNAL_ERROR',
        originalError: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    })
  }
})

