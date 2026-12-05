import { Post } from "@/types/twitter"
import { WithId } from "mongodb"
import Link from "next/link";

interface Skeleton {
    pages: number
}

export const TwitterSkeleton = ({pages} : Skeleton) => {
  const cards = Array.from({ length: pages }, (_, v) => v + 1);

  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl px-4">
      {cards.map((v) => (
        <div
          key={v}
          className="w-full p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-sm animate-pulse"
        >
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-full bg-zinc-200 dark:bg-zinc-800 shrink-0" />
            <div className="flex flex-col gap-2 w-full">
              <div className="h-4 w-36 rounded-md bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-3 w-24 rounded-md bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>

          {/* Body: Post text + Timestamp */}
          <div className="mt-4 flex flex-col gap-2.5">
            <div className="h-3.5 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3.5 w-4/5 rounded-md bg-zinc-200 dark:bg-zinc-800" />
            <div className="mt-1.5 h-3 w-28 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>
      ))}
    </div>
  );
};

interface TwitterCardProps {
  posts: WithId<Post>[]
}

const TwitterCard = ({posts} : TwitterCardProps) => {

  return (
    <div>
      {
        posts.map(v => (
          <Link href={`/twitter/${v.username}`} key={v.name + v.createdOn} style={{cursor: "pointer"}}>
            <div style={{width: "80vw", margin: "1em", padding: "1em", border: "solid grey 1px", borderRadius: "10px"}}>
                <div style={{display: "flex", gap: "1em", alignItems: "center"}}>
                    <img src={v.profile?.avatarUrl} alt={v.name} style={{width: "2em", height: "2em", borderRadius: 100}}/>
                    <div>
                        <h1>{v.name}</h1>
                        <h4>@{v.username}</h4>
                    </div>
                </div>
              <div>
                <p>{v.text}</p>
                <p style={{color: "gray"}}>{v.createdOn}</p>
              </div>
            </div>
          </Link>
        ))
      }

    </div>
  )
}

export default TwitterCard;