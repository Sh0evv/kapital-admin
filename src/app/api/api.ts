import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface IVacancy {
  id: number;
  title: string;
  city: string;
  experience: string;
  desc: string;
}

export interface INews {
  id: number;
  title: string;
  desc: string;
  date: string;
  status: boolean;
  img: string;
}

type CreateNewsDto = Omit<INews, "id">;
type UpdateNewsDto = Partial<CreateNewsDto>;

type CreateVacancyDto = Omit<IVacancy, "id">;
type UpdateVacancyDto = Partial<CreateVacancyDto>;

export const newsApi = createApi({
  reducerPath: "newsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001/" }),
  tagTypes: ["News", "Vacancies"],
  endpoints: (builder) => ({
    
    getNews: builder.query<INews[], void>({
      query: () => "news",
      providesTags: ["News"],
    }),
    addNews: builder.mutation<INews, CreateNewsDto>({
      query: (body) => ({ url: "news", method: "POST", body }),
      invalidatesTags: ["News"],
    }),
    editNews: builder.mutation<INews, { id: number; body: UpdateNewsDto }>({
      query: ({ id, body }) => ({ url: `news/${id}`, method: "PUT", body }),
      invalidatesTags: ["News"],
    }),
    deleteNews: builder.mutation<void, number>({
      query: (id) => ({ url: `news/${id}`, method: "DELETE" }),
      invalidatesTags: ["News"],
    }),

    getVacancies: builder.query<IVacancy[], void>({
      query: () => "vacancies",
      providesTags: ["Vacancies"],
    }),
    addVacancies: builder.mutation<IVacancy, CreateVacancyDto>({
      query: (body) => ({ url: "vacancies", method: "POST", body }),
      invalidatesTags: ["Vacancies"],
    }),
    editVacancies: builder.mutation<IVacancy, { id: number; body: UpdateVacancyDto }>({
      query: ({ id, body }) => ({ url: `vacancies/${id}`, method: "PUT", body }),
      invalidatesTags: ["Vacancies"],
    }),
    deleteVacancies: builder.mutation<void, number>({
      query: (id) => ({ url: `vacancies/${id}`, method: "DELETE" }),
      invalidatesTags: ["Vacancies"],
    }),
  }),
});

export const {
  useGetNewsQuery,
  useAddNewsMutation,
  useEditNewsMutation,
  useDeleteNewsMutation,
  useGetVacanciesQuery,
  useAddVacanciesMutation,
  useEditVacanciesMutation,
  useDeleteVacanciesMutation,
} = newsApi;
