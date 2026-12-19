
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl:
    import.meta.env.VITE_API_BASE_URL ||
    "https://localhost:7116/api",

  credentials: "include",

  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    headers.set("Accept", "application/json");

    return headers;
  },
});

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery,

  tagTypes: ["User"],

  endpoints: (builder) => ({

    // ==========================================
    // EMAIL REGISTRATION - STEP 1
    // Send OTP to email
    // ==========================================
    startEmailRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/start-email",
        method: "POST",
        body: data,
      }),
    }),

    // ==========================================
    // EMAIL REGISTRATION - STEP 2
    // Verify email OTP
    // ==========================================
    verifyOtp: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/verify-otp",
        method: "POST",
        body: data,
      }),
    }),

    // ==========================================
    // REGISTRATION - STEP 3
    // Complete Email / Google Registration
    // ==========================================
    completeRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/complete",
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["User"],
    }),

    // ==========================================
    // GOOGLE REGISTRATION - STEP 1
    // Verify Google token and start registration
    // REGISTER TAB ONLY
    // ==========================================
    startExternalRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/start-external",
        method: "POST",
        body: data,
      }),
    }),

    // ==========================================
    // GOOGLE LOGIN
    // LOGIN TAB ONLY
    // ==========================================
    loginExternal: builder.mutation({
      query: (data) => ({
        url: "/Auth/login/external",
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["User"],
    }),

    // ==========================================
    // NORMAL EMAIL/PASSWORD LOGIN
    // ==========================================
    login: builder.mutation({
      query: (credentials) => ({
        url: "/Auth/login",
        method: "POST",
        body: credentials,
      }),

      invalidatesTags: ["User"],
    }),

    // ==========================================
    // GET LOGGED-IN USER
    // ==========================================
    getMe: builder.query({
      query: () => ({
        url: "/Auth/me",
        method: "GET",
      }),

      providesTags: ["User"],

      keepUnusedDataFor: 300,
    }),

  }),
});

// ==========================================
// EXPORT GENERATED HOOKS
// ==========================================

export const {
  // Email registration
  useStartEmailRegistrationMutation,
  useVerifyOtpMutation,
  useCompleteRegistrationMutation,

  // Google authentication
  useStartExternalRegistrationMutation,
  useLoginExternalMutation,

  // Normal login
  useLoginMutation,

  // Current user
  useGetMeQuery,
} = authApi;
