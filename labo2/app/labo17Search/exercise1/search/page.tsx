import SearchBox from "@/Components/SearchBox";
import { Spell } from "@/types/searchSorting";

const fetchSpells = async() => {
    try {
        let res = await fetch("https://sampleapis.assimilate.be/harrypotter/spells");
        let handle : Spell[] = await res.json();
        return handle;
    } catch (error) {
        throw new Error("too damn bad.");            
    }
}

const SearchPage = async(props: PageProps<"/labo17Search/exercise1/search">) => {
    const searchParams = await props.searchParams;
    const q = typeof searchParams.q === "string" ? searchParams.q : "";

    const spells : Spell[] = await fetchSpells();
    const filteredSpells = spells.filter(product => product.name.startsWith(q));
    
    return (
        <div>
            <h1>filtered spells by search</h1>
            <SearchBox></SearchBox>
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

export default SearchPage;