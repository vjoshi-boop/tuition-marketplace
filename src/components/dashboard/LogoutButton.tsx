"use client";

import Button from "@/atoms/Button";
import { signOut } from "next-auth/react";

import { LogOut } from "lucide-react";
import IconButton from "@/molecules/IconButton";

export default function LogoutButton() {
  return (





    <IconButton onClick={() =>
      signOut({
        callbackUrl: "/login",
      })

    }

      icon={<LogOut size={18} />}

      variant="danger"     > Logout  </IconButton>







  );
}