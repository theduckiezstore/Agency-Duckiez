import { Router as WouterRouter, Route, Switch } from "wouter";
import LandingPage from "@/pages/LandingPage";
import PricingPage from "@/pages/PricingPage";

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route path="/pricing" component={PricingPage} />
        <Route>
          <LandingPage />
        </Route>
      </Switch>
    </WouterRouter>
  );
}

export default App;
