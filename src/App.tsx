import "./App.css";
import { Switch, Route, Redirect } from "react-router-dom";
import CommonHome from "./complex-components/home/home";
import Detail from "./complex-components/detail/detail";
import CommonHeader from "./shared-components/header/header";
import CommonFooter from "./shared-components/footer/footer";
import AllMovies from "./page/allMovies/allMovies";
import { useState } from "react";
import Favourites from "./page/favouritePage/favouritePage";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="App">
      <CommonHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <Switch>
        <Route
          exact
          path="/"
          render={() => <CommonHome searchQuery={searchQuery} />}
        />
        <Route path="/movie/:id" component={Detail} />
        <Route
          path="/movies"
          render={() => <AllMovies searchQuery={searchQuery} />}
        />

        <Route path="/favourites" component={Favourites} />

        <Redirect to="/" />
      </Switch>
      <CommonFooter />
    </div>
  );
}

export default App;
