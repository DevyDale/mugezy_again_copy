"use client";

import { Plus, Zap } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const AddNewCelebButton = () => {
    return (
        <Link href="/companion/new">
            <Button variant="premium" >
                {"Create new AI Celebrity"}
                {<Plus className="w-4 h-4 ml-2 fill-white" />}
            </Button>
        </Link>

    )
};
