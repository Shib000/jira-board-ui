import "./TaskForm.css";
import Tag from "../Tag/Tag";
import { useState } from "react";

const TaskForm = ({ setTasks }) => {
  const [taskData, setTaskData] = useState({
    task: "",
    status: "Ready For Development",
    tags: [],
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    setTasks((prev) => {
      return [...prev, taskData];
    });
    setTaskData({ task: "", status: "Ready For Development", tags: [] });
  };

  const selectedTag = (tag) => {
    setTaskData((prev) => {
      const isSelected = prev.tags.includes(tag);
      const tags = isSelected
        ? prev.tags.filter((item) => item != tag)
        : [...prev.tags, tag];
      return { ...prev, tags };
    });
    // console.log(tag);
    // if (taskData.tags.some((item) => item === tag)) {
    //   const filterTags = taskData.tags.filter((item) => item != tag);
    //   setTaskData((prev) => {
    //     return {
    //       ...prev,
    //       tags: filterTags,
    //     };
    //   });
    // } else {
    //   setTaskData((prev) => {
    //     return {
    //       ...prev,
    //       tags: [...prev.tags, tag],
    //     };
    //   });
    // }
  };
  const checkTag = (tag) => {
    return taskData.tags.some((item) => item === tag);
  };
  console.log(taskData);
  return (
    <header className="app-header">
      <form className="form-wrapper" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Task Here"
          className="input-section"
          name="task"
          onChange={handleChange}
          value={taskData.task}
        />
        <div className="task_form_button">
          <div>
            <Tag
              tagName="DEV"
              selectedTag={selectedTag}
              select={checkTag("DEV")}
            />
            <Tag
              tagName="QA"
              selectedTag={selectedTag}
              select={checkTag("QA")}
            />
            <Tag
              tagName="PRODUCT OWNER"
              selectedTag={selectedTag}
              select={checkTag("PRODUCT OWNER")}
            />
          </div>
          <div>
            <select
              className="status-tag"
              name="status"
              onChange={handleChange}
              value={taskData.status}
            >
              <option value="Ready For Development">
                Ready For Development
              </option>
              <option value="In Progress">In Progress</option>
              <option value="Ready For Test">Ready For Test</option>
              <option value="Closed">Closed</option>
            </select>
            <button type="submit" className="btn">
              + Add
            </button>
          </div>
        </div>
      </form>
    </header>
  );
};

export default TaskForm;
