"use client"

import { Coin } from "@/types/bitcoin";
import { useState } from "react";

interface ValutaCardProps {
    coin: Coin;
}

interface CurrencyListProps {
    valuta: Coin[];
}

const ValutaCard = ({ coin }: ValutaCardProps) => {
    const [isSelected, setIsSelected] = useState<boolean>(false);

    return (
        <div
            style={{
                border: "solid black 1px",
                flex: 1,
                backgroundColor: isSelected ? "gray" : "black",
            }}
            onClick={() => setIsSelected((prev) => !prev)}
        >
            <h3 style={{color: "green"}}>{coin.code}</h3>
            <p style={{color: "green"}}>{coin.rate_float}</p>
            <p style={{color: "green"}}>{coin.description}</p>
        </div>
    );
};

const CurrencyList = ({ valuta }: CurrencyListProps) => {
    return (
        <div style={{ display: "flex", gap: 25, margin: 10 }}>
            {valuta.map((v) => (
                <ValutaCard key={v.code} coin={v} />
            ))}
        </div>
    );
};

export default CurrencyList;