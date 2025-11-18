import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Please login to view your profile.</p>
      </div>
    );
  }

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ displayName: name, photoURL: photo });
      toast.success("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Profile update failed!");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-6 text-[#2f6658]">My Profile</h1>

      <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
        <img
          src={user.photoURL || ""}
          alt={user.displayName || "User"}
          className="w-40 h-40 rounded-full object-cover border-2 border-[#2f6658]"
        />
        <div className="flex-1">
          <p className="text-lg mb-2"><strong>Name:</strong> {user.displayName || "N/A"}</p>
          <p className="text-lg mb-2"><strong>Email:</strong> {user.email}</p>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="label font-semibold">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input input-bordered w-full"
          />
        </div>
        <div>
          <label className="label font-semibold">Photo URL</label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            className="input input-bordered w-full"
          />
        </div>
        <button
          type="submit"
          className={`btn w-full bg-[#2f6658] text-white hover:bg-[#255144] mt-2 ${loading ? "loading" : ""}`}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
