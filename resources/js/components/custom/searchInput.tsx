import { Button, Input } from '@headlessui/react';
import { router } from '@inertiajs/react';
import { SearchIcon, X } from 'lucide-react';
import React from 'react';

interface SearchTerm {
    search: string;
    perPage: string;
}

interface SearchInputProps {
    searchTerm: SearchTerm;
    setSearchTerm: (key: keyof SearchTerm, value: string) => void;
    route: string;
    defaultPerPage?: string;
}

export default function SearchInput({ searchTerm, setSearchTerm, route, defaultPerPage = '2', }: SearchInputProps) {

    // Update Search term
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm('search', e.target.value);
    };

    // Search
    const handleSearch = () => {
        router.get(route, {
            search: searchTerm.search,
            perPage: searchTerm.perPage,
        });
    };

    // Reset search form
    const handleReset = () => {
        setSearchTerm('search', '');
        setSearchTerm('perPage', defaultPerPage);
        router.get(route, {});
    };

    return (
        <div className='flex w-full justify-start items-center gap-4'>
            <Input
                type="text"
                placeholder="Search ... "
                className="h-10 w-1/2 rounded border px-3 py-2"
                name="search"
                value={searchTerm.search}
                onChange={handleChange}
            />

            <Button
                className="h-10 cursor-pointer rounded bg-blue-600 px-3 text-white hover:bg-blue-700"
                onClick={handleSearch}
            >
                <SearchIcon size={20} />
            </Button>

            <Button
                className="h-10 cursor-pointer rounded bg-red-600 px-3 text-white hover:bg-red-700"
                onClick={handleReset}
            >
                <X size={20} />
            </Button>
        </div>
    );
}
