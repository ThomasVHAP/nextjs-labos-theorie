"use client"

import { Coin, FetchCoin } from "@/types/bitcoin";
import CurrencyList from "./CurrencyList";
import { useEffect, useState } from "react";

interface CurrencyCardProps {
    coin: FetchCoin;
}

const CurrencyCard = ({coin} : CurrencyCardProps) => {
    const [newCoin, setNewCoin] = useState<FetchCoin>(coin);

    useEffect(() => {
        const newFetch = async() => {
            const res = await fetch("https://sampleapis.assimilate.be/bitcoin/current");
            const handle : FetchCoin = await res.json();
            setNewCoin(handle);
        }
        
        let handle = setInterval(() => {
            newFetch();
        }, 10000);

        return () => {
            clearInterval(handle);
        }
    }, [])

    let valuta : Coin[] = [
        newCoin.bpi.EUR,
        newCoin.bpi.GBP,
        newCoin.bpi.USD
    ]

    return (
        <>
            <h2 style={{color: "green"}}>{newCoin.chartName}</h2>
            <p style={{color: "green"}}>{newCoin.disclaimer}</p>
            <CurrencyList valuta={valuta}/>
        </>
    )
}

export default CurrencyCard;