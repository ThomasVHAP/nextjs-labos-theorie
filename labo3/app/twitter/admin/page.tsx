
import { SeedingList, SeedingSkeleton } from "@/components/SeedingSkeleton";
import { Suspense } from "react";

const Seed = () => {
    return (
        <div>
            <h1>Seeding</h1>
            <Suspense fallback={<SeedingSkeleton/>}>
                <SeedingList/>
            </Suspense>
        </div>
    )
}

export default Seed;