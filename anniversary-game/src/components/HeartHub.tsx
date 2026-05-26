
import { useState } from "react";
import { games } from "../data/games";
import GameWrapper from "./GameWrapper";

export default function HeartHub() {
  const [active, setActive] = useState<any>(null);
  const [state, setState] = useState(games);

  function complete(id: number) {
    setState(prev =>
      prev.map(g =>
        g.id === id
          ? { ...g, done: true }
          : g.id === id + 1
          ? { ...g, unlocked: true }
          : g
      )
    );
    setActive(null);
  }

  if (active) {
    return <GameWrapper game={active} onComplete={() => complete(active.id)} />;
  }

  return (
    <div style={{background:"black", color:"white", minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
      <h1>❤️ 7 Hearts Game</h1>

      <div style={{display:"grid", gridTemplateColumns:"repeat(3,80px)", gap:"15px"}}>
        {state.map(g => (
          <button
            key={g.id}
            disabled={!g.unlocked}
            onClick={() => setActive(g)}
            style={{
              width:70,
              height:70,
              borderRadius:"50%",
              background: g.unlocked ? "red" : "gray"
            }}
          >
            ❤️
          </button>
        ))}
      </div>
    </div>
  );
}
