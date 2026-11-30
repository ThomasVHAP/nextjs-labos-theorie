import { Coin, FetchCoin } from "@/.next/types/bitcoin";
import CurrencyCard from "@/Components/CunrrencyCard";
import Image from "next/image";

export default async function Home() {

  const FetchData = async() => {
    try {
    const res = await fetch("https://sampleapis.assimilate.be/bitcoin/current");
    if (!res.ok) {
        throw new Error("Too damn bad.");        
    }
    const data : FetchCoin = await res.json();
    return data;
    } catch (error : any) {
    throw new Error(error);      
    }
}

  const coin : FetchCoin = await FetchData();

  return (
    <div>
        <h1>Current Bitcoin Price</h1>
        <CurrencyCard coin={coin}/>
    </div>
  );
}
