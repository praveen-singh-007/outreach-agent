"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface AccountProfileProps {
  user: {
    id: string;
    objectId?: string;
    username?: string;
    name?: string;
    bio?: string;
    image?: string;
  };
}

export default function AccountProfile({ user }: AccountProfileProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: user.username || "",
    name: user.name || "",
    bio: user.bio || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // TODO: Call API to update user profile
      console.log("Updating profile:", formData);
      router.push("/dashboard");
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[430px]">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white">Complete Your Profile</h1>
        <p className="mt-2 text-light-3">Add your information to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-dark-2 border border-dark-4 p-6">
        <div>
          <label className="block text-sm font-medium text-light-2 mb-2">
            Username
          </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            className="w-full rounded-lg bg-dark-3 border border-dark-4 px-4 py-2 text-white placeholder-light-4 focus:border-primary-500 focus:outline-none"
            placeholder="Enter your username"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-light-2 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-lg bg-dark-3 border border-dark-4 px-4 py-2 text-white placeholder-light-4 focus:border-primary-500 focus:outline-none"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-light-2 mb-2">
            Bio
          </label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="w-full rounded-lg bg-dark-3 border border-dark-4 px-4 py-2 text-white placeholder-light-4 focus:border-primary-500 focus:outline-none"
            placeholder="Tell us about yourself"
            rows={4}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-primary-500 px-4 py-2 font-medium text-white hover:bg-primary-600 disabled:opacity-50 transition-colors mt-6"
        >
          {isLoading ? "Completing Profile..." : "Complete Profile"}
        </button>
      </form>
    </div>
  );
}
