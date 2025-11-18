import React, { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { AuthContext } from "../Context/AuthContext";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const [show, setShow] = useState(false);
  const { userSignUp, setUser, googleSign } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const wantGo = location.state?.wantGo?.pathname || "/";

  const handleRegister = e => {
    e.preventDefault();
    const name = e.target.name?.value;
    const photo = e.target.photo?.value;
    const email = e.target.email?.value;
    const password = e.target.password?.value;


    if (password.length < 6) {
      toast.error("Password must be at least 6 characters or long");
      return;
    } else if (!/[A-Z]/.test(password)) {
      toast.error("Your password is too weak, include at least 1 uppercase");
      return;
    } else if (!/[a-z]/.test(password)) {
      toast.error("Your password is too weak, include at least 1 lowercase");
      return;
    } else if (!/[0-9]/.test(password)) {
      toast.error(
        "Your password is too weak, Password must contain at least one number"
      );
      return;
    }

    userSignUp(email, password)
      .then(res => {
        const createUser = res.user;

        updateProfile(createUser, { displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...createUser, displayName: name, photoURL: photo });
            toast.success("Sign in Successfully");
            navigate(wantGo, { replace: true });
            e.target.reset();
          })
          .catch(err => {
            console.log(err);
            console.log(err);
            toast.error("Profile Update failed");
          });
      })
      .catch(err => {
        toast.error(err.code);
      });
  };

  const handleGoogleSignin = () => {
    googleSign()
      .then(result => {
        const loggedUser = result.user;
        setUser(loggedUser);
        toast.success(`Welcome ${loggedUser.displayName}! 🌿`);
        navigate(wantGo, { replace: true });
      })
      .catch(error => {
        console.error(error);
        toast.error("Google sign-in failed!");
      });
  };
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 bg-[url('https://images.unsplash.com/photo-1622763846204-5d0bf5031e06?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGluZG9vciUyMHBsYW50c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500')] bg-cover bg-center hidden lg:block"></div>

        <div className="lg:w-1/2 p-10">
          <h2 className="text-4xl font-bold text-[#2f6658] mb-6 text-center lg:text-left">
            Welcome to GreenNest!
          </h2>
          <p className="text-gray-600 mb-8 text-center lg:text-left">
            Join our community of plant lovers. Create your account and grow
            with us!
          </p>

          <form
            onSubmit={handleRegister}
            className="space-y-4">
            {/* name */}
            <div>
              <label className="label font-semibold">Name</label>
              <input
                type="text"
                placeholder="Enter Your Name"
                className="input input-bordered w-full"
                name="name"
              />
            </div>
            {/* Photo Url */}
            <div>
              <label className="label font-semibold">Photo-URL</label>
              <input
                type="text"
                placeholder="Enter Your Photo Url"
                name="photo"
                className="input input-bordered w-full"
              />
            </div>
            {/* email */}
            <div>
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                placeholder="Enter Your Email"
                name="email"
                className="input input-bordered w-full"
                required
              />
            </div>
            {/* password */}
            <div className="relative">
              <label className="label font-semibold">Password</label>
              <input
                type={show ? "text" : "password"}
                placeholder="Enter Your Password"
                name="password"
                className="input input-bordered w-full"
              />
              <span
                onClick={() => setShow(!show)}
                className="absolute bottom-3 right-6 cursor-pointer z-50">
                {!show ? <FaRegEye /> : <FaRegEyeSlash />}
              </span>
            </div>

            <button
              type="submit"
              className="btn w-full bg-[#2f6658] text-white hover:bg-[#255144] transition-colors mt-2">
              Register
            </button>
          </form>

          <div className="divider my-6">OR</div>

          <button
            onClick={handleGoogleSignin}
            className="btn w-full border border-gray-300 hover:bg-gray-100 flex items-center justify-center gap-3">
            <FcGoogle className="text-2xl" />
            Sign in with Google
          </button>

          <p className="mt-6 text-center text-gray-500 flex justify-center items-center gap-3">
            Already have an account?
            <Link
              to={"/login"}
              className="text-[#2f6658] font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
