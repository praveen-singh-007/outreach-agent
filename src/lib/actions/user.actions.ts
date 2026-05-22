"use server";

export async function fetchUser(userId: string) {
  try {
    // TODO: Connect to database and fetch user info
    // For now, return null to allow onboarding flow
    return null;
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
}

export async function updateUser(userId: string, data: any) {
  try {
    // TODO: Connect to database and update user
    console.log("Updating user:", userId, data);
    return { success: true };
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}
