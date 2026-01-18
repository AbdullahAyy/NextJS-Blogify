interface PaginationProps {
    pageNumber: number;
    totalPages: number;
    basePath?: string;
    siblingCount?: number; // aktif sayfanın sağ-sol kaç sayfa gösterileceği
}

const Pagination: React.FC<PaginationProps> = ({
   pageNumber,
   totalPages,
   basePath = "/page",
   siblingCount = 2, // default 1 sayfa sol ve sağ
}) => {
    if (totalPages <= 1) return null;

    const pages: (number | string)[] = [];

    const startPage = Math.max(1, pageNumber - siblingCount);
    const endPage = Math.min(totalPages, pageNumber + siblingCount);

    // Başlangıç sayfası
    if (startPage > 1) {
        pages.push(1);
        if (startPage > 2) pages.push("…");
    }

    // Orta sayfalar
    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    // Bitiş sayfası
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) pages.push("…");
        pages.push(totalPages);
    }

    return (
        <div className="flex justify-center mt-8 gap-2 flex-wrap">
            {pageNumber > 1 && (
                <a
                    href={`${basePath}/${pageNumber - 1}`}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
                >
                    Önceki
                </a>
            )}

            {pages.map((num, idx) =>
                    typeof num === "number" ? (
                        <a
                            key={idx}
                            href={`${basePath}/${num}`}
                            className={`px-4 py-2 rounded transition ${
                                num === pageNumber ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"
                            }`}
                        >
                            {num}
                        </a>
                    ) : (
                        <span key={idx} className="px-2 py-2 text-gray-500 select-none">
            {num}
          </span>
                    )
            )}

            {pageNumber < totalPages && (
                <a
                    href={`${basePath}/${pageNumber + 1}`}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
                >
                    Sonraki
                </a>
            )}
        </div>
    );
};

export default Pagination;
