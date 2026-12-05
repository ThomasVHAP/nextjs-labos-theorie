"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { SortDirection } from "@/types/twitter";

const SortSelect = () => {
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const sortDirection : SortDirection = (searchParams.get("sortDirection") || "asc") as SortDirection;

    const onChangeSortDirection: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
        const newSort = e.target.value;
        const params = new URLSearchParams(searchParams.toString());
        if (newSort) {
            params.set("sortDirection", newSort);
        } else {
            params.delete("sortDirection");
        }
        replace(`?${params.toString()}`);
    };

    return (
        <div>
            <label htmlFor="sort" className="ml-4 mr-2 font-medium">Direction:</label>
            <select id="sort" name="sort" className="border border-gray-300 rounded-md p-2" onChange={onChangeSortDirection} value={sortDirection}>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="most_liked">Most liked</option>
            </select>
        </div>
    );
}

export default SortSelect;