import { useContext } from "react";

import { CounterContext } from "@/contexts/counter/CounterContext";

export default function CounterButtons() {

    const context = useContext(CounterContext);

    if (!context) return null;

    return (
        <button onClick={context.increment}>
            Increment
        </button>
    );
}
