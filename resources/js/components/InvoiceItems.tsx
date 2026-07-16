/*
interface InvoiceItem {
    name: string;
    price: number;
}
*/

import { InvoiceItem } from "@/types/invoice";
import { Button } from "./ui/button";

interface InvoiceItemsProps {
    items: InvoiceItem[];
    onEditAction: (value: number) => void;
    onDeleteAction: (value: number) => void;
}

export default function InvoiceItems({ items, onEditAction, onDeleteAction }: InvoiceItemsProps) {
    return (
        <>
            <h1 className="text-lg font-bold mb-4 mt-4">
                Invoice Items
            </h1>

            <table className="w-full">
                <thead>
                    <tr>
                        <th className="border px-4 py-2">No</th>
                        <th className="border px-4 py-2">Name</th>
                        <th className="border px-4 py-2">Price</th>
                        <th className="border px-4 py-2">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {items.map((item, index) => (
                        <tr key={index}>
                            <td className="border px-4 py-2">
                                {index + 1}
                            </td>

                            <td className="border px-4 py-2">
                                {item.name}
                            </td>

                            <td className="border px-4 py-2">
                                ${item.price.toFixed(2)}
                            </td>
                            <td className="border px-4 py-2">
                                <Button onClick={() => onEditAction(index + 1)} >Edit</Button>

                                <Button onClick={() => onDeleteAction(index + 1)} className="mx-2 text-white bg-orange-500 hover:bg-sky-700">Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
