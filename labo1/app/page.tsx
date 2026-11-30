import { Coin, FetchCoin } from "@/.next/types/bitcoin";
import CurrencyCard from "@/Components/CunrrencyCard";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {


  return (
    <div>
        <h1>Boopius maximus</h1>

        <div style={{display: "flex", gap: 20, padding: 10, border: "dashed black 2px"}}>
            <Link href={"/bitcoin"}>bitcoin</Link>
            <Link href={"/twitter"}>twitter</Link>
        </div>

    </div>
  );
}
