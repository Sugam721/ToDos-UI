export const setData = (posts) => {
  localStorage.setItem("posts", JSON.stringify(posts));
};

export const getData = () => {
  const data = localStorage.getItem("posts");
  return data ? JSON.parse(data) : [];
};
