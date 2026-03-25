import { Router as WouterRouter, Route, Switch } from "wouter";
import LandingPage from "@/pages/LandingPage";

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route>
          <LandingPage />
        </Route>
      </Switch>
    </WouterRouter>
  );
}

export default App;
