import React, { useContext, useRef, useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";
import SimpleLoading from "./SimpleLoading";

const Login = () => {
  const [show, setShow] = useState(false);
  const { userSignin, setUser, googleSign, resetPassword, inputLoading } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const emailRef = useRef();

  const wantGo = location.state?.wantGo?.pathname || "/";



  const handleLogin = e => {
    e.preventDefault();

    const email = e.target.email?.value;
    const password = e.target.password?.value;

    console.log({ email, password });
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

    userSignin(email, password)
      .then(res => {
        const loggedUser = res.user;
        setUser(loggedUser);
        toast.success(`Wellcome back ${loggedUser.displayName}`);
        navigate(wantGo, { replace: true });
        e.target.reset()
      })
      .catch(err => {
        console.error(err.code);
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

  const handleForgetPassword = () => {
    const email = emailRef.current.value; // get value from input
    if (!email) {
      toast.error("Please enter your email in the email field first");
      return;
    }
    resetPassword(email)
      .then(() => toast.success("Check Your Inbox!"))
      .catch(error => toast.error(error.code));
  };
  if (inputLoading) return <SimpleLoading/>;
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center hidden lg:block"></div>

        <div className="lg:w-1/2 p-10">
          <h2 className="text-4xl font-bold text-[#2f6658] mb-6 text-center lg:text-left">
            Welcome to GreenNest!
          </h2>
          <p className="text-gray-600 mb-8 text-center lg:text-left">
            Join our community of plant lovers. Create your account and grow
            with us!
          </p>

          <form
            onSubmit={handleLogin}
            className="space-y-4">
            {/* email */}
            <div>
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                ref={emailRef}
                placeholder="Enter Your Email"
                name="email"
                className="input input-bordered w-full"
                required
              />
            </div>
            {/* pasword */}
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
              Sign in
            </button>
          </form>

          <div className="divider my-6">OR</div>

          <button
            onClick={handleGoogleSignin}
            className="btn w-full border border-gray-300 hover:bg-gray-100 flex items-center justify-center gap-3">
            <FcGoogle className="text-2xl" />
            Sign in with Google
          </button>
          <p
            onClick={handleForgetPassword}
            className="text-[#2f6658 hover:underline cursor-pointer ]">
            Forget Password?
          </p>

          <p className="mt-6 text-gray-500 flex justify-center items-center gap-3">
            Create a New Account
            <Link
              to={"/register"}
              className="text-[#2f6658] font-semibold hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
