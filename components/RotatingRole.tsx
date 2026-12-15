"use client";

import { useEffect, useState } from "react";

export default function RotatingRole({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <span className="rotate-box role-word" key={index}>
      {roles[index]}
    </span>
  );
}
