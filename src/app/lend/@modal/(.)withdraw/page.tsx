import ModalLayout from "@/component/ModalLayout"
import Link from "next/link"


export default function Withdraw() {

    return (<>
            <div className="p-4 flex flex-col gap-4 ">
                <div className="bg-[#0b0e13] rounded-full p-1 flex items-center gap-1">
                    <Link href="/lend/deposit" className="text-center grow py-2 rounded-full cursor-pointer">Deposit</Link>
                    <button className="grow py-2 text-text-primary bg-text-primary/10 rounded-full cursor-pointer">Withdraw</button>
                </div>


                <div className="bg-[#151e28] rounded-xl border border-border-primary p-3 flex flex-col gap-2 focus-within:border-text-primary focus-within:shadow-[0_0px_25px_-6px_rgba(137,0,48,0.3)]">
                    <div className="flex justify-between">
                        <span>Withdraw</span>
                    </div>

                    <div className="flex">
                        <div className="flex w-fit shrink-0 items-center justify-between gap-2.5 rounded-xl border border-border-primary bg-border-primary/50 p-3">
                            <img className="h-6 w-6" height="32" width="32" alt="USD Coin" src="https://cdn.instadapp.io/icons/jupiter/tokens/usdc.png" />
                            <span className="text-sm/5 font-semibold">USDC</span>
                        </div>

                        <div className="grow  ">
                            <input type="number" inputMode="decimal" placeholder="0.00" className="w-full text-right text-3xl font-semibold outline-none"/>
                        </div>
                    </div>

                </div>

                <button className="bg-text-primary w-full text-black font-medium py-3 rounded-lg cursor-pointer text-[12px]">
                    Withdraw
                </button>

            </div>

    </>)
}