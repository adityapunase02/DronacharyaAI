import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  try {
    // upsert (INSERT ... ON CONFLICT) so parallel calls from the layout and
    // server actions can't race each other into a unique-constraint error
    return await db.user.upsert({
      where: { clerkUserId: user.id },
      update: {},
      create: {
        clerkUserId: user.id,
        name: [user.firstName, user.lastName].filter(Boolean).join(" ") || null,
        imageUrl: user.imageUrl,
        email: user.emailAddresses[0].emailAddress,
      },
    });
  } catch (error) {
    // Two requests created the same user at the same moment: the other one
    // won, so just read the row it inserted.
    if (error.code === "P2002") {
      return db.user.findUnique({ where: { clerkUserId: user.id } });
    }
    console.error("checkUser failed:", error.message);
    return null;
  }
};
