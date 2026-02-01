import BlogCard from "./BlogCard";
import "./App.css";

function App() {
  const blogs = [
    {
      title: "What is AI?",
      content: "AI allows machines to think and learn like humans."
    },
    {
      title: "AI in Daily Life",
      content: "AI is used in mobile phones, cars, and smart assistants."
    },
    {
      title: "AI and Future Jobs",
      content: "AI will create new job opportunities and skills."
    }
  ];

  return (
    <div>
      <header className="header">
        <h1>🤖 AI Blogs</h1>
        <p>Explore the world of Artificial Intelligence</p>
      </header>

      <div className="blog-container">
        {blogs.map((blog, index) => (
          <BlogCard key={index} blog={blog} />
        ))}
      </div>
    </div>
  );
}

export default App;
