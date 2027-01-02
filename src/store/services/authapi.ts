import { apiService } from './apiService'

export interface PatientRegistrationRequest {
  full_name: string
  email: string
  phone: string
  password: string
}

export interface PatientLoginResponse {
  access_token?: string
  token?: string
  token_type?: string
  full_name?: string
  user?: {
    full_name?: string
  }
}

export const authApi = apiService.injectEndpoints({
  endpoints: (builder) => ({
    patientRegistration: builder.mutation<unknown, PatientRegistrationRequest>({
      query: (body) => ({
        url: 'api/auth/signup',
        method: 'POST',
        body,
      }),
    }),

    patientLogin: builder.mutation<PatientLoginResponse, { email: string; password: string }>({
      query: (body) => ({
        url: 'api/auth/login',
        method: 'POST',
        body,
      }),
    }),

    verifyAuthentication: builder.mutation<unknown, string>({
      query: (accessToken) => ({
        url: 'api/auth/test',
        method: 'GET',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }),
    }),
  }),
})

export const {
  usePatientRegistrationMutation,
  usePatientLoginMutation,
  useVerifyAuthenticationMutation,
} = authApi
