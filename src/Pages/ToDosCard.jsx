import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { deletePost } from "../Redux/blogSlice.js";

const ToDosCard = ({ id, task }) => {
  const dispatch = useDispatch();
  const nav = useNavigate();

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg shadow-sm">
      {/* Task */}
      <h3 className="text-lg font-semibold">{task}</h3>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => nav(`/ToDos/${id}`)}
          className="text-green-600 hover:text-green-800"
          title="Edit"
        >
          <FiEdit2 size={20} />
        </button>

        <button
          onClick={() => dispatch(deletePost(id))}
          className="text-red-600 hover:text-red-800"
          title="Delete"
        >
          <FiTrash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default ToDosCard;
