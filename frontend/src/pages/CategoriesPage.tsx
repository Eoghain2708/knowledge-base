import { useEffect, useState } from "react";
import getCategories from "../api/categories";
import type Category from "../types/category";
import { Link } from "react-router-dom";
import Folder from "../../src/folder.png";
import { createCategory } from "../api/categories";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCategoryButton, setShowCategoryButton] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch {
        console.log("Cannot load categories");
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  const handleShowForm = () => {
    if (showForm) {
      setShowForm(false);
    } else {
      setShowForm(true);
    }
  };

  const handleShowCategoryButton = () => {
    if (showCategoryButton) {
      setShowCategoryButton(false);
    } else {
      setShowCategoryButton(true);
    }
  };

  const handleClick = () => {
    handleShowForm();
    handleShowCategoryButton();
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const category = await createCategory(name);
    setShowCategoryButton(true);
    setName("");
    setShowForm(false);
    setCategories((prev) => [...prev, category]);
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!categories || categories.length < 1) {
    return (
      <>
        <h1>No categories found</h1>
        <div
          className="rounded-full 
            flex flex-col-reverse
            justify-center
            items-center
            py-5 text-center
            ring-2 
            ring-gray-700/5
            transition-shadow duration-150 hover:shadow-lg hover:ring-indigo-500 hover:shadow-purple-300"
        >
          <div className="flex flex-col items-center">
            {!showForm ? (
              <button
                onClick={handleClick}
                className="bg-linear-65 from-indigo-400 to-pink-400 py-2 px-8 rounded-4xl text-5xl"
              >
                +
              </button>
            ) : (
              <>
                <form onSubmit={handleSubmit}>
                  <input
                    name="name"
                    placeholder="name of category"
                    className="text-center py-2 px-3 rounded-lg border-b border-pink-400 focus:outline-none my-5"
                    onChange={(e) => setName(e.target.value)}
                  ></input>
                  <button className="bg-linear-65 from-indigo-400 to-pink-400 py-2 px-8 rounded-4xl mb-4">
                    Submit
                  </button>
                </form>
                <button
                  type="submit"
                  onClick={handleClick}
                  className="text-2xl bg-red-400 rounded-full px-3 py-1 hover:bg-red-500"
                >
                  ✖
                </button>
              </>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>My Notes</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 w-5/6 mt-10">
        <div
          className="rounded-full 
            flex flex-col-reverse
            justify-center
            items-center
            py-5 text-center
            ring-2 
            ring-gray-700/5
            transition-shadow duration-150 hover:shadow-lg hover:ring-indigo-500 hover:shadow-purple-300"
        >
          <div className="flex flex-col items-center">
            {!showForm ? (
              <button
                onClick={handleClick}
                className="bg-linear-65 from-indigo-400 to-pink-400 py-2 px-8 rounded-4xl text-5xl"
              >
                +
              </button>
            ) : (
              <>
                <form onSubmit={handleSubmit}>
                  <input
                    name="name"
                    placeholder="name of category"
                    className="text-center py-2 px-3 rounded-lg border-b border-pink-400 focus:outline-none my-5"
                    onChange={(e) => setName(e.target.value)}
                  ></input>
                  <button className="bg-linear-65 from-indigo-400 to-pink-400 py-2 px-8 rounded-4xl mb-4">
                    Submit
                  </button>
                </form>
                <button
                  type="submit"
                  onClick={handleClick}
                  className="text-2xl bg-red-400 rounded-full px-3 py-1 hover:bg-red-500"
                >
                  ✖
                </button>
              </>
            )}
          </div>
        </div>
        {categories.map((c) => (
          <Link
            to={`/${c.slug}`}
            key={c.id}
            className="rounded-full 
            py-5 text-center
            ring-2 
            ring-gray-700/5
            transition-shadow duration-150 hover:shadow-lg hover:ring-indigo-500 hover:shadow-purple-300"
          >
            <div className="flex flex-col items-center justify-center">
              <img src={Folder} className="scale-60" />
              <p className="capitalize">{c.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
