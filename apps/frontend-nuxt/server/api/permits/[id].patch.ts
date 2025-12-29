/**
 * API Gateway Route: PATCH /api/permits/:id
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
    const body = await readBody(event)
    
    const backendPayload: any = {}
    
    if (body.applicationName !== undefined) {
      backendPayload.applicationName = body.applicationName
    }
    
    if (body.applicantEmail !== undefined) {
      backendPayload.applicantEmail = body.applicantEmail
    }
    
    if (body.permitType !== undefined) {
      backendPayload.permitType = body.permitType
    }
    
    if (body.applicationStatus !== undefined) {
      backendPayload.applicationStatus = body.applicationStatus
    }
    
    const response = await $fetch(`${backendUrl}/permit-applications/${id}`, {
      method: 'PATCH',
      body: backendPayload,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 15000,
      onResponseError({ response }) {
        console.error('[API Gateway] Backend error:', {
          status: response.status,
          statusText: response.statusText,
          url: `${backendUrl}/permit-applications/${id}`,
          payload: backendPayload
        })
      }
    })
    
    return response
  } catch (error: any) {
    if (error.statusCode && error.statusCode !== 500) {
      throw error
    }
    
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
      const statusMessage = error.statusMessage || error.message || error.response?.statusText || 'Failed to update permit'
      
      throw createError({
        statusCode,
        statusMessage,
        data: error.data || error.response?.data
      })
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: 'An unexpected error occurred while updating the permit',
      data: {
        code: 'INTERNAL_ERROR',
        originalError: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    })
  }
})

