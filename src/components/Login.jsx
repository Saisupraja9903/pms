import { useState } from "react";
import axios from "axios";


export default function AuthPage() {
      // LOGIN / REGISTER TOGGLE
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);


 const [form, setForm] = useState({
  email: "",
  password: "",
  username: "",
  phone: "",
  confirmPassword: "",
  role: "patient", // DEFAULT ROLE
});


  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!isLogin && form.password !== form.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  const url = isLogin
    ? "http://localhost:4000/auth/login"
    : "http://localhost:4000/auth/register";

  axios
    .post(url, form)
    .then((res) => {
  alert(isLogin ? "Login Successful" : "Registration Successful");

  // Save token
  if (res.data.token) {
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role); // ✅ ADD THIS
  }

  // Redirect to dashboard
  window.location.href = "/";
})

    .catch((err) => {
      console.log("AUTH ERROR:", err.response?.data);

      alert(err.response?.data?.message || "Server Error");
    });
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef3ff]">
      <div className="bg-white w-[430px] p-10 rounded-3xl shadow-[0_5px_25px_rgba(0,0,0,0.1)]">

        {/* LOGO */}
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-blue-100 rounded-2xl">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12h3l2 5 4-14 3 9h4" />
              <circle cx="19" cy="12" r="2" />
            </svg>
          </div>
        </div>

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-center mb-1 text-gray-900">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="text-center text-gray-500 text-sm mb-8">
          {isLogin ? "Sign in to your account" : "Fill the details to register"}
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* REGISTER EXTRA FIELDS */}
          {!isLogin && (
            <>
              <div className="text-left">
                <label className="text-sm font-medium">Username</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Your full name"
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-xl bg-gray-50 focus:outline-blue-500"
                  required
                />
              </div>

              <div className="text-left">
                <label className="text-sm font-medium">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="9876543210"
                  onChange={handleChange}
                  className="w-full mt-1 p-3 border rounded-xl bg-gray-50 focus:outline-blue-500"
                  required
                />
              </div>
            </>
          )}
           {/* ADD THIS ROLE FIELD BELOW PHONE NUMBER */}
    <div className="text-left">
      <label className="text-sm font-medium">Role</label>
      <select
        name="role"
        onChange={handleChange}
        className="w-full mt-1 p-3 border rounded-xl bg-gray-50 focus:outline-blue-500"
      >
        <option value="patient">Patient</option>
        <option value="admin">Admin</option>
      </select>
    </div>


          {/* EMAIL FIELD */}
          <div className="text-left">
            <label className="text-sm font-medium">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="your.email@example.com"
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl bg-gray-50 focus:outline-blue-500"
              required
            />
          </div>

          {/* PASSWORD FIELD */}
         <div className="text-left relative">
  <label className="text-sm font-medium">Password</label>
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Enter your password"
    onChange={handleChange}
    className="w-full mt-1 p-3 pr-12 border rounded-xl bg-gray-50 focus:outline-blue-500"
    required
  />

  {/* Eye Icon */}
  <span
    className="absolute right-4 top-11 cursor-pointer text-gray-500"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "👁️" : "👁️‍🗨️"}
  </span>
</div>


          {/* CONFIRM PASSWORD ONLY FOR REGISTER */}
          {!isLogin && (
  <div className="text-left relative">
    <label className="text-sm font-medium">Confirm Password</label>
    <input
      type={showConfirmPassword ? "text" : "password"}
      name="confirmPassword"
      placeholder="Confirm your password"
      onChange={handleChange}
      className="w-full mt-1 p-3 pr-12 border rounded-xl bg-gray-50 focus:outline-blue-500"
      required
    />

    {/* Eye Icon */}
    <span
      className="absolute right-4 top-11 cursor-pointer text-gray-500"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    >
      {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
    </span>
  </div>
)}


          {/* BUTTON */}
          <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[16px] font-semibold transition">
            {isLogin ? "Sign In" : "Register"}
          </button>
        </form>

        {/* SWITCH TEXT */}
        <p className="mt-6 text-sm text-center text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 font-medium"
          >
            {isLogin ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
