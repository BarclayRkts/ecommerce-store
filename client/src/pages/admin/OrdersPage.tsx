// src/pages/admin/OrdersPage.tsx

import AdminSidebar from "@/components/admin/Sidebar/AdminSidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const orders = [
  {
    id: "#1001",
    customer: "John Smith",
    total: "$64.00",
    items: 4,
    paymentStatus: "Paid",
    fulfillmentStatus: "Shipped",
  },
  {
    id: "#1002",
    customer: "Sarah Johnson",
    total: "$22.00",
    items: 1,
    paymentStatus: "Paid",
    fulfillmentStatus: "Processing",
  },
  {
    id: "#1003",
    customer: "Michael Brown",
    total: "$48.00",
    items: 1,
    paymentStatus: "Pending",
    fulfillmentStatus: "Pending",
  },
  {
    id: "#1004",
    customer: "Emily Davis",
    total: "$96.00",
    items: 6,
    paymentStatus: "Paid",
    fulfillmentStatus: "Delivered",
  },
];

const OrdersPage = () => {
  return (
    <div className="admin-orders-page">
      <AdminSidebar />

      <main className="admin-orders-page-main">
        <div className="admin-orders-header">
          <div>
            <h1 className="admin-orders-title">Orders</h1>

            <p className="admin-orders-description">
              Manage and track customer orders.
            </p>
          </div>
        </div>

        <div className="admin-orders-table-container">
          <table className="admin-orders-table">
            <thead>
              <tr className="admin-orders-table-header">
                <th className="admin-orders-table-heading">Order ID</th>

                <th className="admin-orders-table-heading">Customer</th>

                <th className="admin-orders-table-heading">Items</th>

                <th className="admin-orders-table-heading">Total</th>

                <th className="admin-orders-table-heading">Payment</th>

                <th className="admin-orders-table-heading">Fulfillment</th>

                <th className="admin-orders-table-heading">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="admin-orders-table-row">
                  <td className="admin-orders-table-id">{order.id}</td>

                  <td className="admin-orders-table-cell">{order.customer}</td>

                  <td className="admin-orders-table-cell">{order.items}</td>

                  <td className="admin-orders-table-cell">{order.total}</td>

                  <td className="admin-orders-table-cell">
                    <Badge
                      className={
                        order.paymentStatus === "Paid"
                          ? "admin-orders-payment-paid"
                          : "admin-orders-payment-pending"
                      }
                    >
                      {order.paymentStatus}
                    </Badge>
                  </td>

                  <td className="admin-orders-table-cell">
                    <Badge variant="secondary">{order.fulfillmentStatus}</Badge>
                  </td>

                  <td className="admin-orders-table-cell">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="admin-orders-pagination">
            <p className="admin-orders-count">
              Showing 1-4 of 4 orders
            </p>

            <div className="admin-orders-page-controls">
              <Button variant="outline" size="sm">
                Previous
              </Button>

              <Button size="sm" className="admin-orders-action">
                1
              </Button>

              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </div>

        {/* Order Detail Preview Card */}

        <div className="admin-orders-details">
          <h2 className="admin-orders-details-title">Order Details</h2>

          <div className="admin-orders-details-grid">
            <div>
              <h3 className="admin-orders-details-label">Customer</h3>

              <p>John Smith</p>
              <p>john@example.com</p>
            </div>

            <div>
              <h3 className="admin-orders-details-label">Shipping Address</h3>

              <p>123 Main Street</p>
              <p>Houston, TX 77001</p>
            </div>
          </div>

          <div className="admin-orders-items">
            <h3 className="admin-orders-items-title">Purchased Items</h3>

            <div className="admin-orders-items-list">
              <div className="admin-orders-item">
                <span>Ceramic Mug × 2</span>
                <span>$32.00</span>
              </div>

              <div className="admin-orders-item">
                <span>Desk Lamp × 1</span>
                <span>$32.00</span>
              </div>
            </div>
          </div>

          <div className="admin-orders-total">
            <span>Total</span>

            <span>$64.00</span>
          </div>

          <div className="admin-orders-actions">
            <Button className="admin-orders-action">
              Mark Shipped
            </Button>

            <Button variant="outline">Refund Order</Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrdersPage;
