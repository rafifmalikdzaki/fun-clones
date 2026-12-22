import { render } from "@solidjs/web";
import App from "./App";
import { startSplash } from "./start";

startSplash();

const controls = document.getElementById("splash-controls");
if (!controls) {
  throw new Error("Splash controls #splash-controls were not found");
}

controls.replaceChildren();
render(() => <App />, controls);
