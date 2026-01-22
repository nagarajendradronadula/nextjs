'use client'

import { useState } from "react";

async function postRequest(){
    const res = await fetch(`/api/hello`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({name: "DNR"}),
    });

    const data = await res.json();
    // console.log(data); 
    return {data};
}

export default function Friends(){
    const [message, setMessage] = useState("");
    // console.log(data);
    const onClick = async () => {
        const {data} = await postRequest();
        setMessage(data.message);
    }

    return (
        <>
            <button onClick={onClick}>Click Here to get a message</button>
            <h1>Heyy friends! {message}</h1>
        </>
    )
}