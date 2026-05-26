
import QuizGame from "./QuizGame";
import MazeGame from "./MazeGame";
import MemoryGame from "./MemoryGame";
import PuzzleGame from "./PuzzleGame";
import HangmanGame from "./HangmanGame";
import SlidingPuzzle from "./SlidingPuzzle";
import FinalLetter from "./FinalLetter";

export default function GameWrapper({ game, onComplete }: any) {
  switch (game.type) {
    case "quiz":
      return <QuizGame onComplete={onComplete} />;
    case "maze":
      return <MazeGame onComplete={onComplete} />;
    case "memory":
      return <MemoryGame onComplete={onComplete} />;
    case "puzzle":
      return <PuzzleGame onComplete={onComplete} />;
    case "hangman":
      return <HangmanGame onComplete={onComplete} />;
    case "sliding":
      return <SlidingPuzzle onComplete={onComplete} />;
    case "letter":
      return <FinalLetter />;
  }
}
