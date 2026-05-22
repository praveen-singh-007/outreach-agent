import AccountProfile from "@/components/forms/AccountProfile";
import { fetchUser } from "@/lib/actions/user.actions";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

async function OnboardingPage() {
  const user = await currentUser();

  if (!user) redirect("/sign-in");

  const userInfo = await fetchUser(user.id);

  if (userInfo?.onboarded) {
    redirect("/dashboard");
  }

  const userData = {
    id: user?.id,
    objectId: userInfo?._id,
    username: userInfo ? userInfo?.username : user?.username,
    name: userInfo ? userInfo?.name : user?.firstName || "",
    bio: userInfo ? userInfo?.bio : "",
    image: userInfo ? userInfo?.image : user?.imageUrl,
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-dark-1 px-4">
      <div className="w-full max-w-[430px]">
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-white">OutreachAI</h1>
          <p className="mt-3 text-base text-light-3">
            Complete your profile to get started
          </p>
        </div>

        <div className="flex justify-center">
          <AccountProfile user={userData} />
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;
