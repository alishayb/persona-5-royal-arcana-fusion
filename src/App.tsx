import { useState } from "react";
import P5RLogo from "./assets/P5R_Logo.webp";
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
      <nav className="flex gap-x-2">
        <img src={P5RLogo} alt="Persona 5 Royal logo" className="h-[2em]" />
        <h1 className="text-lg">Persona 5 Royal: Arcana Guide</h1>
      </nav>

      <section className="flex flex-col gap-8">
        <div>
          <p className="text-sm text-slate-300 py-2">
            <span className="italic tracking-wide">ARCANA</span> - Select one of
            the arcana below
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
            <span className="italic tracking-wide">FUSION</span> - Arcana
            combination to get:{" "}
            <span className="text-yellow-p5r tracking-wider italic">
              {selectedArcana}
            </span>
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

        <div>
          <p className="text-sm text-slate-300">Guide to Arcana Fusion</p>
          <div className="text-sm text-slate-300">
            <p>
              Average of the base level of 2 Persona that you choose (+1 if not
              decimal, + 0.5 if decimal)
            </p>
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-300">Example</p>
          <div className="text-sm text-slate-300">
            <p>Arsene (Level 1 Fool) + Jack Frost (Level 11 Magician)</p>
            <p>Fool x Magician = Death</p>
            <p>Level: (1 + 11) / 2 = 6 + 1 (because it's not decimal) = 7</p>
            <p>
              Closest <span className="text-red-p5r">Death</span> Persona to {" "}
              <span className="text-red-p5r">level 7 or above</span> is{" "}
              <span className="text-yellow-p5r">Mokoi</span> (Level 9)
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
