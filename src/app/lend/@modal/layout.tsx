
"use client";
import { usePathname } from "next/navigation";
import ModalLayout from "@/component/ModalLayout";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const pathname = usePathname();
    if (pathname === "/lend") return null;
    
    return (

        <>
            <ModalLayout>
                {children}
            </ModalLayout>
        </>
    );
}
