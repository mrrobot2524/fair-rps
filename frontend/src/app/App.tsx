import { GamePage } from "@/pages/game";
import { QueryProvider } from "./providers/QueryProvider";

export function App() {
  return (
    <QueryProvider>
      <GamePage />
    </QueryProvider>
  );
}
