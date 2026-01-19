"use client";

import { Input, DatePicker } from "antd";
import type { DatePickerProps } from "antd";
import { CircleChevronLeft, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const AddVacancies = () => {
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null);

  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-[28px] px-[100px]">
      <div
        className="flex items-center gap-[28px] cursor-pointer ml-[-210px]"
        onClick={() => router.back()}
      >
        <CircleChevronLeft className="text-[#FFA900] w-[40px] h-[40px]" />
        <h1 className="text-[36px] font-[700] text-[#111827]">Добавить вакансию</h1>
      </div>

      <div className="flex flex-col gap-[28px] w-[600px]">
        <Input
          placeholder="Название"
          className="w-[600px] h-[54px]"
        />

        <Input
          placeholder="Опыт работы"
          className="w-[600px] h-[54px]"
        />

        <Input
          placeholder="Город"
          className="w-[600px] h-[54px]"
        />
        
        <DatePicker
          onChange={onChange}
          className="w-[600px]"
          placeholder="Выберите дату"
        />

        <Input.TextArea
          placeholder="Краткое описание"
          className="w-[600px] h-[104px]"
        />

      </div>

      <div className="flex items-center gap-[16px]">
        <button
          className="w-[292px] h-[52px] bg-[#FFA900] text-[16px] rounded-[28px] font-semibold text-white"
        >
          Сохранить
        </button>

        <button
          onClick={() => router.back()}
          className="w-[292px] h-[52px] border-[#FFA900] border-[1px] rounded-[28px] text-[#FFA900] text-[16px] font-semibold"
        >
          Отмена
        </button>
      </div>
    </div>
  );
};

export default AddVacancies;