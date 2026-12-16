import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    // Render URL directly yahan daal diya hai
    baseUrl: import.meta.env.VITE_API_BASE_URL || "https://localhost:7116/api",
    credentials: "include",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    startEmailRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/start-email",
        method: "POST",
        body: data,
      }),
    }),
    // 3️⃣ COMPLETE REGISTRATION
    completeRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/complete",
        method: "POST",
        body: data, // { registrationToken, firstName, lastName, password, confirmPassword, ... }
      }),
      invalidatesTags: ["User"],
    }),

    // 2️⃣ VERIFY OTP
    verifyOtp: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/verify-otp",
        method: "POST",
        body: data,
      }),
    }),

    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["User"],
      keepUnusedDataFor: 300,
    }),

    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useStartEmailRegistrationMutation,
  useCompleteRegistrationMutation, // 👈 Ye add karo
  useVerifyOtpMutation,
  useGetMeQuery,
  useLoginMutation,
} = authApi;
