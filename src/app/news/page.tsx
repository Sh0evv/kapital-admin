"use client";

import { EyeOff, SquarePen, Trash } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  useGetNewsQuery,
  useDeleteNewsMutation,
  useEditNewsMutation,
} from "../api/api";

const News = () => {
  const { data = [], isLoading, isError } = useGetNewsQuery();
  const [deleteNews] = useDeleteNewsMutation();
  const [editNews] = useEditNewsMutation();

  if (isLoading) return <p className="p-10">Loading...</p>;
  if (isError) return <p className="p-10">Error</p>;

  const toggleStatus = async (id: number, status: boolean) => {
    await editNews({
      id,
      body: { status: !status },
    }).unwrap();
  };

  // ❌ без if и без confirm
  const handleDelete = async (id: number) => {
    await deleteNews(id).unwrap();
  };

  return (
    <div className="flex flex-col gap-[28px] pt-[28px] pb-[28px] pl-[100px] pr-[28px]">
      {/* Header */}
      <div className="flex items-center justify-between w-[1240px]">
        <h1 className="text-[36px] font-bold text-[#111827]">Новости</h1>

        <Link href="/news/addNews">
          <button className="w-[150px] h-[52px] bg-[#FFA900] text-white font-semibold rounded-[100px] hover:opacity-90 transition">
            Добавить
          </button>
        </Link>
      </div>

      <div className="w-[120px] h-[4px] bg-[#FFA900] rounded-full" />

      {/* Cards */}
      <div className="flex gap-[28px] flex-wrap">
        {data.map((item) => (
          <div
            key={item.id}
            className="
              w-[395px] h-[430px]
              bg-white
              rounded-[28px]
              border border-[#E5E7EB]
              overflow-hidden
              transition
              hover:shadow-xl
              hover:-translate-y-1
            "
          >
            {/* Image */}
            <div className="relative">
              <img
                src={item.img || "/img.jpg"}
                alt={item.title}
                className="w-full h-[250px] object-cover"
              />

              {!item.status && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-semibold">
                  Скрыто
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-[16px] flex flex-col gap-[14px]">
              <div>
                <h1 className="font-bold text-[20px] text-[#111827] line-clamp-1">
                  {item.title}
                </h1>
                <p className="text-[14px] text-[#4B5563] line-clamp-2">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#FFA900] font-semibold cursor-pointer">
                  Подробнее
                </span>

                <div className="flex items-center gap-[10px]">
                  {/* Delete */}
                  <Trash
                    onClick={() => handleDelete(item.id)}
                    className="w-[20px] h-[20px] cursor-pointer text-gray-400 hover:text-red-500 transition"
                  />

                  {/* Edit */}
                  <Link href={`/news/edit/${item.id}`}>
                    <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#FFE6B6] hover:bg-[#FFF4DB] transition">
                      <SquarePen className="w-[20px] h-[20px] text-[#FFA900]" />
                    </div>
                  </Link>

                  {/* Status */}
                  <div
                    onClick={() => toggleStatus(item.id, item.status)}
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#FFE6B6] cursor-pointer hover:bg-[#FFF4DB] transition"
                  >
                    <EyeOff
                      className={`w-[20px] h-[20px] ${
                        item.status ? "text-[#FFA900]" : "text-gray-400"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
