import { useState } from "react";
import sponsorsData from "./sponsors.json";
import Navbar from "./Components/Navbar.jsx";
import Counter from "./Components/Counter.jsx";
import Filter from "./Components/Filter.jsx";
import Cards from "./Components/Cards.jsx";
function App() {
  const [sponsors, setSponsors] = useState(sponsorsData);
  const [search, setSearch] = useState("");
  const [activeTier, setActiveTier] = useState("all");
  const filteredSponsors = sponsors.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesTier = activeTier === "all" || s.tier === activeTier;
    return matchesSearch && matchesTier;
  });
  return (
    <div className="bg-black min-h-screen">
      <Navbar sponsors={sponsors} />
      <Counter sponsors={filteredSponsors} />
      <hr className="border-slate-500 mx-9 mt-7" />
      <Filter
        search={search}
        setSearch={setSearch}
        activeTier={activeTier}
        setActiveTier={setActiveTier}
      />
      <div className="grid grid-cols-3 gap-4 px-4 mt-6">
        {filteredSponsors.length === 0 ? (
          <div className="col-span-3 text-center text-white mt-10">
            No sponsors match your search
          </div>
        ) : (
          filteredSponsors.map((s) => (
            <Cards key={s.id} sponsor={s} />
          ))
        )}
      </div>
    </div>
  );
}
export default App;
