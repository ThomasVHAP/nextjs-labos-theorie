"use client"

import { useState } from "react";

const LikeButton = () => {

    const [like, setLike] = useState<boolean>(false)

    return (
        <>
            <button onClick={() => setLike(prev => !prev)}
                style={{color: like ? "green" : "white"}}>
                Like
            </button>
        </>
    )
}

export default LikeButton;