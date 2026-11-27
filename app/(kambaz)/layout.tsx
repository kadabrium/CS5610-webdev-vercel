import { ReactNode } from "react";
import KambazNavigation from "./Navigation";
import "./kambaz.css"
import { AccountProvider } from "./account/AccountContext";
import Session from "./account/Session";

export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <AccountProvider>
      <Session>
        <div id="wd-kambaz" className="font-sans">
          <KambazNavigation />
          <div className="wd-main-content-offset p-3">
            {children}
          </div>
        </div>
      </Session>
    </AccountProvider>
  );
}
