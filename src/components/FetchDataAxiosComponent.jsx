import React, { useState, useEffect } from "react";
import axios from "axios";

function FetchDataComponent() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [id, setId] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        setData(res.data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, [id]); 

  return (
    <div>
      <h2>FetchDataComponent</h2>
      <button onClick={() => setId((n) => n + 1)}>Далі</button>
      
      {error && <p>Сталася помилка: {error}</p>}
      {data ? (
        <div>
          <p><b>ID:</b> {data.id}</p>
          <p><b>Заголовок:</b> {data.title}</p>
          <p><b>Текст:</b> {data.body}</p>
        </div>
      ) : (
        <p>Дані завантажуються...</p>
      )}
    </div>
  );
}

export default FetchDataComponent;
