"use client";
import Link from "next/link";

export default function ProfilePage() {
  const user = {
    name: "Md Jubayer Islam",
    email: "mdjubayerislamjubo60@gmail.com",
    image: "https://scontent.fdac31-1.fna.fbcdn.net/v/t39.30808-6/646947870_122149833908726362_8750917456077791031_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHVHm9cbkJYLQ2Sp0U9rlnPT4WqcoSTBCVPhapyhJMEJdhTIEQ6WjKPDxWHBJTwRntu0jXmgFdV9zSjpWLTyq8U&_nc_ohc=4JiOh9Wfrq8Q7kNvwG7OkGp&_nc_oc=Adq0xFUB07TTRUUVMvjj4Y331JrD8smJosAHZ0srpcR1NnEdWQVXmsMPCbROGdnPa0Q&_nc_zt=23&_nc_ht=scontent.fdac31-1.fna&_nc_gid=91dTW45pqdiEDxxiGoEJvw&_nc_ss=7b2a8&oh=00_Af6dKdLUCQVUgC9GbNYdni0cDrQ_MU5o733fkAb_Zk0VTQ&oe=69FB6BC2",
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