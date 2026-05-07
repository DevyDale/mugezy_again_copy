import { UserButton } from "@clerk/nextjs";
import MobileSideBar from "./mobile-sidebar";
import { getApiLimitCount } from "@/lib/api-limits";
import { checkSubscription } from "@/lib/subscription";
import { ModeToggle } from "./mode-toggle";

const NavBar = async () => {
    const isPro = await checkSubscription();
    const apiLimitCount = await getApiLimitCount();

    return (<div className="flex items-center p-4" >
        <MobileSideBar apiLimitCount={apiLimitCount} isPro={isPro} />
        <div className="flex w-full justify-end">
            <ModeToggle />
            <UserButton afterSignOutUrl="/" />
        </div>
    </div>);
}

export default NavBar;