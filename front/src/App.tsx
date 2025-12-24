import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Score from "./pages/Score";
import PlayerPage from "./pages/PlayerPage";
import Intro from "./pages/Intro";
import Admin from "./pages/Admin";
import QTable from "./pages/QTable/QTable";

export enum AppRoutes {
  LOGIN = "/",
  SCORE = "/score",
  PLAYER = "/player",
  INTRO = "/intro",
  ADMIN = "/admin",
  QTABLE = "/8909fcb4-aa7b-47a3-8253-42994e643a8a",
}

export const BASE_URL = "http://192.168.1.187:3000/";
export const TEAM_ID_KEY = "teamIdKey";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path={AppRoutes.LOGIN} element={<Login />} />
          <Route path={AppRoutes.SCORE} element={<Score />} />
          <Route path={AppRoutes.PLAYER} element={<PlayerPage />} />
          <Route path={AppRoutes.INTRO} element={<Intro />} />
          <Route path={AppRoutes.ADMIN} element={<Admin />} />
          <Route path={AppRoutes.QTABLE} element={<QTable />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
