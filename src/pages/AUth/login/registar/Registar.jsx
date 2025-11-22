import React from "react";
import { useForm } from "react-hook-form";
import UseAuth from "../../../../hook/UseAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../../socialLogin/SocialLogin";
import axios from "axios";

const Registar = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { registarUser, updateUserprofile } = UseAuth();
  const navigate = useNavigate()
 const location = useLocation()
 console.log("in regstar",location);

  const handleregistration = (data) => {
    console.log("after register ", data.image[0]);
    const profileimg = data.image[0];

    registarUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        // 1 store the img in from data
        const formdata = new FormData();
        formdata.append("image", profileimg);
        // 2 sent the  photo to store  and get the url
        const Image_API_URL = `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_img_host_KEY
        }`;
        axios.post(Image_API_URL, formdata).then((res) => {
          console.log("after image upload", res.data.data.url);

          //  3 update user profile  to  fribase
          const userprofile = {
            displayName: data.name,
            photoURL: res.data.data.url,
          };
          updateUserprofile(userprofile)
            .then(() => {
              console.log("user profile updated done");
              navigate (location.state || "/")
            })
            .catch((error) => console.log(error));
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex flex-col items-center mx-auto justify-center min-h-screen">
      <h3 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Welcome to Zap Shift
      </h3>
      <p className="text-center text-gray-600">Please Register</p>

      <form className="card-body" onSubmit={handleSubmit(handleregistration)}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-80 border p-6 shadow-lg">
          {/* name*/}
          <label className="label mt-2">Name</label>
          <input
            type="Name"
            {...register("Name", { required: true })}
            className="input input-bordered w-full"
            placeholder=" Enter your name"
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">name is required.</p>
          )}

          {/* Image Field */}
          <label className="label mt-2">Photo</label>
          <input
            type="file"
            {...register("image", { required: true })}
            className="file-input w-full"
          />
          {errors.image?.type === "required" && (
            <p className="text-red-500">Photo is required.</p>
          )}

          {/* Email */}
          <label className="label mt-2">Email</label>
          <input
            type="email"
            {...register("email", { required: true })}
            className="input input-bordered w-full"
            placeholder="Email"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required.</p>
          )}

          {/* Password */}
          <label className="label mt-4">Password</label>
          <input
            type="password"
            {...register("password", {
              required: true,
              minLength: 6,
              pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).+$/,
            })}
            className="input input-bordered w-full"
            placeholder="Password"
          />

          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required.</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">Password must be 6 characters.</p>
          )}
          {errors.password?.type === "pattern" && (
            <p className="text-red-500">
              Password must contain at least 1 uppercase letter.
            </p>
          )}

          {/* Forgot Password */}
          <div className="link link-hover mt-2">Forgot password?</div>

          {/* Register Button */}
          <button type="submit" className="btn btn-neutral w-full mt-4">
            Register
          </button>

          <p className="mt-2">
            Already have an account?{" "}
            <Link 
            state={location.state}
            className="text-red-500 underline" to="/login">
              Login
            </Link>
          </p>

          <SocialLogin />
        </fieldset>
      </form>
    </div>
  );
};

export default Registar;
