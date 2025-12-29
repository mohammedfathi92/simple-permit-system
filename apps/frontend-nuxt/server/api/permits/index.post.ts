/**
 * API Gateway Route: POST /api/permits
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
  
  try {
    const body = await readBody(event)
    
    if (!body.applicantName || !body.permitType || !body.description) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing required fields: applicantName, permitType, and description are required',
        data: {
          code: 'VALIDATION_ERROR',
          missingFields: [
            !body.applicantName && 'applicantName',
            !body.permitType && 'permitType',
            !body.description && 'description'
          ].filter(Boolean)
        }
      })
    }
    

    // TODO: Frontend form should include applicantEmail field to avoid placeholder generation
    const applicantEmail = body.applicantEmail || 
      `${body.applicantName.toLowerCase().replace(/\s+/g, '.')}@example.com`
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(applicantEmail)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid email format',
        data: {
          code: 'VALIDATION_ERROR',
          field: 'applicantEmail'
        }
      })
    }
    
    const backendPayload = {
      applicationName: body.applicantName,
      applicantEmail: applicantEmail,
      permitType: body.permitType,
      ...(body.applicationStatus && { applicationStatus: body.applicationStatus })
    }
    
    const response = await $fetch(`${backendUrl}/permit-applications`, {
      method: 'POST',
      body: backendPayload,
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 15000,
      onResponseError({ response }) {
        console.error('[API Gateway] Backend error:', {
          status: response.status,
          statusText: response.statusText,
          url: `${backendUrl}/permit-applications`,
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
      const statusMessage = error.statusMessage || error.message || error.response?.statusText || 'Failed to submit permit to backend'
      
      const backendErrors = error.data || error.response?.data
      
      throw createError({
        statusCode,
        statusMessage,
        data: backendErrors
      })
    }
    
    throw createError({
      statusCode: 500,
      statusMessage: 'An unexpected error occurred while submitting the permit application',
      data: {
        code: 'INTERNAL_ERROR',
        originalError: process.env.NODE_ENV === 'development' ? error.message : undefined
      }
    })
  }
})

