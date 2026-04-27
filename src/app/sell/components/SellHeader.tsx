import React from "react";
export default function SellHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-20">
      <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter text-zinc-900 mb-6 leading-[0.9] uppercase italic">
        {title.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {word === "life." ? <span className="text-green-700">{word}</span> : word}{' '}
            {i === 2 && <br className="hidden md:block" />}
          </React.Fragment>
        ))}
      </h1>
      <p className="text-lg md:text-xl text-zinc-500 max-w-2xl leading-relaxed font-medium">
        {description}
      </p>
    </header>
  );
}