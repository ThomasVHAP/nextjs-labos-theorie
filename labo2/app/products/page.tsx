import SearchBox from "@/Components/SearchBox";
import SortSelect from "@/Components/SortSelect";
import { SortDirection, SortField } from "@/types/products";

interface Product {
  id: number;
  name: string;
}

const products: Product[] = [
  { id: 1, name: "Mechanical Keyboard" },
  { id: 2, name: "Wireless Mouse" },
  { id: 3, name: "27-inch 4K Monitor" },
  { id: 4, name: "USB-C Hub" },
  { id: 5, name: "Noise-Cancelling Headphones" },
];

const ProductsPage = async(props: PageProps<"/products">) => {
    const searchParams = await props.searchParams;
    const q = typeof searchParams.q === "string" ? searchParams.q : "";

    const sortField : SortField = (typeof searchParams.sortField === "string" ? searchParams.sortField : "id") as SortField;
    const sortDirection : SortDirection = (typeof searchParams.sortDirection === "string" ? searchParams.sortDirection : "id") as SortDirection;

    const sortedProducts = products.toSorted((a,b) => {
        const fieldA = a[sortField];
        const fieldB = b[sortField];

        if (fieldA < fieldB) {
            return sortDirection === "asc" ? -1 : 1
        } if (fieldA > fieldB) {
            return sortDirection === "asc" ? 1 : -1
        }

        return 0;
    })

    const filteredProducts = sortedProducts.filter(p => p.name.toLocaleLowerCase().startsWith(q.toLocaleLowerCase()));
    return (
        <>
            <div>
                <h1>
                    Products
                </h1>

                <SearchBox></SearchBox>
                <SortSelect></SortSelect>

                <ul>
                    {
                        filteredProducts.map(p => (
                            <li key={p.id}>
                                {p.name}
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
};

// Server side

// const ProductsPage = async(props: PageProps<"/products">) => {
//     const searchParams = await props.searchParams;
//     const q = typeof searchParams.q === "string" ? searchParams.q : "";

//     const filteredProducts = products.filter(p => p.name.toLocaleLowerCase().startsWith(q.toLocaleLowerCase()));
//     return (
//         <>
//             <div>
//                 <h1>
//                     Products
//                 </h1>


//                 <ul>
//                     {
//                         filteredProducts.map(p => (
//                             <li key={p.id}>
//                                 {p.name}
//                             </li>
//                         ))
//                     }
//                 </ul>
//             </div>
//         </>
//     )
// };

export default ProductsPage;