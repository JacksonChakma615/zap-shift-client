import React from "react";
import { useForm } from "react-hook-form";
import UseAuth from "../../../hook/UseAuth";
import { Link, useNavigate } from "react-router";
import SocialLogin from "../socialLogin/SocialLogin";
import { useLocation } from "react-router";


const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { singUser } = UseAuth();
  const location =useLocation()
  const navigate = useNavigate()
  
  const handellogin = (data) => {
    console.log("Form Data:", data);
    singUser(data.email, data.password)
      .then((result) => console.log(result.user))
       navigate (location?.state || '/')
      .catch((error) => console.log(error));
  };

  return (
    <div className="flex flex-col items-center mx-auto  justify-center min-h-screen ">
      <h3 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Welcome Back
      </h3>
      <p className="text-center text-gray-600">Please login</p>

      <form className="card-body" onSubmit={handleSubmit(handellogin)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-80 border p-6 shadow-lg">
          {/* Email */}
          <label className="label mt-4">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input input-bordered w-full"
            placeholder="Enter your email"
          />

          {/* email errror */}

          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}

          {/* Password */}
          <label className="label mt-4">Password</label>
          <input
            type="password"
            {...register("password", { required: true, minLength: 6 })}
            className="input input-bordered w-full"
            placeholder="Enter your password"
          />

          {/* password error */}

          {errors.password?.type === "minLength" && (
            <p className="text-red-500">
              Password must be at least 6 characters.
            </p>
          )}

          {/* Forgot Password */}
          <div className="text-right mt-2">
            <a
              href="/forgot-password"
              className="link link-hover text-sm text-blue-500">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button className="btn btn-neutral  mt-4">Login</button>
          <p className="">
            new to zap shif{" "}
            <Link  state={location.state}
            className="text-red-500 underline" to="/registar">
              Registar
            </Link>
          </p>
          <SocialLogin></SocialLogin>
        </fieldset>
      </form>
    </div>
  );
};

export default Login;
