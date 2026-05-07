import { ModalProvider } from "@/components/modal-provider";
import NavBar from "@/components/navbar";
import SideBar from "@/components/sidebar";
import { ToasterProvider } from "@/components/toaster-provider";
import { getApiLimitCount } from "@/lib/api-limits";
import { checkSubscription } from "@/lib/subscription";

const DashboardLayout = async ({ children }: {
    children: React.ReactNode;
}) => {
    const apiLimitCount = await getApiLimitCount();
    const isPro = await checkSubscription();

    return (
        <div className="h-full relative" >
            <div className="hidden h-full md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-[80] bg-gray-900" >
                <SideBar isPro={isPro} apiLimitCount={apiLimitCount} />
            </div>
            <main className="md:pl-72">
                <NavBar />
                <ToasterProvider />
                <ModalProvider />
                {children}
            </main>
        </div>
    );
}

export default DashboardLayout;