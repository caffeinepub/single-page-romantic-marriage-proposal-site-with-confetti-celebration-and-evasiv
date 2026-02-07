export default function HeartBackground() {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    size: Math.random() * 20 + 20,
    animationClass: ['animate-float', 'animate-float-slow', 'animate-float-fast'][Math.floor(Math.random() * 3)],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute ${heart.animationClass}`}
          style={{
            left: heart.left,
            bottom: `${Math.random() * 100}%`,
            fontSize: `${heart.size}px`,
            animationDelay: heart.animationDelay,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
