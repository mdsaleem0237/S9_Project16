import { useEffect, useState } from "react";
import "./App.css";

const imageUrls = [
//  "/images/img1.jpg",
    "/images/1.jpg",
    "/images/2.jpg",
    "/images/3.jpg",
    "/images/4.jpg",
    "/images/5.jpg",
    "/images/6.jpg",
    "/images/7.jpg",
    "/images/8.jpg",
    "/images/9.jpg",
    "/images/10.jpg",
    "/images/11.jpg",
    "/images/12.jpg",
    "/images/13.jpg",
    "/images/14.jpg",
    
];

const themes = ["dark", "neon", "pastel", "sunset", "cyber"];
const shapes = ["rounded", "circle", "blob", "glass"];

function shuffle(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function App() {
  const [images, setImages] = useState<string[]>([]);
  const [theme, setTheme] = useState(randomItem(themes));
  const [shape, setShape] = useState(randomItem(shapes));

  useEffect(() => {
    setImages(shuffle(imageUrls));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTheme(randomItem(themes));
      setShape(randomItem(shapes));
      setImages(shuffle(imageUrls));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`container ${theme}`}>
      {images.slice(0, 25).map((url, index) => (
        <img
          key={index}
          src={url}
          className={`floating-image ${shape}`}
          style={{
            top: `${Math.random() * 85}%`,
            left: `${Math.random() * 85}%`,
            animationDelay: `${Math.random() * 2}s`,
          }}
          alt=""
        />
      ))}
    </div>
  );
}

export default App;