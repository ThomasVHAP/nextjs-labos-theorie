"use client"

import { SortDirection, SortField } from "@/types/products";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const SortSelect = () => {
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const [sortField, setSortField] = useState<SortField>("id")
    const [sortDirection, setSortDirection] = useState<SortDirection>("asc")

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        if (sortField) {
            params.set("sortField", sortField)
        } else {
            params.delete("sortField");
        }
        replace(`?${params.toString()}`)
    }, [sortField])

    useEffect(() => {
        const params = new URLSearchParams(searchParams.toString());
        if (sortDirection) {
            params.set("sortDirection", sortDirection)
        } else {
            params.delete("sortDirection");
        }
        replace(`?${params.toString()}`)
    }, [sortDirection])

    return (
        <div>
            <label>Sort By</label>
            <select id="sortField" name="sortField" onChange={(e) => setSortField(e.target.value as SortField)} value={sortField}>
                <option value="id">ID</option>
                <option value="name">Name</option>
            </select>

            <label>Sort directionn:</label>
            <select id="sortField" name="sortField" onChange={(e) => setSortDirection(e.target.value as SortDirection)} value={sortDirection}>
                <option value="asc">asc</option>
                <option value="desc">desc</option>
            </select>
        </div>
    )
}

export default SortSelect;