import React from "react";
import "./TaskCard.css";
import Tag from "../Tag/Tag";
import DeleteIcon from "../../assets/icons8-delete-30.png";

const TaskCard = ({ title, tags, handleDelete, index, setActiveCard }) => {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={() => {
        setActiveCard(index);
      }}
      onDragEnd={() => {
        setActiveCard(null);
      }}
    >
      <p className="text">{title}</p>
      <div className="task_card_bottom_line">
        <div className="taskcard-tag">
          {tags.map((tag, index) => (
            <Tag tagName={tag} key={index} select />
          ))}
        </div>
        <div className="taskcard_btn" onClick={() => handleDelete(index)}>
          <img src={DeleteIcon} alt="" className="icon-class" />
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
