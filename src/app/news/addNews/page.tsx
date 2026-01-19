"use client";

import { Input, DatePicker } from "antd";
import type { DatePickerProps } from "antd";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useAddNewsMutation } from "../../api/api";

type FormValues = {
  title: string;
  desc: string;
  date: string;
};

const AddNews = () => {
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null);
  const [addNews, { isLoading }] = useAddNewsMutation();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    type: "success" | "error";
    message: string;
  }>({ open: false, type: "success", message: "" });

  const { register, handleSubmit, setValue, reset } = useForm<FormValues>();

  const onDateChange: DatePickerProps["onChange"] = (_, dateString) => {
    setValue("date", dateString);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setPhoto(e.target.files[0]);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      await addNews({
        title: data.title,
        desc: data.desc,
        date: data.date || dayjs().format("DD.MM.YYYY"),
        status: true,
        img: photo ? photo.name : "",
      }).unwrap();

      setSnackbar({ open: true, type: "success", message: "Новость добавлена!" });
      reset();
      setPhoto(null);

      setTimeout(() => router.push("/news"), 800);
    } catch (err) {
      setSnackbar({ open: true, type: "error", message: "Ошибка при добавлении!" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-[120px]">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
          w-[900px] bg-white rounded-[40px] p-[48px]
          flex flex-col gap-[40px] shadow-2xl
        "
      >
        <div className="flex items-center justify-between">
          <div
            onClick={() => router.back()}
            className="flex items-center gap-[14px] cursor-pointer"
          >
            <ArrowLeft className="text-[#FFA900] w-[34px] h-[34px]" />
            <h1 className="text-[38px] font-extrabold text-[#111827]">Новая новость</h1>
          </div>

          <span className="px-[18px] py-[6px] rounded-full bg-[#FFF4DB] text-[#FFA900] font-semibold">
            ADMIN
          </span>
        </div>

        <div className="grid grid-cols-2 gap-[28px]">
          <Input
            placeholder="Заголовок новости"
            {...register("title", { required: true })}
            className="
              col-span-2 h-[64px] rounded-[18px]
              bg-gray-100 border-none text-lg px-4
            "
          />

          <DatePicker
            onChange={onDateChange}
            className="
              h-[64px] rounded-[18px] bg-gray-100 border-none
              text-lg w-full px-4
            "
            placeholder="Дата публикации"
          />

          <Input.TextArea
            placeholder="Описание новости"
            {...register("desc", { required: true })}
            rows={6}
            className="
              col-span-2 rounded-[18px] bg-gray-100
              border-none text-base px-4 py-2
            "
          />
        </div>

        <div
          onClick={() => document.getElementById("fileInput")?.click()}
          className="
            h-[300px] rounded-[32px] border-2 border-dashed border-[#FFA900]
            bg-[#FFFBF2] flex flex-col items-center justify-center
            gap-[18px] cursor-pointer hover:scale-[1.01] transition
          "
        >
          <ImagePlus className="w-[60px] h-[60px] text-[#FFA900]" />

          <div className="text-center">
            <h2 className="text-[26px] font-extrabold text-[#111827]">Загрузить изображение</h2>
            <p className="text-gray-500">PNG / JPG • до 5MB</p>

            {photo && <p className="mt-2 text-green-600 font-semibold">{photo.name}</p>}
          </div>

          <input
            id="fileInput"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>

        <div className="flex gap-[20px]">
          <button
            type="submit"
            disabled={isLoading}
            className="
              flex-1 h-[64px] rounded-[32px] text-white text-lg font-bold
              bg-gradient-to-r from-[#FFA900] to-[#FF7A00] hover:opacity-90 transition
            "
          >
            Опубликовать
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="
              flex-1 h-[64px] rounded-[32px] text-[#FFA900] text-lg font-bold
              border-2 border-[#FFA900] hover:bg-[#FFF4DB] transition
            "
          >
            Отмена
          </button>
        </div>

        {/* Snackbar уведомления */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={2500}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity={snackbar.type} sx={{ width: "100%" }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </form>
    </div>
  );
};

export default AddNews;
