import axios from "axios";
import React, { useEffect, useState } from "react";
import type { LoginRequest, LoginResponse } from "../../models/models";
import { useNavigate } from "react-router-dom";
import { AppRoutes, BASE_URL, TEAM_ID_KEY } from "../../App";

enum PageType {
  LOGIN = "LOGIN",
  REG = "REG",
}

const buttonStyle: React.CSSProperties = {
  fontWeight: 700,
  fontSize: 30,
  padding: 20,
  borderRadius: 10,
  border: "1px solid #8c8b8b",
  whiteSpace: "pre-wrap",
  cursor: "pointer",
};

const errorButtonStyle: React.CSSProperties = {
  ...buttonStyle,
  borderColor: "red",
};

const Login = () => {
  const navigate = useNavigate();

  const [pageType, setPageType] = useState<PageType>();
  const [teamName, setTeamName] = useState("");
  const [isError, setIsError] = useState(false);

  const onRedirect = () => {
    navigate(AppRoutes.PLAYER);
  };

  const onPageTypeChange = (type: PageType) => {
    setPageType(type);
  };

  const onSubmit = async () => {
    const url = `${BASE_URL}${
      pageType === PageType.LOGIN ? "login" : "register"
    }`;

    try {
      const result = await axios.post<LoginRequest, LoginResponse>(url, {
        teamName: teamName,
      });
      console.log(result);

      sessionStorage.setItem(TEAM_ID_KEY, result.data.teamId);
      onRedirect();
    } catch {
      setIsError(true);
    }
  };

  const onTeamNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTeamName(e.target.value);
    setIsError(false);
  };

  useEffect(() => {
    const teamId = sessionStorage.getItem(TEAM_ID_KEY);

    if (teamId) {
      onRedirect();
    }
  }, []);

  return (
    <div>
      {!pageType && (
        <div style={{ display: "flex", flexDirection: "column", gap: "50px" }}>
          <p style={buttonStyle} onClick={() => onPageTypeChange(PageType.REG)}>
            Я тут впервые
          </p>
          <p
            style={buttonStyle}
            onClick={() => onPageTypeChange(PageType.LOGIN)}
          >
            Вернуться в игру
          </p>
        </div>
      )}

      {!!pageType && (
        <div style={{ display: "flex", flexDirection: "column", gap: "50px" }}>
          <input
            style={isError ? errorButtonStyle : buttonStyle}
            onChange={onTeamNameChange}
          />
          <p style={buttonStyle} onClick={onSubmit}>
            Ввод
          </p>
          {isError && pageType === PageType.LOGIN && (
            <p style={{ color: "red" }}>Неверное имя команды</p>
          )}
          {isError && pageType === PageType.REG && (
            <p style={{ color: "red" }}>
              Команда с таким именем уже существует
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Login;
