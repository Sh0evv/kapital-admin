"use client";

import { EyeOff, MapPin, SquarePen, Trash } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  useDeleteVacanciesMutation,
  useEditVacanciesMutation,
  useGetVacanciesQuery,
} from "../api/api";

const Vacancies = () => {
  const { data = [], isLoading, isError } = useGetVacanciesQuery();
  const [deleteVacancy] = useDeleteVacanciesMutation();
  const [editVacancy] = useEditVacanciesMutation();

  const handleDelete = async (id: number) => {
    await deleteVacancy(id).unwrap();
  };

  const toggleStatus = async (vac: typeof data[number]) => {
    await editVacancy({
      id: vac.id,
      body: { status: !vac.status },
    }).unwrap();
  };

  if (isLoading) return <p className="p-10">Загрузка...</p>;
  if (isError) return <p className="p-10">Ошибка загрузки</p>;

  return (
    <div className="min-h-screen  pt-[40px] pb-[40px] pl-[100px] pr-[40px]">
      <div className="flex items-center justify-between w-[1240px] mb-[32px]">
        <h1 className="text-[40px] font-extrabold ">
          Вакансии
        </h1>

        <Link href="/vacancies/addVacancies">
          <button className="w-[160px] h-[56px] rounded-full bg-gradient-to-r from-[#FFA900] to-[#FF7A00] text-white font-bold hover:opacity-90 transition">
            Добавить
          </button>
        </Link>
      </div>

      <div className="w-[140px] h-[5px] bg-[#FFA900] rounded-full mb-[40px]" />

      <div className="grid grid-cols-3 gap-[28px]">
        {data.map((vac) => (
          <div
            key={vac.id}
            className="bg-white rounded-[32px] p-[24px] flex flex-col gap-[18px] shadow-xl hover:-translate-y-1 hover:shadow-2xl transition"
          >
            <div className="flex items-center justify-between">
              <span className="px-[14px] py-[6px] rounded-[10px] bg-[#111827] text-white text-sm font-semibold">
                {vac.experience}
              </span>

              <div className="flex items-center gap-[6px] text-gray-400">
                <MapPin className="w-[16px] h-[16px]" />
                <span className="text-sm font-semibold">
                  {vac.city}
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-[26px] font-extrabold text-[#111827]">
                {vac.title}
              </h2>
              <p className="text-[15px] text-[#4B5563] mt-[4px] line-clamp-3">
                {vac.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-[6px]">
              <span className="text-[#FFA900] font-semibold cursor-pointer hover:underline">
                Подробнее
              </span>

              <div className="flex items-center gap-[10px]">
                <Trash
                  onClick={() => handleDelete(vac.id)}
                  className="w-[20px] h-[20px] cursor-pointer text-gray-400 hover:text-red-500 transition"
                />

                <Link href={`/vacancies/edit/${vac.id}`}>
                  <div className="w-[42px] h-[42px] rounded-full border border-[#FFE6B6] flex items-center justify-center hover:bg-[#FFF4DB] transition">
                    <SquarePen className="w-[20px] h-[20px] text-[#FFA900]" />
                  </div>
                </Link>

                <div
                  onClick={() => toggleStatus(vac)}
                  className="w-[42px] h-[42px] rounded-full border border-[#FFE6B6] flex items-center justify-center cursor-pointer hover:bg-[#FFF4DB] transition"
                >
                  <EyeOff
                    className={`w-[20px] h-[20px] ${
                      vac.status ? "text-[#FFA900]" : "text-gray-400"
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Vacancies;
