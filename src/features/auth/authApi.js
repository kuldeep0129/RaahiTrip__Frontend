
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
    headers.set("X-Requested-With", "XMLHttpRequest");

    return headers;
  },
});

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery,
  tagTypes: ["User"],

  endpoints: (builder) => ({

    // EMAIL REGISTRATION
    startEmailRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/start-email",
        method: "POST",
        body: data,
      }),
    }),

    verifyOtp: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/verify-otp",
        method: "POST",
        body: data,
      }),
    }),

    completeRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/complete",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // GOOGLE REGISTRATION
    startExternalRegistration: builder.mutation({
      query: (data) => ({
        url: "/Auth/register/start-external",
        method: "POST",
        body: data,
      }),
    }),

    // GOOGLE SIGN IN
    loginExternal: builder.mutation({
      query: (data) => ({
        url: "/Auth/login/external",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // EMAIL + PASSWORD SIGN IN
    login: builder.mutation({
      query: (credentials) => ({
        url: "/Auth/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["User"],
    }),

    // CURRENT USER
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

export const {
  useStartEmailRegistrationMutation,
  useVerifyOtpMutation,
  useCompleteRegistrationMutation,

  useStartExternalRegistrationMutation,
  useLoginExternalMutation,

  useLoginMutation,
  useGetMeQuery,
} = authApi;
