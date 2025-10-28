"use client"
import { useEffect } from "react";
import Withdraw from "../../@modal/(.)withdraw/page"
import ModalLayout from "@/component/ModalLayout";

export default function Page() {

    useEffect(() => {
        console.log("mounted group withdraw");
        return () => console.log("unmounted group withdraw");
      });

    return (<>
        <ModalLayout animate={false} key="group-withdraw">
            < Withdraw />
        </ModalLayout>
    </>)
}