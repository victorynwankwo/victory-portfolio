import { MotionConfig } from "motion/react";
import { BrowserRouter } from "react-router-dom";
import { LandingPage } from "./page/LandingPage";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
