/* eslint-disable @typescript-eslint/no-wrapper-object-types */
/* eslint-disable react-hooks/set-state-in-effect */
import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  GameSections,
  gameSectionsNames,
  type Question,
} from "../../models/models";
import { BASE_URL } from "../../App";

const tableLine: React.CSSProperties = {
  display: "flex",
  marginBottom: 1,
};

const tableCell: React.CSSProperties = {
  border: "3px solid #000",
  fontSize: 50,
  width: 120,
  height: 120,
  marginLeft: 1,
  fontWeight: 500,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

const nameCell: React.CSSProperties = {
  width: 250,
  height: 120,
  fontWeight: 700,
  fontSize: 32,
  padding: "0 20px",
  cursor: "default",
};

interface Props {
  questions: Question[];
  section: GameSections;
  onCellClick: (section: GameSections, question: Question) => void;
  disabledQs: string[];
}

const TableLine = ({ questions, section, onCellClick, disabledQs }: Props) => {
  const sectionName = gameSectionsNames[section];
  const disabledStyles: React.CSSProperties = {
    cursor: "not-allowed",
    backgroundColor: "#c2bebe",
  };

  console.log("disabledQs", disabledQs);

  return (
    <div style={tableLine}>
      <div style={{ ...tableCell, ...nameCell }}>
        <p>{sectionName}</p>
      </div>
      {questions.map((item) => (
        <div
          key={`${sectionName}_${item.id}`}
          style={{
            ...tableCell,
            ...(disabledQs.includes(item.id.toString()) ? disabledStyles : {}),
          }}
          onClick={() =>
            !disabledQs.includes(item.id.toString()) &&
            onCellClick(section, item)
          }
        >
          <p>{item.score}</p>
        </div>
      ))}
    </div>
  );
};

const QTable = () => {
  const [questions, setQuestions] =
    useState<Record<GameSections, Question[]>>();
  const [currentQuestion, setCurrentQuestion] = useState<{
    section: GameSections;
    question: Question;
  }>();
  const [isAnswerOpen, setIsAnswerOpen] = useState(false);
  const [disabledQuestions, setDisabledQuestions] = useState<
    Record<GameSections, string[]>
  >({
    ANSWER_AT_RANDOM: [],
    CINEMA: [],
    TRUE_CRIME: [],
    MUSIC: [],
    CONSPIRACY: [],
    TRADITIONS: [],
  });

  const getTable = async () => {
    const result = await axios.get<Record<GameSections, Question[]>>(
      `${BASE_URL}questions`,
    );
    setQuestions(result.data);
  };

  useEffect(() => {
    getTable();
  }, []);

  const onCellClick = (section: GameSections, question: Question) => {
    setCurrentQuestion({ question, section });
  };

  const onModalClose = () => {
    setCurrentQuestion(undefined);
    setIsAnswerOpen(false);
  };

  const onShowAnswer = () => {
    console.log("here", currentQuestion);

    if (currentQuestion) {
      const id = currentQuestion?.question.id;
      const disIds = disabledQuestions[currentQuestion?.section];
      setDisabledQuestions({
        ...disabledQuestions,
        [currentQuestion.section]: [...disIds, id.toString()],
      });
      setIsAnswerOpen(true);
    }
  };

  return (
    <div style={{ backgroundColor: "#fafcfc" }}>
      {!!questions && (
        <>
          <TableLine
            section={GameSections.ANSWER_AT_RANDOM}
            questions={questions?.ANSWER_AT_RANDOM}
            disabledQs={disabledQuestions.ANSWER_AT_RANDOM}
            onCellClick={onCellClick}
          />
          <TableLine
            section={GameSections.CINEMA}
            questions={questions?.CINEMA}
            disabledQs={disabledQuestions.CINEMA}
            onCellClick={onCellClick}
          />
          <TableLine
            section={GameSections.TRUE_CRIME}
            questions={questions?.TRUE_CRIME}
            disabledQs={disabledQuestions.TRUE_CRIME}
            onCellClick={onCellClick}
          />
          <TableLine
            section={GameSections.MUSIC}
            questions={questions?.MUSIC}
            disabledQs={disabledQuestions.MUSIC}
            onCellClick={onCellClick}
          />
          <TableLine
            section={GameSections.CONSPIRACY}
            questions={questions?.CONSPIRACY}
            disabledQs={disabledQuestions.CONSPIRACY}
            onCellClick={onCellClick}
          />
          <TableLine
            section={GameSections.TRADITIONS}
            questions={questions?.TRADITIONS}
            disabledQs={disabledQuestions.TRADITIONS}
            onCellClick={onCellClick}
          />
        </>
      )}

      {!!currentQuestion && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            translate: "-50% -50%",
            height: "80vh",
            width: "80vw",
            zIndex: 100,
          }}
        >
          <div
            style={{
              height: "100%",
              width: "100%",
              backgroundColor: "#fcfafa",
              borderRadius: 20,
              border: "2px solid #8c8b8b",
            }}
          >
            <p
              style={{
                position: "absolute",
                top: 30,
                right: 30,
                cursor: "pointer",
              }}
              onClick={onModalClose}
            >
              X
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
                padding: 50,
              }}
            >
              <p style={{ fontWeight: 700, fontSize: 40, marginBottom: 50 }}>
                {gameSectionsNames[currentQuestion.section]}{" "}
                {currentQuestion.question.score}
              </p>
              <p style={{ fontWeight: 600, fontSize: 30, marginBottom: 50 }}>
                {currentQuestion.question.text}
              </p>
              {currentQuestion.question.variants && (
                <div
                  style={{
                    width: "80%",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 20,
                    marginBottom: 50,
                  }}
                >
                  {currentQuestion.question.variants.map((variant) => (
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: 30,
                        padding: 20,
                        borderRadius: 10,
                        border: "1px solid #8c8b8b",
                      }}
                    >
                      {variant}
                    </p>
                  ))}
                </div>
              )}

              <div>
                {isAnswerOpen ? (
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: 30,
                      padding: 20,
                      borderRadius: 10,
                      border: "1px solid #8c8b8b",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {currentQuestion.question.answer}
                  </p>
                ) : (
                  <p
                    style={{
                      fontWeight: 700,
                      fontSize: 30,
                      padding: 20,
                      borderRadius: 10,
                      border: "1px solid #8c8b8b",
                      whiteSpace: "pre-wrap",
                    }}
                    onClick={onShowAnswer}
                  >
                    Показать ответ
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QTable;
