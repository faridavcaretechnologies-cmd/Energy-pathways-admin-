import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import Layout from "../../components/Layout";
const Dashboard = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const onSubmit = async (data) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    Swal.fire({ toast: true, position: "top-end", icon: "success", title: `${data.file[0].name} uploaded`, showConfirmButton: false, timer: 2000, timerProgressBar: true });
    reset();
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
