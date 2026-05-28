/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState, type CSSProperties } from "react";
import { AppRoutes, BASE_URL, TEAM_ID_KEY } from "../../App";
import axios from "axios";
import useSound from "use-sound";
import sound from "../../../public/sound.mp3";
import { useNavigate } from "react-router-dom";

const redButtonStyle: CSSProperties = {
  width: "280px",
  height: "280px",
  borderRadius: "50%",
  background: "radial-gradient(circle at top, #ff4d4d, #b30000)",
  border: "6px solid #7a0000",

  boxShadow: `
    0 14px 0 #7a0000,
    0 18px 30px rgba(0, 0, 0, 0.6)
  `,

  cursor: "pointer",
  outline: "none",
  userSelect: "none",

  fontSize: "32px",
  fontWeight: 700,
  color: "#fff",
  textTransform: "uppercase",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  transition: "transform 0.08s ease, box-shadow 0.08s ease",
  outlineWidth: 0,
};

const redButtonActiveStyle: CSSProperties = {
  transform: "translateY(10px)",
  boxShadow: `
    0 4px 0 #7a0000,
    0 8px 12px rgba(0, 0, 0, 0.6)
  `,
};

const teamNameStyle: CSSProperties = {
  fontSize: 40,
  fontWeight: 600,
  marginBottom: 40,
};

const scoreStyle: CSSProperties = {
  fontSize: 30,
  fontWeight: 500,
  marginBottom: 40,
};

const PlayerPage = () => {
  const navigate = useNavigate();
  const [play] = useSound(sound);
  const [isPressed, setIsPressed] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [score, setScore] = useState(0);
  const [teamId, setTeamId] = useState("");

  const getTeamInfo = async () => {
    const teamId = sessionStorage.getItem(TEAM_ID_KEY);

    if (teamId) {
      const url = `${BASE_URL}teamInfo`;
      const result = await axios.post<
        { teamId: string },
        { data: { teamName: string; score: number } }
      >(url, { data: { teamId } });
      setTeamName(result.data.teamName);
      setScore(result.data.score);
      setTeamId(teamId);
    }
  };

  const onPress = async () => {
    play();
    const url = `${BASE_URL}red-button`;
    await axios.post(url, { teamId: teamId });
  };

  useEffect(() => {
    getTeamInfo();
  }, []);

  useEffect(() => {
    setInterval(() => {
      getTeamInfo();
    }, 1000 * 10);
  }, []);

  useEffect(() => {
    if (isPressed) {
      onPress();
    }
  }, [isPressed]);

  return (
    <div>
      <p style={teamNameStyle}>{teamName}</p>
      <p style={scoreStyle}>{score}</p>
      <button
        style={
          isPressed
            ? { ...redButtonStyle, ...redButtonActiveStyle }
            : redButtonStyle
        }
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onTouchStart={() => setIsPressed(true)}
        onTouchEnd={() => setIsPressed(false)}
      ></button>

      <button
        style={{ marginTop: "300px" }}
        onClick={() => {
          sessionStorage.clear();
          navigate(AppRoutes.LOGIN);
        }}
      >
        оно само сломалось
      </button>
    </div>
  );
};

export default PlayerPage;
