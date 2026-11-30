import { Coin, FetchCoin } from "@/.next/types/bitcoin";
import { Posts, Profiles } from "@/.next/types/twitter";
import CurrencyCard from "@/Components/CunrrencyCard";
import LikeButton from "@/Components/LikeButton";
import Image from "next/image";
import Link from "next/link";

export default async function Home() {

    const fetchData = async() => {
        const resPost = await fetch("https://raw.githubusercontent.com/similonap/json/refs/heads/master/y-clone/posts.json");
        const resProfile = await fetch("https://raw.githubusercontent.com/similonap/json/refs/heads/master/y-clone/profiles.json")
        if (!resPost.ok || !resProfile.ok) {
            throw new Error("too damn bad");
        }
        const handlePost : Posts[] = await resPost.json();
        const handleProfile : Profiles[] = await resProfile.json();

        return {handlePost, handleProfile}
    }
    
    const data = await fetchData()
    const profiles : Profiles[] = [...data.handleProfile];
    const posts : Posts[] = [...data.handlePost]

    return (
        <div>
            {
                posts.map(v => (
                    <div key={v.name + v.createdOn
                    } style={{display: "flex", flexDirection: "column", justifyContent: "flex-start", alignContent: "start"}}>
                        <div>
                            <h3>{v.name}</h3>
                            <p>@{v.username}</p>
                        </div>
                        <div>
                            <p>{v.text}</p>
                            <p>{v.createdOn}</p>
                        </div>
                        <LikeButton/>
                    </div>
                ))
            }

        </div>
    );
}
