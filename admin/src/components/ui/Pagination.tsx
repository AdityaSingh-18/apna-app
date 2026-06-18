import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
    page: number;
    totalPages: number;
    setPage: (page: number) => void;
    setPreviousPage: () => void;
    setNextPage: () => void;
}

type PaginationItem = number | 'ellipsis';

export const Pagination = ({
    page,
    totalPages,
    setPage,
    setPreviousPage,
    setNextPage,
}: PaginationProps) => {
    const pages = getPaginationItems(page, totalPages);

    return (
        <div className="flex items-center justify-center">
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    disabled={page === 1}
                    onClick={setPreviousPage}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 transition-colors cursor-pointer hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft size={16} strokeWidth={2.5} />
                    Prev
                </button>

                <div className="flex flex-wrap items-center gap-1">
                    {pages.map((item, i) => {
                        if (item === 'ellipsis') {
                            return (
                                <span
                                    key={`ellipsis-${i}`}
                                    className="flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-bold text-slate-400"
                                >
                                    ...
                                </span>
                            );
                        }

                        const isActive = item === page;

                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => setPage(item)}
                                className={`h-9 min-w-9 rounded-lg px-3 cursor-pointer text-sm font-bold transition-colors cursor-pointer',
                                    ${isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                                    }
                                `}
                            >
                                {item}
                            </button>
                        );
                    })}
                </div>

                <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={setNextPage}
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                    <ChevronRight size={16} strokeWidth={2.5} />
                </button>
            </div>
        </div>
    );
}

function getPaginationItems(
    page: number,
    totalPages: number
): PaginationItem[] {
    if (totalPages <= 7) {
        return Array.from(
            {
                length: totalPages,
            },
            (_, index) => index + 1
        );
    }

    const pages: PaginationItem[] = [];
    const leftSibling = Math.max(page - 1, 1);
    const rightSibling = Math.min(page + 1, totalPages);

    pages.push(1);

    if (leftSibling > 2) {
        pages.push('ellipsis');
    }

    for (let page = leftSibling; page <= rightSibling; page++) {
        if (page !== 1 && page !== totalPages) {
            pages.push(page);
        }
    }

    if (rightSibling < totalPages - 1) {
        pages.push('ellipsis');
    }

    pages.push(totalPages);

    return pages;
}