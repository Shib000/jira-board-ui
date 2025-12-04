import React, { useEffect, useState } from "react";
import "./App.css";
import TaskForm from "./components/taskform/TaskForm";
import TaskColumn from "./components/TaskColumn/TaskColumn";
import TickIcon from "./assets/check.png";

const existingTask = localStorage.getItem("tasks");
const App = () => {
  const [tasks, setTasks] = useState(JSON.parse(existingTask) || []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const [activeCard, setActiveCard] = useState(null);

  const handleDelete = (tIndex) => {
    const updatedTask = tasks.filter((task, index) => index != tIndex);
    setTasks(updatedTask);
  };

  const onDrop = (status, position) => {
    console.log(
      `${activeCard} is going to place in ${status} and at position${position}`
    );
    if (activeCard === undefined || activeCard === null) return;
    const taskToMove = tasks[activeCard];
    const upDatedTasks = tasks.filter((task, index) => index != activeCard);
    upDatedTasks.splice(position, 0, {
      ...taskToMove,
      status: status,
    });
    setTasks(upDatedTasks);
  };
  return (
    <div className="app">
      <h1 style={{ textAlign: "center", margin: "50px" }}>Jira Board</h1>
      <TaskForm setTasks={setTasks} />

      <main className="app-main">
        <TaskColumn
          title="Ready For Development"
          tasks={tasks}
          status="Ready For Development"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="In Progress"
          tasks={tasks}
          status="In Progress"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="Ready For Test"
          tasks={tasks}
          status="Ready For Test"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
        <TaskColumn
          title="Closed"
          icon={TickIcon}
          tasks={tasks}
          status="Closed"
          handleDelete={handleDelete}
          setActiveCard={setActiveCard}
          onDrop={onDrop}
        />
      </main>
    </div>
  );
};

export default App;
