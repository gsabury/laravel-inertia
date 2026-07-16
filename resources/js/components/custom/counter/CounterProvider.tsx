import { useState } from "react";

import { CounterContext } from "@/contexts/counter/CounterContext";

export function CounterProvider({ children }: { children: React.ReactNode; }) {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount((prev) => prev + 1);
    };

    return (
        <CounterContext.Provider value={{ count: count, increment: increment }}>
            {children}
        </CounterContext.Provider>
    );
}
