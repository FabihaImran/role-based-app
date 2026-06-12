import React from 'react';

const orders = [
  { id: '#1041', customer: 'John Doe',    total: '$79.98', status: 'Shipped'   },
  { id: '#1042', customer: 'Jane Smith',  total: '$29.99', status: 'Pending'   },
  { id: '#1043', customer: 'Ali Hassan',  total: '$64.98', status: 'Delivered' },
];

function Orders() {
  const statusColor = { Shipped: '#6366f1', Pending: '#f59e0b', Delivered: '#10b981' };
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Orders</h1>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Recent customer orders.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {orders.map(o => (
          <div key={o.id} style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{o.id}</span>
              <span style={{ color: '#64748b', fontSize: 13, marginLeft: 12 }}>{o.customer}</span>
            </div>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <span style={{ color: '#10b981', fontWeight: 700 }}>{o.total}</span>
              <span style={{ color: statusColor[o.status], fontSize: 13, fontWeight: 600 }}>{o.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;