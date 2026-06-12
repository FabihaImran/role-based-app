import React from 'react';

const products = [
  { id: 1, name: 'Wireless Keyboard', price: '$49.99', stock: 120 },
  { id: 2, name: 'USB-C Hub',         price: '$29.99', stock: 55  },
  { id: 3, name: 'Monitor Stand',     price: '$34.99', stock: 30  },
];

function Products() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: '#e2e8f0', marginBottom: 6 }}>Products</h1>
      <p style={{ color: '#64748b', marginBottom: 24, fontSize: 14 }}>Your product catalog.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {products.map(p => (
          <div key={p.id} style={{ background: '#1a1d27', border: '1px solid #2d3148', borderRadius: 10, padding: '18px 16px' }}>
            <div style={{ fontSize: 32, marginBottom: 10 }}>📦</div>
            <div style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: 4 }}>{p.name}</div>
            <div style={{ color: '#10b981', fontWeight: 700, fontSize: 18, marginBottom: 6 }}>{p.price}</div>
            <div style={{ color: '#64748b', fontSize: 12 }}>Stock: {p.stock}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;