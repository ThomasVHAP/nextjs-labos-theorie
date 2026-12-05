import MenuBar from "@/components/MenuBar";
import TwitterCard from "@/components/TwitterCard";
import { getPostsByUsername, getProfileByUsername } from "@/database";

const ProfilePage = async(props: PageProps<"/twitter/[username]">) => {
    const { username } = await props.params;

    const profile = await getProfileByUsername(username);
    const {pages, posts} = await getPostsByUsername(username);

    return (
        <div className="p-4">
            <img src={profile.bannerUrl} alt="" />
            <div>
              <img src={profile.avatarUrl} alt="" />
              <h1>{profile.name}</h1>
              <h4>@{profile.username}</h4>
              <p>{profile.bio}</p>
            </div>
            <div>
              <MenuBar pageCount={pages} currentPage={1} />
              <TwitterCard posts={posts} />
            </div>
        </div>
    );
}

export default ProfilePage;