import Countdown from "@/components/countdown";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <span className="text-sm font-medium px-3 py-1 rounded-full bg-blue-light text-blue">
        Bientôt disponible
      </span>

      <h1 className="text-3xl sm:text-5xl font-bold max-w-2xl">
        LandrosDev arrive très bientôt
      </h1>

      <p className="max-w-xl text-gray">
        Développeur freelance — applications mobiles, sites web et logiciels
        sur mesure. Le site complet est en préparation.
      </p>

      <Countdown />
    </div>
  );
}