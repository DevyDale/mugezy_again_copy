import Heading from "@/components/heading";
import { Code, PersonStanding } from "lucide-react";
import prismadb from "@/lib/prismadb"
import { Categories } from "@/components/categories";
import { Companions } from "@/components/companions";
import { SearchInput } from "@/components/search-input";
import { AddNewCelebButton } from "@/components/add-companion-button";

interface RootPageProps {
    searchParams: {
        categoryId: string;
        name: string;
    };
};

const CelebPage = async ({
    searchParams
}: RootPageProps) => {
    const data = await prismadb.companion.findMany({
        where: {
            categoryId: searchParams.categoryId,
            name: {
                search: searchParams.name,
            },
        },
        orderBy: {
            createdAt: "desc"
        },
        include: {
            _count: {
                select: {
                    messages: true,
                }
            }
        },
    });

    const categories = await prismadb.category.findMany();

    return (
        <div>
            <Heading title="Chat with AI Celebrities" description="Here, you'll be able to chat with various famous people you want. From Albert Einstein to Queen Sheebah herself" icon={PersonStanding} iconColor="text-sky-500" bgColor="bg-sky-500/10" />

            <div className="h-full p-4 space-y-2">
                <SearchInput />
                <AddNewCelebButton />
                <Categories data={categories} />
                <Companions data={data} />
            </div>
        </div >
    );
}

export default CelebPage;