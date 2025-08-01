import { Mountain } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
            <div className="absolute top-8 flex items-center gap-2">
                 <Link href="/" className="flex items-center gap-2">
                    <Mountain className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg text-primary">SutraHQ</span>
                </Link>
            </div>
            {children}
        </div>
    )
}
