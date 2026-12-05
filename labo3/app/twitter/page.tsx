import MenuBar from "@/components/MenuBar";
import SearchBox from "@/components/SearchBar";
import SortSelect from "@/components/SortBar";
import TwitterCard, { TwitterSkeleton } from "@/components/TwitterCard";
import { getPosts } from "@/database";
import { SortDirection } from "@/types/twitter";
import Link from "next/link";
import { Suspense } from "react";

interface TwitterContentProps {
  page: number;
  q: string;
  sortDirection: SortDirection
}

const TwitterContent = async ({ page, q,  sortDirection} : TwitterContentProps) => {
  const { posts, pages } = await getPosts(q, sortDirection, page);

  return (
    <>
      <MenuBar pageCount={pages} currentPage={page} />
      <Suspense fallback={<div className="h-10" />}>
        <SearchBox />
        <SortSelect/>
      </Suspense>

      <TwitterCard posts={posts} />
    </>
  );
};

const Home = async (props: PageProps<"/twitter">) => {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const page = parseInt(typeof searchParams.page === "string" ? searchParams.page : "1");
  const sortDirection : SortDirection = (typeof searchParams.sortDirection === "string" ? searchParams.sortDirection : "asc") as SortDirection;

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Link href="/twitter/admin">Seeding</Link>
      <h1>Twitter</h1>

      <Suspense key={page} fallback={<TwitterSkeleton pages={page === 3 ? 1 : 5}/>}>
        <TwitterContent page={page} q={q} sortDirection={sortDirection}/>
      </Suspense>
    </div>
  );
};

export default Home;