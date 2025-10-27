// app/page.tsx or app/(landing)/page.tsx
import LottieHero from "@/component/lottieHero";

export default function Home() {
  return (
    <>
      <div className="">
      </div>


      {/* <LottieHero src="animation/animation.json" /> */}
      <LottieHero src="animation/data.json" />

    </>
  );
}
