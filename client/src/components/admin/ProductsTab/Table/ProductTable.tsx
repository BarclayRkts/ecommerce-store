// src/components/admin/ProductTable.tsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getProducts, type ProductPage } from "@/services/admin/productsapi";
import { getImageUrl } from "@/utils/helper";

const ProductTable = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [result, setResult] = useState<{
    key: string;
    data: ProductPage | null;
    error: string | null;
  } | null>(null);
  const navigate = useNavigate();
  const requestKey = `${page}:${pageSize}`;

  useEffect(() => {
    let active = true;
    getProducts(page, pageSize)
      .then((data) => {
        if (active) setResult({ key: requestKey, data, error: null });
      })
      .catch((error) => {
        if (!active) return;
        console.error("Error fetching products:", error);
        setResult({
          key: requestKey,
          data: null,
          error: "Unable to load products.",
        });
      });
    return () => {
      active = false;
    };
  }, [page, pageSize, requestKey]);

  const currentResult = result?.key === requestKey ? result : null;
  const loading = !currentResult;
  const data = currentResult?.data ?? null;
  const error = currentResult?.error ?? null;
  const count = data?.count ?? 0;
  const products = data?.results ?? [];
  const size = pageSize === "all" ? Math.max(count, 1) : Number(pageSize);
  const totalPages = Math.max(1, Math.ceil(count / size));
  const start = (page - 1) * size;

  return (
    <div className="admin-product-table-container">
      <table className="admin-product-table-table">
        <thead>
          <tr className="admin-product-table-header">
            <th className="admin-product-table-heading">Product</th>

            <th className="admin-product-table-heading">Category</th>

            <th className="admin-product-table-heading">Price</th>

            <th className="admin-product-table-heading">Stock</th>

            <th className="admin-product-table-heading">Status</th>

            <th className="admin-product-table-heading">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            const imageUrl = getImageUrl(product.image);
            return (
              <tr key={product.id} className="admin-product-table-row">
                <td className="admin-product-table-cell">
                  <div className="admin-product-table-product">
                    <img
                      src={imageUrl ?? undefined}
                      alt={product.name}
                      className="admin-product-table-image"
                    />

                    <span className="admin-product-table-name">{product.name}</span>
                  </div>
                </td>

                <td className="admin-product-table-cell">{product.category}</td>

                <td className="admin-product-table-cell">${product.price}</td>

                <td className="admin-product-table-cell">{product.stock}</td>

                <td className="admin-product-table-cell">
                  {product.status === "active" ? (
                    <span className="admin-product-table-status-active">
                      Active
                    </span>
                  ) : (
                    <span className="admin-product-table-status-draft">
                      Draft
                    </span>
                  )}
                </td>

                <td className="admin-product-table-cell">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/admin/products/${product.id}`)}
                  >
                    Edit
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="admin-product-table-pagination">
        <p aria-live="polite" className="admin-product-table-count">
          {loading
            ? "Loading products..."
            : (error ??
              `Showing ${count ? start + 1 : 0}-${start + products.length} of ${count} products`)}
        </p>

        <div className="admin-product-table-page-controls">
          <Button
            variant="outline"
            size="sm"
            disabled={loading || page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>

          <span className="admin-product-table-page-label" aria-live="polite">
            {data ? `Page ${page} of ${totalPages}` : `Page ${page}`}
          </span>

          <Button
            variant="outline"
            size="sm"
            disabled={loading || !data?.next}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>

        <div className="admin-product-table-page-size">
          <label htmlFor="products-per-page" className="admin-product-table-page-label">
            Products per page
          </label>
          <select
            id="products-per-page"
            className="admin-product-table-page-size-select"
            value={pageSize}
            onChange={(event) => {
              setPageSize(event.target.value);
              setPage(1);
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="all">All</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
