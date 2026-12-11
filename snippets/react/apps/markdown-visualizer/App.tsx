import { MOCK_DATA } from "./data.ts";
import { Markdown } from "./Markdown.tsx";

export const App = () => (
  <main className="snippet">
    <Markdown text={MOCK_DATA} />
  </main>
);
