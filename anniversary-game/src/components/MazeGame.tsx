export default function MazeGame({ onComplete }: any) {
  return (
    <div style={{color:"white", background:"black", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column"}}>
      <h1>MazeGame</h1>
      <button onClick={onComplete}>Complete ❤️</button>
    </div>
  );
}
