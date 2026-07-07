import { useState } from "react";
import { ARCANA_DATA, FUSION_DATA } from "./data";

const getArcanaCombination = (arcana: string) => {
  return FUSION_DATA.filter((data) => data[2] === arcana);
};

function App() {
  const [selectedArcana, setSelectedArcana] = useState<string>(ARCANA_DATA[0]);
  const [combinations, setCombinations] = useState<string[][]>(
    getArcanaCombination(ARCANA_DATA[0]),
  );

  const onChangeArcana = (arcana: string) => {
    setCombinations(getArcanaCombination(arcana));
    setSelectedArcana(arcana);
  };

  return (
    <main className="text-white space-y-4 md:space-y-8 px-4 md:px-16 py-4 md:py-8 scrollbar-track-neutral-800 scrollbar-thumb-neutral-200">
      <nav>
        <h1 className="text-lg">Persona 5 Royal Fusion Arcana</h1>
      </nav>

      <section className="flex flex-col gap-8">
        <div>
          <p className="text-sm text-slate-300 py-2">
            <span className="italic">ARCANA</span> - Select one of the arcana
            below
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))]">
            {ARCANA_DATA.map((arcana) => (
              <div
                onClick={() => {
                  onChangeArcana(arcana);
                }}
                className="text-slate-50 hover:text-red-p5r hover:cursor-pointer border-l border-l-slate-600 px-4 py-2 hover:border-l-slate-200 w-fit"
              >
                {arcana}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-300 py-2">
            <span className="italic">FUSION</span> - Arcanas fusion to get{" "}
            <span className="text-red-p5r">{selectedArcana}</span>
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 rounded bg-neutral-800 p-4">
            {combinations?.map((comb) => (
              <p className="text-slate-50 w-max">
                {comb[0]}{" "}
                <span className="italic font-bold text-red-p5r">x</span>{" "}
                {comb[1]}
              </p>
            )) ?? "Please select an arcana"}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
