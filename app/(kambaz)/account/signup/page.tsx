import Link from "next/link";
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext, type User } from "../AccountContext";
import * as client from "../client";

export default function Signup() {
  const router = useRouter();
  const { setCurrentUser } = useAccountContext();
  const [credentials, setCredentials] = useState<client.Credentials>({
    username: "",
    password: "",
  });

  const signup = async () => {
    const current = await client.signup(credentials);
    setCurrentUser(current);
    router.push("/account/profile");
  };

  return (<div id="wd-signup-screen" className="max-w-sm">
      <h1 className="mb-3 text-2xl font-semibold">Sign up</h1>
      <input placeholder="username" defaultValue="ada"
        className="wd-username mb-2 w-full rounded border border-neutral-300 px-3 py-2"/>
      <br />
      <input
        placeholder="password"
        type="password"
        defaultValue="123"
        className="wd-password mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <br />
      <input
        placeholder="verify password"
        type="password"
        className="wd-password-verify mb-2 w-full rounded border border-neutral-300 px-3 py-2"
      /> <br />

      <Link href="/account/profile" >Sign up</Link>
      <br />

      <Link href="/account/signin" className="mb-2 block w-full rounded bg-blue-600 px-3 py-2 text-center text-white no-underline">Sign in</Link>
</div>);}