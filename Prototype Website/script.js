const blogs = [
  {
    title: "What is Artificial Intelligence?",
    content: "Artificial Intelligence is the simulation of human intelligence in machines."
  },
  {
    title: "Future of AI in Healthcare",
    content: "AI helps doctors with diagnosis, medical imaging, and patient care."
  },
  {
    title: "AI in Education",
    content: "AI-powered tools personalize learning and improve student engagement."
  }
];

const container = document.getElementById("blogContainer");

blogs.forEach(blog => {
  const card = document.createElement("div");
  card.className = "blog-card";
  card.innerHTML = `
    <h3>${blog.title}</h3>
    <p>${blog.content}</p>
  `;
  container.appendChild(card);
});
