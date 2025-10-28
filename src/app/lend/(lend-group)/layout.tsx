
import ModalLayout from "@/component/ModalLayout";
import LendPage from "../page"

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (

        <>

            {/* <LendPage /> */}
            {/* <ModalLayout> */}
            {children}
            {/* </ModalLayout> */}

        </>
    );
}
