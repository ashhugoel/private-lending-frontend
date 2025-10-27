
import Navbar from "@/component/navbar";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (

        <>
            <Navbar />
            {children}
            </>
    );
}
