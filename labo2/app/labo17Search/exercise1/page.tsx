import SearchBox from "@/Components/SearchBox";
import SortSelect from "@/Components/SortSelect";
import { SortDirection, SortField, Spell } from "@/types/searchSorting";

const fetchSpells = async() => {
    try {
        let res = await fetch("https://sampleapis.assimilate.be/harrypotter/spells");
        let handle : Spell[] = await res.json();
        return handle;
    } catch (error) {
        throw new Error("too damn bad.");            
    }
}

const SpellPage = async(props: PageProps<"/labo17Search/exercise1">) => {

    const spells : Spell[] = await fetchSpells();

    const searchParams = await props.searchParams;
    const sortField : SortField = (typeof searchParams.sortField === "string" ? searchParams.sortField : "id") as SortField;
    const sortDirection : SortDirection = (typeof searchParams.sortDirection === "string" ? searchParams.sortDirection : "asc") as SortDirection;

    const q = typeof searchParams.q === "string" ? searchParams.q : "";    

    const sortedSpells = spells.toSorted((a, b) => {
        const fieldA = a[sortField];
        const fieldB = b[sortField];

        if (fieldA < fieldB) return sortDirection === "asc" ? -1 : 1;
        if (fieldA > fieldB) return sortDirection === "asc" ? 1 : -1;
        return 0;
    });
    
    const filteredSpells = sortedSpells.filter(product => product.name.startsWith(q));
    return (
        <div style={{color: "green"}}>
            <h1>filtered spells by search</h1>
            <div style={{border: "solid green 2px"}}>
                <SearchBox></SearchBox>
                <SortSelect></SortSelect>
            </div>

            {
                filteredSpells.map(s => (
                    <div key={s.id}>
                        <h3>{s.name}</h3>
                        <p>{s.description}</p>
                    </div>
                ))
            }
        </div>
    )
}

export default SpellPage;