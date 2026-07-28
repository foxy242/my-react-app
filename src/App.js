import logo from './logo.svg';
import './App.css';

function App() {
  const name = "Георгій";

  const imageUrl =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600";

  const imageAlt = "Красивий пейзаж";

  const site = {
    name: "Google",
    url: "https://www.google.com/",
  };

  const num1 = 15;
  const num2 = 25;
  const sum = num1 + num2;

  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <div className="App">
      <h1>{name}</h1>

      <p>Ласкаво просимо до нашого сайту!</p>

      <img
        src={imageUrl}
        alt={imageAlt}
        width="400"
      />

      <p>
        Улюблений сайт:{" "}
        <a href={site.url} target="_blank" rel="noreferrer">
          {site.name}
        </a>
      </p>

      <p>
        Сума чисел {num1} + {num2} = {sum}
      </p>

      <h2>Кольори</h2>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;