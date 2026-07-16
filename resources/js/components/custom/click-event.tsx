
interface ClickEventProps {
    //onClickEvent: (value: string) => void;
    onClickEvent: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

import { Button } from "../ui/button";

export default function ClickEvent(props: ClickEventProps) {
    const { onClickEvent } = props;
    return (
        <>
            <Button
                className="mt-3 p-3 text-xs text-white bg-red-600 rounded hover:bg-red-700 cursor-pointer"
                onClick={onClickEvent}>
                click Event
            </Button>
        </>
    );
}
