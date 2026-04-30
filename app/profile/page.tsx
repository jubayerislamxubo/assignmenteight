"use client";
import Link from "next/link";

export default function ProfilePage() {
  const user = {
    name: "John Doe",
    email: "johndoe@email.com",
    image: "https://i.pravatar.cc/150?img=3",
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">My Profile</h1>
      <div className="flex justify-center">
        <div className="card w-96 bg-base-100 shadow-xl">
          <div className="card-body items-center text-center">
            <div className="avatar mb-4">
              <div className="w-24 rounded-full ring ring-primary ring-offset-2">
                <img src={user.image} alt={user.name} />
              </div>
            </div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
            <div className="divider"></div>
            <div className="w-full text-left">
              <p className="mb-2"><span className="font-semibold">Name:</span> {user.name}</p>
              <p className="mb-2"><span className="font-semibold">Email:</span> {user.email}</p>
              <p className="mb-2"><span className="font-semibold">Member since:</span> 2024</p>
            </div>
            <Link href="/profile/update" className="btn btn-primary w-full mt-4">
              Update Information
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}