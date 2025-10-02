import { define } from "../utils.ts";
import { Board } from "../islands/Board.tsx";

export default define.page(function Home(ctx) {
  return <div class="page"><Board/></div>;
});
