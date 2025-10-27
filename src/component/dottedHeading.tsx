import * as Tooltip from "@radix-ui/react-tooltip";


export default function DottedHeading({ heading, tooltip , css }: { heading: string, tooltip: string , css? :string }) {

    return (
        <>
            <Tooltip.Provider delayDuration={150}>
                <Tooltip.Root>
                    <Tooltip.Trigger asChild>
                        <span className={`cursor-pointer text-[#90A1B9] underline decoration-dashed underline-offset-4 ${css}`}>{heading}</span>
                    </Tooltip.Trigger>
                    <Tooltip.Content
                        side="bottom"
                        sideOffset={6}
                        className="z-50 border border-border-primary rounded-md bg-[#0d151e] p-1 text-xs text-white/80 shadow-md "
                    >
                       {tooltip} 
                    </Tooltip.Content>
                </Tooltip.Root>
            </Tooltip.Provider>

        </>
    )
}