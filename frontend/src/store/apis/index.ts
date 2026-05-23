import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const privateBaseApi = createApi({
  reducerPath: "privateBaseApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  endpoints: () => ({}),
});

export const publicBaseApi = createApi({
  reducerPath: "publicBaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com/",
  }),
  endpoints: () => ({}),
  tagTypes: ["Posts"],
});
