"use client";

import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { useEffect } from "react";

const UserSync = () => {
  const { user } = useUser();
  const createPatient = useMutation(api.patients.create);

  useEffect(() => {
    if (user) {
      createPatient({
        name: user.fullName || "",
        email: user.emailAddresses[0].emailAddress,
      });
    }
  }, [user, createPatient]);

  return null;
};

export default UserSync;
