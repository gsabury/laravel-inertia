import { useContext } from "react";

import { CounterContext } from "@/contexts/counter/CounterContext";

export default function CounterDisplay() {

    const context = useContext(CounterContext);

    if (!context) return null;

    return <h1>Count: {context.count}</h1>;
}
