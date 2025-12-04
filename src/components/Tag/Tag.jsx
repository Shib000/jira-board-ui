import "./Tag.css";
import { tagKeyMap, tagStyle } from "../../constant/constant";

const Tag = ({ tagName, selectedTag, select }) => {
  const key = tagKeyMap[tagName];
  return (
    <>
      <button
        type="button"
        className="tag-list"
        onClick={() => selectedTag(tagName)}
        style={select ? tagStyle[key] : {}}
      >
        {tagName}
      </button>
    </>
  );
};

export default Tag;
