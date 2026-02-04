import TemplateCard from "./TemplateCard";
import "./style.css";

const templates = [
  {
    id: 1,
    name: "Landing Page UI",
    image: "https://via.placeholder.com/300",
    file: "/templates/landing-page.zip",
  },
  {
    id: 2,
    name: "Dashboard UI",
    image: "https://via.placeholder.com/300",
    file: "/templates/dashboard-ui.zip",
  },
  {
    id: 3,
    name: "Portfolio UI",
    image: "https://via.placeholder.com/300",
    file: "/templates/portfolio-ui.zip",
  },
];

function App() {
  return (
    <div>
      <h1>Template Showcase</h1>
      <div className="template-container">
        {templates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>
    </div>
  );
}

export default App;
