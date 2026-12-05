import { seedDatabase } from "@/database"

export const SeedingList = async() => {

    const {posts, profiles} = await seedDatabase()
    return (
        <div>
            <h1>Received data...</h1>
            <p>Recieved... {posts.length} posts...</p>
            <p>Received... {profiles.length} profiles...</p>
        </div>
    )
}

export const SeedingSkeleton = () => {
    return (
        <div>
            <h1 style={{ backgroundColor: "gray", height: "32px", width: "200px" }} />
            <p style={{ backgroundColor: "gray", height: "16px", width: "160px" }} />
            <p style={{ backgroundColor: "gray", height: "16px", width: "160px" }} />
        </div>
    )
}