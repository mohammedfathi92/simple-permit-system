/**
 * API Gateway Route: GET /api/permits/:id
 */

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const backendUrl = config.backendApiUrl
  
  if (!backendUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Backend API URL is not configured'
    })
  }

  const id = getRouterParam(event, 'id')
  
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required'
    })
  }
  
  try {
    const response = await $fetch(`${backendUrl}/permit-applications/${id}`, {
      method: 'GET',
      timeout: 10000,
      onResponseError({ response }) {
        console.error('[API Gateway] Backend error:', {
          status: response.status,
          statusText: response.statusText,
          url: `${backendUrl}/permit-applications/${id}`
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
    
    if (error.response || error.statusCode || error.status) {
      const statusCode = error.statusCode || error.status || error.response?.status || 500
      const statusMessage = error.statusMessage || error.message || error.response?.statusText || 'Failed to fetch permit'
      
      throw createError({
        statusCode,
        statusMessage,
        data: error.data || error.response?.data
      })
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: 'An unexpected error occurred while fetching the permit',
      data: {
        code: 'INTERNAL_ERROR',
        originalError: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    })
  }
})

