import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ToDosCard from "./ToDosCard";
import { addPost, editPost } from "../Redux/blogSlice";

const ToDos = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const iseditMode = Boolean(id);
  const post = useSelector((state) => state.blog.posts);
  const existingPost = post.filter((items) => items.id == id);

  return (
    <div className="min-h-screen  py-10 px-4">
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
        Hey Add Some TASK!
      </h1>

      <Formik
        enableReinitialize
        initialValues={{
          task: existingPost[0]?.task || "",
        }}
        onSubmit={(values) => {
          if (iseditMode) {
            return dispatch(editPost({ ...values, id }));
          } else {
            dispatch(addPost({ ...values, id: crypto.randomUUID() }));
          }
        }}
      >
        {({ values, handleChange, handleBlur, handleSubmit }) => (
          <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl flex flex-col gap-6"
          >
            <label className="text-sm font-semibold text-gray-700">
              Add task
            </label>

            <input
              type="text"
              name="task"
              placeholder="Enter your task..."
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.task}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />

            <button
              type="submit"
              className="mt-2 bg-blue-500 text-white font-semibold py-3 rounded-xl hover:bg-blue-600 active:scale-95 transition-all duration-300 shadow-md"
              onClick={() => alert("Your form has been submitted successfully")}
            >
              {iseditMode ? "Update Task" : "Add Task"}
            </button>
          </form>
        )}
      </Formik>

      <div className="mt-10 max-w-lg mx-auto space-y-4">
        {post.map((todo) => (
          <ToDosCard key={todo.id} id={todo.id} task={todo.task} />
        ))}
      </div>
    </div>
  );
};

export default ToDos;
