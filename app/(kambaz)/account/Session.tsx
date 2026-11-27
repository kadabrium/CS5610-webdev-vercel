"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useAccountContext } from "./AccountContext";
import * as client from "./client";

/*
AccountContext keeps currentUser in memory. A browser refresh clears that memory, 
so the interface looks signed out even though the server session still has the user. On load, the client has to ask the server. 
profile() sends the session cookie and returns that user. setCurrentUser stores the response back in Context.
Session does that fetch once. pending starts true, and the component renders nothing until the request finishes,
so the rest of the site does not flash a signed-out screen. A missing session leaves currentUser null.*/

export default function Session({children}: {children: ReactNode}): ReactNode {
  const [pending, setPending] = useState(true);
  const { setCurrentUser } = useAccountContext();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const currentUser = await client.profile();
        setCurrentUser(currentUser);
      } catch {
        setCurrentUser(null);
      } finally {
        setPending(false);
      }
    };
    fetchProfile();
  }, [setCurrentUser]);

  if (pending) {
    return null;
  }
  return children;
}