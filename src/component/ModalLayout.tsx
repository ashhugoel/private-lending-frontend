"use client"
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Icon } from '@iconify/react';
import DottedHeading from "@/component/dottedHeading";


export default function ModalLayout({ children, animate = true }: { children: React.ReactNode, animate?: boolean }) {
    const router = useRouter();

    const [show, setShow] = useState(!animate ? true : false);

    useEffect(() => {
        const t = setTimeout(() => setShow(true), 10); // small delay for CSS transition
        return () => clearTimeout(t);
    }, []);

    return (<>
        <div className={`fixed z-[101] bg-[#000000] min-w-[500px] max-w-[700px] border border-border-primary rounded-xl  left-[50%] top-[50%] transform transition-all duration-300
            ${show ? ' translate-y-[-50%] scale-100' : 'translate-y-[-30%] opacity-0'} translate-x-[-50%] scale-90`}>

            <h2 className="flex items-center justify-between gap-2 border-b border-border-primary">
                <div className="flex items-center gap-3 p-4">
                    <img className="h-10 w-10" height="32" width="32" alt="USD Coin" src="https://cdn.instadapp.io/icons/jupiter/tokens/usdc.png" />
                    <span className="sm:text-lg font-semibold">USDC</span>
                </div>

                <button onClick={() => {
                    router.push("/lend");
                }} className="p-4">
                    <Icon icon="ph:x" className="text-4xl font-bold rounded-xl hover:bg-white/30 p-1 cursor-pointer" />
                </button>
            </h2>

            <div className="rounded-xl border border-border-primary sm:text-base text-sm flex flex-row gap-2 justify-between gap-1 p-5 grow m-4">
                <div className="flex flex-col gap-1"> <div> <DottedHeading heading="Your Earnings" tooltip="Total intrest earned" css="text-text-primary" /> </div>
                    <span className="">$0.00 USDC</span>
                </div>

                <div className="flex flex-col gap-1"> <div>  <DottedHeading heading="Your Deposits" tooltip="Value of your deposit in usd" /> </div>
                    <span className="">$0.00</span>
                </div>
            </div>


            <div className="text-text-secondary p-4 flex flex-col gap-2 border-b border-border-primary">
                <div className="flex justify-between">
                    <span className="text-[12px]">APY</span>
                    <span className="text-[#3ce3ab] underline decoration-dashed underline-offset-4 decoration-neutral-600">8.4%</span>
                </div>
                <div className="flex justify-between items-center">
                    <DottedHeading heading="Vault TVL" tooltip="Total value of usdc in the lending pool" css="text-[12px]" />
                    <div className="flex  flex-col items-end">
                        <span className="text-white">$362M</span>
                        <span className="text-[12px]">362M USDC</span>
                    </div>
                </div>


                <div className="flex justify-between items-center">
                    <DottedHeading heading="Layer Total" tooltip="Total value of usdc in the liquidty pool" css="text-[12px]" />
                    <div className="flex  flex-col items-end">
                        <span className="text-white">$361M</span>
                        <span className="text-[12px]">361M USDC</span>
                    </div>
                </div>
            </div>


            {children}
        </div>


        {/* blur bg */}
        <div onClick={() => {
            router.push("/lend");
        }} className="!m-0 !h-full !backdrop-blur-[2px] !bg-transparent fixed inset-0 z-[100]">
        </div>

    </>)
}