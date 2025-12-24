/* eslint-disable react-hooks/set-state-in-effect */
import axios from "axios";
import { BASE_URL } from "../../App";
import type { RedButtonEntry, Scoreboard } from "../../models/models";
import { useEffect, useState } from "react";

const Admin = () => {
  const [events, setEvents] = useState<Map<string, RedButtonEntry>>(new Map());
  const [score, setScore] = useState<Scoreboard[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<{
    name: string;
    id: string;
  }>();
  const [scoreValue, setScoreValue] = useState<number>();

  const getAnswQueue = async () => {
    const result = (await axios.get(`${BASE_URL}host/red-button`)) as {
      data: RedButtonEntry[];
    };

    const currentEvents = new Map(events);
    result.data.forEach((item) => {
      console.log(item, events.has(item.teamId), events.values());
      if (!events.has(item.teamId)) {
        currentEvents.set(item.teamId, item);
      }
    });
    setEvents(currentEvents);
  };

  const getScore = async () => {
    const result = (await axios.get(`${BASE_URL}scoreboard`))
      .data as Scoreboard[];
    setScore(result);
  };

  useEffect(() => {
    getAnswQueue();
    setInterval(() => {
      getAnswQueue();
    }, 1000 * 1);
  }, []);

  useEffect(() => {
    getScore();
    setInterval(() => {
      getScore();
    }, 1000 * 5);
  }, []);

  const getTime = (timestamp: number) => {
    const date = new Date(timestamp);

    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    const pad = (n: number) => String(n).padStart(2, "0");

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };

  const onClearQueue = async () => {
    await axios.delete(`${BASE_URL}host/red-button`);
    setEvents(new Map());
  };

  const onRemoveItem = (id: string) => {
    const currentEvents = new Map(events);
    currentEvents.delete(id);
    setEvents(currentEvents);
  };

  const onScoreSubmit = async () => {
    if (selectedTeam) {
      await axios.post(`${BASE_URL}host/score`, {
        userId: selectedTeam.id,
        delta: scoreValue,
      });
      setSelectedTeam(undefined);
      setScoreValue(undefined);
      getScore();
    }
  };

  return (
    <div>
      <div style={{ padding: 20, border: "2px solid black", marginBottom: 30 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <p style={{ width: "200px" }}>Название</p>
          <p style={{ width: "200px" }}>Время</p>
          <p
            style={{ width: "100px", cursor: "pointer" }}
            onClick={onClearQueue}
          >
            Очистить все
          </p>
        </div>
        {Array.from(events.values()).map((event) => (
          <div style={{ display: "flex", gap: 20 }}>
            <p style={{ width: "200px" }}>{event.taemName}</p>
            <p style={{ width: "200px" }}>{getTime(event.timestamp)}</p>
            <p
              style={{ width: "30px", cursor: "pointer" }}
              onClick={() => onRemoveItem(event.teamId)}
            >
              Х
            </p>
          </div>
        ))}
      </div>

      <div style={{ padding: 20, border: "2px solid black" }}>
        {score.map((item) => (
          <div
            style={{ display: "flex", gap: 20 }}
            onClick={() =>
              setSelectedTeam({ id: item.teamId, name: item.teamName })
            }
          >
            <p>{item.teamName}</p>
            <p>{item.score}</p>
          </div>
        ))}

        {!!selectedTeam && (
          <div>
            <p>{selectedTeam.name}</p>
            <input onChange={(e) => setScoreValue(Number(e.target.value))} />
            <button onClick={onScoreSubmit}>submit</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
