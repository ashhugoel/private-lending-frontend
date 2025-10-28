
"use client";
import { usePathname } from "next/navigation";
import ModalLayout from "@/component/ModalLayout";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();

    let animate = true;
    if (typeof window !== "undefined") {
        const from = (performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]).at(-1)?.name ?? document.referrer ?? "";
        if (from.endsWith("/lend/deposit") || from.endsWith("/lend/withdraw")) {
            animate = false;
        }
    }



    if (pathname === "/lend") return null;

    return (

        <>
            <ModalLayout animate={animate}>
                {children}
            </ModalLayout>
        </>
    );
}
