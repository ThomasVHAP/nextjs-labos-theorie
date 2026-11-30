"use client"

import { Coin } from "@/.next/types/bitcoin";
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
            <h3>{coin.code}</h3>
            <p>{coin.rate_float}</p>
            <p>{coin.description}</p>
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