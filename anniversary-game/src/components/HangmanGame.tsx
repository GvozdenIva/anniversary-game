export default function HangmanGame({ onComplete }: any) {
  return (
    <div style={{color:"white", background:"black", minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column"}}>
      <h1>HangmanGame</h1>
      <button onClick={onComplete}>Complete ❤️</button>
    </div>
  );
}
