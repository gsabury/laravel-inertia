
import { Link } from "@inertiajs/react";

import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';

interface LinkProps {
    active: boolean;
    label: string;
    url: string | null;
}

interface PagainationData {
    links: LinkProps[]
    from: number;
    to: number;
    total: number;
}

interface PagainationProps {
    products: PagainationData;
    perPage: string;
    onPerPageChange: (value: string) => void;
    totalCount: number;
    filteredCount: number;
    search: string;
}

//export const Pagination = ({ products, perPage, onPerPageChange }: PagainationProps) => {
export const Pagination = (props: PagainationProps) => {

    // console.log(props);


    const { products, perPage, onPerPageChange, totalCount, filteredCount, search } = props;

    //console.log(filteredCount, ' ', products.to)

    //console.log("perPage", perPage);


    return (
        <div className="flex gap-1  justify-between justify-items-center">
            {search ?
                (<p>
                    Showing
                    <strong> {filteredCount} </strong>
                    result{filteredCount !== 1 ? 's ' : ' '}
                    out of
                    <strong> {totalCount} </strong>
                    entr{totalCount !== 1 ? 'ies' : 'y'}
                </p>
                ) : (
                    <p>
                        Showing
                        <strong> {products.from} </strong>
                        to
                        <strong> {products.to} </strong>
                        out of
                        <strong> {products.total} </strong>
                        entr{totalCount !== 1 ? 'ies' : 'y'}
                    </p>
                )
            }

            {/* Select Per Page */}
            <div className="flex items-center gap-2">
                <span className="text-sm">Row Per Page: </span>
                <Select value={perPage} onValueChange={onPerPageChange}>
                    <SelectTrigger className="w-[90px]">
                        <SelectValue placeholder="Row" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="15">15</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                        <SelectItem value="-1">All</SelectItem>
                    </SelectContent>
                </Select>
            </div>


            <div className="flex gap-1  justify-center justify-items-center">
                {products.links.map((link, index) =>
                    <Link
                        className={`px-3 py-2 border rounded ${link.active ? 'bg-black text-white' : ''}`}
                        href={link.url || '#'}
                        key={index}
                        dangerouslySetInnerHTML={{ __html: link.label }} />
                )}
            </div>
        </div>
    );
}
