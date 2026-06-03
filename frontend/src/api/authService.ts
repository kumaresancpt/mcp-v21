// Registration request payload
export interface RegisterRequest {
  name: string
  email: string
  password: string
  confirmPassword: string
}

// Registration response payload
export interface RegisterResponse {
  message?: string
  detail?: string
  userId?: string
  [key: string]: unknown
}

// Register a new user
export async function register(data: RegisterRequest): Promise<RegisterResponse> {
  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })

    // Handle empty response body
    const contentType = response.headers.get('content-type')
    let responseData: RegisterResponse = {}

    if (contentType?.includes('application/json')) {
      const text = await response.text()
      if (text) {
        responseData = JSON.parse(text) as RegisterResponse
      }
    }

    // Log response for debugging
    console.log('Registration response status:', response.status)
    console.log('Registration response data:', responseData)

    if (!response.ok) {
      // Include the detail from API response for better error messaging
      const errorMessage = (responseData as any)?.detail || responseData.message || 'Registration failed. Please try again.'
      throw new Error(errorMessage)
    }

    return responseData
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Network error. Please try again.')
  }
}
