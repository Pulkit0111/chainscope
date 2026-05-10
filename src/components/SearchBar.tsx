"use client";

import { useState } from "react";
import { isValidAddress } from "@/lib/address";
import { useRouter } from "next/navigation";

export function SearchBar() {

    const [input, setInput] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const trimmed = input.trim()
        if (!isValidAddress(trimmed)) {
            setError("Provided Address is not valid!")
            return
        }
        setError("")
        router.push(`/address/${trimmed}`)
    }

    return (
       <>
         <form onSubmit={handleSubmit}>
            <input 
                type = "text" 
                value = {input}
                onChange = {(e) => setInput(e.target.value)}
            />
            <button type = "submit">Submit</button>
        </form>
        {error && <p>{error}</p>}
       </>
    )
}