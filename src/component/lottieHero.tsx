'use client';

import { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import Link from 'next/link';

interface LottieHeroProps {
    src: string;
    loop?: boolean;
    autoplay?: boolean;
    color?: string; // 👈 add this
}

export default function LottieHero({ src, loop = true, autoplay = true, color = '#ffffff00' }: LottieHeroProps) {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let anim: any;

        const recolor = (data: any, hex: string) => {
            const [r, g, b] = hex.match(/\w\w/g)!.map(x => parseInt(x, 16) / 255);
            const replaceColors = (obj: any) => {
                if (obj.c && obj.c.k) obj.c.k = [r, g, b, 1];
                Object.values(obj).forEach(v => typeof v === 'object' && v && replaceColors(v));
            };
            replaceColors(data);
            return data;
        };

        fetch(src)
            .then(res => res.json())
            .then((data) => {
                const recolored = recolor(data, color); // 👈 recolor before rendering
                anim = lottie.loadAnimation({
                    container: container.current!,
                    renderer: 'canvas',
                    loop,
                    autoplay,
                    animationData: recolored,
                    rendererSettings: {
                        preserveAspectRatio: 'xMidYMid slice',
                        clearCanvas: true,
                    },
                });
            });

        return () => anim?.destroy();
    }, [src, loop, autoplay, color]);

    return <div>
        <div ref={container} className="relative aspect-video w-full sm:h-auto h-[500px] opacity-[100%]  overflow-hidden">
            <div className='gradient'></div>
            <div className='gradient secondary'></div>
            <div className='absolute inset-0  flex flex-col gap-2 items-center justify-center px-2'>
                <h1 className='font-bold text-fluid-lg '>
                    Private Lending & Borrowing
                </h1>
                <h2 className='text-fluid-sm'>
                    The most advanced money market on Solana.
                </h2>

                <div className='flex gap-2 mt-1'>
                    <Link href="/lend" className='flex text-fluid-sm font-semibold gap-1 bg-[#be123c] hover:bg-[#be123c]/80  px-3 py-3  flex justify-center items-center rounded-full cursor-pointer'>
                       Launch App
                    </Link>
                    
                    <Link href="/lend/deposit" className='flex text-fluid-sm font-semibold gap-1 bg-white/10 hover:bg-white/20  px-3 py-3  flex justify-center items-center rounded-full cursor-pointer'>
                        Read Docs
                    </Link>
                </div>
            </div>

        </div>
    </div>;
}
