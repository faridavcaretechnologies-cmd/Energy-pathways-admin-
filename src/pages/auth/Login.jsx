import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Swal from "sweetalert2";
const toast = (icon, title, text, timer) =>
  Swal.fire({ toast: true, position: "top-end", icon, title, text, showConfirmButton: false, timer, timerProgressBar: true });
const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: data.username, password: data.password }),
      });
      const result = await response.json().catch(() => ({}));
      const token = result.token || result.accessToken || (result.data && result.data.token);
      if (!response.ok || result.error || result.success === false || !token) {
        throw new Error(result.messages || result.message || "Invalid username or password");
      }
      localStorage.setItem("adminToken", token);
      setLoading(false);
      toast("success", result.messages || "Login successful", "", 1500);
      setTimeout(() => navigate("/admin/dashboard"), 1500);
    } catch (error) {
      setLoading(false);
      toast("error", "Login failed", error.message || "Something went wrong. Please try again.", 2500);
    }
  };
  return (
    <div className="lg:p-10 h-screen w-full">
      <div className="lg:p-0 p-5 h-full flex items-center justify-center">
        <div className="grid grid-cols-12 w-full">
          <div className="lg:col-span-4 lg:block hidden"></div>
          <div className="lg:col-span-4 col-span-12">
            <div className="border-[1px] border-[#ECECEC] shadow-[0_1px_12px_0_#0000001F] lg:p-5 p-3 rounded-lg bg-white">
              <div className="lg:mb-5 mb-3">
                <img src="/images/logo.svg" alt="VCare Admin" className="lg:w-[200px] w-[150px]" />
              </div>
              <div className="lg:pb-7 pb-5">
                <h1 className="lg:text-[26px] text-[24px] font-semibold lg:mb-[3px] mb-[1px]">Welcome Back</h1>
                <p className="lg:text-[18px] text-[16px] text-[#808080]">Sign in to access your dashboard.</p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="lg:mb-10 mb-7 relative">
                  <p className="text-[#3A3A3A] lg:text-[14px] text-[12px] font-medium mb-1">Username</p>
                  <input
                    type="text"
                    className="lg:text-[14px] text-[12px] focus:outline-none text-[#909090] w-full lg:py-2 lg:px-4 py-2 px-3 rounded-md bg-[#F7F7F8] placeholder:text-[#667085]"
                    placeholder="Enter your username"
                    {...register("username", { required: "Username is required" })}
                  />
                  {errors.username && (
                    <p className="absolute lg:bottom-[-20px] bottom-[-15px] left-0 lg:text-[12px] text-[10px] text-[#dc3545]">{errors.username.message}</p>
                  )}
                </div>
                <div className="lg:mb-10 mb-7 relative">
                  <p className="text-[#3A3A3A] lg:text-[14px] text-[12px] font-medium mb-1">Password</p>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="lg:text-[14px] text-[12px] focus:outline-none text-[#909090] w-full lg:py-2 lg:px-4 py-2 px-3 rounded-md bg-[#F7F7F8] placeholder:text-[#667085] pr-10"
                    placeholder="Enter your password"
                    {...register("password", { required: "Password is required" })}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute top-[36px] right-4 text-[#909090] cursor-pointer">
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                  {errors.password && (
                    <p className="absolute lg:bottom-[-20px] bottom-[-15px] left-0 lg:text-[12px] text-[10px] text-[#dc3545]">{errors.password.message}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#324054] lg:py-3 py-2.5 text-center lg:text-[18px] text-[16px] font-semibold text-white rounded-lg w-full transition duration-400 hover:scale-[1.03] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Logging in...
                    </>
                  ) : (
                    "Log In"
                  )}
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-3 lg:block hidden"></div>
        </div>
      </div>
    </div>
  );
};
export default Login;
