import { createRoot } from "react-dom/client";
import App from "./app/App"; // .tsx extension yahan se hata di gayi hai
import "./styles/index.css";

// React application ko root element mein render karna
createRoot(document.getElementById("root")).render(<App />);