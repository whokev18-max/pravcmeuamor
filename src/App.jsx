import React from "react";

export default function RomanticSite() {
  const [opened, setOpened] = React.useState(false);

  const hearts = Array.from({ length: 30 });

  return (
    <div className="container">
      {!opened ? (
        <div className="start-screen">
          {hearts.map((_, i) => (
            <div
              key={i}
              className="heart"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            >
              ❤️
            </div>
          ))}

          <h1>Clica aqui amor 😞❤️</h1>

          <button onClick={() => setOpened(true)}>
            Clique aqui ❤️
          </button>
        </div>
      ) : (
        <div className="message-screen">
          <audio autoPlay loop>
            <source src="/musica.mp3" type="audio/mpeg" />
          </audio>

          <div className="message-box">
            <h2>Pra você...</h2>

            <p>
              Volta comigo amor…
              <br />
              Vamos ser felizes juntos de novo ❤️
            </p>
          </div>
        </div>
      )}
    </div>
  );
}