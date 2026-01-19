"use client";

import React, { useState } from "react";
import { Input, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useRouter } from "next/navigation";

const users = [
  { id: "1", name: "SuperAdmin", password: "123456" },
];

export default function Home() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    type: "success" | "error";
    message: string;
  }>({ open: false, type: "success", message: "" });

  const handleLogin = () => {
    const user = users.find(
      (u) => u.name === username && u.password === password
    );

    setSnackbar({
      open: true,
      type: user ? "success" : "error",
      message: user ? "Успешный вход! 🚀" : "Неверный логин или пароль 😢",
    });

    if (user) {
      // Сохраняем пользователя в localStorage
      localStorage.setItem("user", JSON.stringify(user));
      setTimeout(() => {
        router.push("/news"); // Переход на защищённую страницу
      }, 800);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
      <div className="flex flex-col w-[450px] p-[40px] gap-[32px] bg-white rounded-[28px] shadow-2xl">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-[30px] font-extrabold text-[#111827]">КАПИТАЛ-Т</h1>
          <p className="text-gray-500 text-sm mt-1">Войдите в вашу учетную запись</p>
        </div>

        <div className="flex flex-col gap-[20px]">
          <Input
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
          />

          <Input
            placeholder="Пароль"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            endAdornment={
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            }
          />
        </div>

        <Button
          variant="contained"
          size="large"
          onClick={handleLogin}
          className="bg-gradient-to-r from-[#FFA900] to-[#FF7A00]"
        >
          Войти
        </Button>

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
      </div>
    </div>
  );
}
