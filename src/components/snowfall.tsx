export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {Array.from({ length: 36 }, (_, index) => {
        const left = (index * 37) % 101;
        const size = 2 + (index % 4);
        const duration = 12 + (index % 8) * 1.5;
        const delay = -((index * 5) % 2000) / 1000;
        const opacity = 0.45 + (index % 4) * 0.12;

        return (
          <span
            key={index}
            className="snowfall__flake"
            style={{
              left: `${left}%`,
              top: "-8vh",
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
