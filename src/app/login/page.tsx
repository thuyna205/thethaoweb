"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
const motionImport = motion;
import { Lock, Mail, User, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isLoading, user } = useAuth();
  
  // Tabs State (login vs signup)
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");

  // Form Fields State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authFailed, setAuthFailed] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);

  // Validate Email Regex
  const validateEmail = (val: string) => {
    return /\S+@\S+\.\S+/.test(val);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setAuthFailed(false);
    setAuthSuccess(false);

    const newErrors: Record<string, string> = {};
    
    if (activeTab === "signup" && !name) {
      newErrors.name = "Vui lòng nhập tên tài khoản.";
    }
    if (!email) {
      newErrors.email = "Vui lòng nhập email.";
    } else if (!validateEmail(email)) {
      newErrors.email = "Định dạng email không hợp lệ.";
    }
    if (!password) {
      newErrors.password = "Vui lòng nhập mật khẩu.";
    } else if (password.length < 4) {
      newErrors.password = "Mật khẩu tối thiểu cần 4 ký tự.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (activeTab === "login") {
      const success = await login(email, password);
      if (success) {
        setAuthSuccess(true);
        setTimeout(() => {
          router.push("/");
        }, 1500);
      } else {
        setAuthFailed(true);
      }
    } else {
      const success = await register(name, email, password);
      if (success) {
        setAuthSuccess(true);
        setTimeout(() => {
          router.push("/");
        }, 1500);
      } else {
        setAuthFailed(true);
      }
    }
  };

  return (
    <div className="bg-brand-black text-white min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Graphic blur highlights */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 w-80 h-80 rounded-full bg-brand-red/5 blur-3xl pointer-events-none" />

      {/* Main Login Card panel container */}
      <motionImport.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        className="w-full max-w-md bg-brand-black-light border border-brand-border p-8 sm:p-10 shadow-2xl relative z-10"
      >
        
        {/* Header Tab Sliders */}
        <div className="flex border-b border-brand-border/60 pb-6 mb-8 relative">
          <button
            onClick={() => {
              setActiveTab("login");
              setErrors({});
              setAuthFailed(false);
            }}
            className={`flex-1 text-center text-xs font-black uppercase tracking-widest cursor-pointer pb-2 transition-colors relative ${
              activeTab === "login" ? "text-brand-red" : "text-brand-gray hover:text-white"
            }`}
          >
            ĐĂNG NHẬP
            {activeTab === "login" && (
              <motionImport.span
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
          
          <button
            onClick={() => {
              setActiveTab("signup");
              setErrors({});
              setAuthFailed(false);
            }}
            className={`flex-1 text-center text-xs font-black uppercase tracking-widest cursor-pointer pb-2 transition-colors relative ${
              activeTab === "signup" ? "text-brand-red" : "text-brand-gray hover:text-white"
            }`}
          >
            ĐĂNG KÝ
            {activeTab === "signup" && (
              <motionImport.span
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        </div>

        {/* Dynamic response alerts */}
        <AnimatePresence mode="wait">
          {authSuccess && (
            <motionImport.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-xs font-bold uppercase tracking-wider text-green-400 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 shrink-0 animate-bounce" />
              <span>XÁC THỰC THÀNH CÔNG! ĐANG CHUYỂN TRANG...</span>
            </motionImport.div>
          )}

          {authFailed && (
            <motionImport.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-red-600/10 border border-red-600/20 text-xs font-bold uppercase tracking-wider text-red-500"
            >
              LỖI XÁC THỰC: THÔNG TIN KHÔNG KHỚP.
            </motionImport.div>
          )}
        </AnimatePresence>

        {/* Form Body */}
        <form onSubmit={handleFormSubmit} className="space-y-5">
          <AnimatePresence mode="popLayout">
            {activeTab === "signup" && (
              <motionImport.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <Input
                  label="Họ và tên *"
                  id="name"
                  placeholder="NGUYỄN VĂN APEX"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  error={errors.name}
                />
              </motionImport.div>
            )}
          </AnimatePresence>

          <Input
            label="Địa chỉ Email *"
            id="email"
            type="email"
            placeholder="BRAND@APEX.COM"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <Input
            label="Mật khẩu *"
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          {activeTab === "login" && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                className="text-[10px] font-bold text-brand-gray hover:text-white uppercase tracking-widest transition-colors outline-none cursor-pointer"
              >
                Quên mật khẩu?
              </button>
            </div>
          )}

          <Button
            type="submit"
            isLoading={isLoading}
            variant="primary"
            size="lg"
            className="w-full py-4 text-xs tracking-widest mt-6"
          >
            {activeTab === "login" ? "ĐĂNG NHẬP" : "TẠO TÀI KHOẢN MỚI"}
          </Button>
        </form>

        {/* Fast Mock info indicator */}
        <div className="mt-8 border-t border-brand-border/40 pt-6 text-center text-[10px] font-bold uppercase tracking-wider text-brand-gray leading-relaxed">
          <p>Mẹo thử nhanh: Sử dụng bất kỳ email nào và nhập mật khẩu lớn hơn 4 ký tự để hoàn thành xác thực.</p>
        </div>

      </motionImport.div>
    </div>
  );
}
