"use client"

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const SearchBox = () => {

    const { replace } = useRouter();
    const serchParams = useSearchParams();
    const q : string = serchParams.get("q") ?? "";


    const [searchField, setSearchField] = useState<string>("");


    // voor live te typen in the url
    useEffect(() => {
        const params = new URLSearchParams(serchParams.toString().toLocaleLowerCase());
        
        if (searchField !== "") {
            params.set("q", searchField);
        } else {
            params.delete("q")
        }

        replace(`?${params.toString()}`)
    }, [searchField])


    
    // const onSubmit : SubmitEventHandler<HTMLFormElement> = (e) => {
    //     e.preventDefault();

    //     const params = new URLSearchParams(serchParams.toString());

    //     if (searchField !== "") {
    //         params.set("q", searchField);
    //     } else {
    //         params.delete("q")
    //     }

    //     replace(`?${params.toString()}`)
    // }

    return (
        <div>
            <input type="search" value={searchField} onChange={(e) => setSearchField(e.target.value)}/>

            // input by enter
            {/* <form onSubmit={onSubmit}>
                <input type="search" value={searchField} onChange={(e) => setSearchField(e.target.value)}/>
                <button type="submit">search</button>
            </form> */}
        </div>
    )
}

export default SearchBox;