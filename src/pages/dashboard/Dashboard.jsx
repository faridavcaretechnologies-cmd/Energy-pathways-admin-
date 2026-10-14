import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Layout from "../../components/Layout";
import { clearSession, getToken } from "../../utils/auth";
const toast = (icon, title, text) =>
  Swal.fire({ toast: true, position: "top-end", icon, title, text, showConfirmButton: false, timer: 2500, timerProgressBar: true });
const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", data.file[0]);
      const response = await fetch("/api/dashboard/calculate", {
        method: "POST",
        headers: { Authorization: `Bearer ${getToken()}` },
        body: formData
      });
      const result = await response.json().catch(() => null);
      console.log("Calculate API status:", response.status);
      console.log("Calculate API response:", result);
      if (response.status === 401) {
        clearSession();
        navigate("/login", { replace: true });
        return;
      }
      if (!response.ok) throw new Error((result && (result.message || result.messages)) || `Request failed (HTTP ${response.status})`);
      toast("success", "File uploaded", "Check the console for the response");
      reset();
    } catch (error) {
      console.error("Calculate API error:", error);
      toast("error", "Upload failed", error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Layout>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-[520px] bg-white border-[1px] border-[#E5E7EB] rounded-xl p-5 lg:p-6">
        <div className="relative mb-9">
          <p className="text-[#3A3A3A] lg:text-[14px] text-[12px] font-medium mb-1">File</p>
          <input
            type="file"
            className="w-full p-[6px] bg-white border-[1px] border-[#D1D5DB] rounded-lg lg:text-[14px] text-[12px] file:mr-3 file:px-[14px] file:py-[6px] file:border-0 file:rounded-md file:bg-[#FDE9E8] file:text-[#E1251B] file:cursor-pointer"
            {...register("file", { validate: (files) => (files && files.length > 0) || "Please choose a file" })}
          />
          {errors.file && (
            <p className="absolute bottom-[-20px] left-0 lg:text-[12px] text-[10px] text-[#dc3545]">{errors.file.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full h-[42px] bg-[#324054] text-white rounded-lg font-medium lg:text-[14px] text-[12px] hover:bg-[#222d3c] disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {loading ? "Uploading..." : "Submit"}
        </button>
      </form>
    </Layout>
  );
};
export default Dashboard;