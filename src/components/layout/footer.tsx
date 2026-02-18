'use client';

import { useState, useEffect } from 'react';

export function Footer() {
  const [year, setYear] = useState<number>();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="text-center py-8 text-muted-foreground text-sm">
      <p>&copy; {year} CineView. All rights reserved.</p>
    </footer>
  );
}
