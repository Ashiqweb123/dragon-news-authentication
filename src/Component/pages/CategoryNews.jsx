import React, { Suspense, useEffect, useState } from "react";
import Categories from "../HomeLayout/Categories";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../HomeLayout/NewsCard";

const CategoryNews = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [category, setCategory] = useState([]);
  useEffect(() => {
    if (id == "0") {
      setCategory(data);
      return;
    } else if (id == "1") {
      const filteredData = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategory(filteredData);
      return;
    } else {
      const filteredData = data.filter((news) => news.category_id == id);
      setCategory(filteredData);
    }
  }, [data, id]);

  console.log(id, data);
  return (
    <div>
      <h2 className="font-bold">
        Total{" "}
        <span className="text-red-500 font-extrabold">{category.length}</span>{" "}
        news found
      </h2>
      <div>
        {category.map((news) => (
          <NewsCard news={news}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default CategoryNews;
