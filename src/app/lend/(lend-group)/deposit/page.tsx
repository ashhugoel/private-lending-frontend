"use client"
import { useEffect } from "react";
import ModalLayout from "@/component/ModalLayout";
import Deposit from "../../@modal/(.)deposit/page"

export default function Page() {

    useEffect(() => {
        console.log("mounted group deposit");
        return () => console.log("unmounted group desposit");

      });

    return (<>
    
    <ModalLayout animate= {false} key="group-deposit">
        <Deposit />
    </ModalLayout>

    </>)
}