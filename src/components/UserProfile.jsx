import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";
import profileIcon from "../assets/profile icon.png";

const UserProfile = () => {
  const { user } = useContext(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editData, setEditData] = useState({
    name: user?.displayName || "",
    image: user?.photoURL || "",
  });

  useEffect(() => {
    if (user) {
      setEditData({
        name: user.displayName || "",
        image: user.photoURL || "",
      });
    }
  }, [user]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleSave = async () => {
    try {
      await updateProfile(user, {
        displayName: editData.name,
        photoURL: editData.image,
      });
      setIsModalOpen(false);
      window.location.reload();
    } catch (error) {
      console.error("Profile update failed:", error);
    }
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-96 text-center">
        <img
          src={user?.photoURL || profileIcon}
          alt={user?.displayName}
          className="w-28 h-28 mx-auto rounded-full object-cover"
        />
        <h2 className="text-xl font-semibold mt-3">{user?.displayName}</h2>
        <p className="text-gray-500 text-sm">{user?.email}</p>

        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-5 px-5 py-2  bg-[#7200d6] text-white rounded-lg hover:bg-[#3c016e] transition"
        >
          Edit Profile
        </button>

        {isModalOpen && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-xl shadow-lg w-80 relative">
              <h3 className="text-lg font-semibold mb-4 text-center">
                Edit Profile
              </h3>

              <label className="block text-left text-sm mb-1 font-medium">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleEditChange}
                className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-blue-500"
              />

              <label className="block text-left text-sm mb-1 font-medium">
                Image URL
              </label>
              <input
                type="text"
                name="image"
                value={editData.image}
                onChange={handleEditChange}
                className="w-full border rounded-lg px-3 py-2 mb-5 focus:outline-blue-500"
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-[#7200d6] text-white rounded-lg hover:bg-[#3c016e]"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
