import React from "react";
import { checkUser } from "@/lib/checkUser";

const MainLayout = async ({ children }) => {
  // Make sure the signed-in Clerk user has a row in the database
  await checkUser();

  return <div className="container mx-auto mt-24 mb-20 ">{children}</div>;
};

export default MainLayout;
