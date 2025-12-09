"use client"

import { useWallet } from "@meshsdk/react";
import { WalletList } from "@/components/Home/WalletList";
import { WalletInfo } from "@/components/Home/WalletInfo";
import { text } from "node:stream/consumers";


export default function Home() {
  const { connected } = useWallet();

  return (
    <div>
      <h1>
        {!connected && <WalletList/>}
        {connected && <WalletInfo/>}
      </h1>
    </div>
  );
}