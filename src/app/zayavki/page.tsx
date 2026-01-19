"use client";

import { useEffect, useState } from "react";
import { Table, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined } from "@ant-design/icons";

type Item = {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  company: string;
  date: string;
};

export default function Page() {
  const [type, setType] = useState<"vacancies" | "partnership">("vacancies");
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  }, [type]);

  const columns: ColumnsType<Item> = [
    {
      title: "ФИО",
      dataIndex: "fullName",
      render: (text) => (
        <span className="font-semibold text-[#111827]">{text}</span>
      ),
    },
    { title: "Телефон", dataIndex: "phone" },
    { title: "Email", dataIndex: "email" },
    { title: "Компания", dataIndex: "company" },
    {
      title: "Дата",
      dataIndex: "date",
      render: (date) => (
        <span className="text-gray-500">{date}</span>
      ),
    },
    {
      title: "Файл",
      align: "center",
      render: () => (
        <Button
          shape="circle"
          icon={<DownloadOutlined />}
          className="
            bg-[#FFA900]
            border-none
            text-white
            hover:bg-[#FF8C00]
          "
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen  p-[40px]">
      <div className="flex items-center justify-between mb-[32px]">
        <div>
          <h1 className="text-[40px] font-extrabold text-white">
            Заявки
          </h1>
          <p className="text-gray-400 mt-1">
            Управление входящими заявками
          </p>
        </div>

        <div className="flex bg-[#1E293B] rounded-full p-[6px]">
          <button
            onClick={() => setType("partnership")}
            className={`px-[20px] py-[10px] rounded-full font-semibold transition ${
              type === "partnership"
                ? "bg-[#FFA900] text-black"
                : "text-gray-400"
            }`}
          >
            Партнёрство
          </button>

          <button
            onClick={() => setType("vacancies")}
            className={`px-[20px] py-[10px] rounded-full font-semibold transition ${
              type === "vacancies"
                ? "bg-[#FFA900] text-black"
                : "text-gray-400"
            }`}
          >
            Вакансии
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] p-[28px] shadow-2xl">
        <Table
          columns={columns}
          dataSource={data.map((item) => ({
            ...item,
            key: item.id,
          }))}
          loading={loading}
          pagination={{
            pageSize: 6,
            showSizeChanger: false,
          }}
          className="custom-admin-table"
        />
      </div>
    </div>
  );
}
