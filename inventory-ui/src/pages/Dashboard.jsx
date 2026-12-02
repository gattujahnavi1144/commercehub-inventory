function Dashboard({ products }) {
    const inStock = products.filter(p => p.stock > 0).length;
    const outOfStock = products.length - inStock;

    const metrics = [
        { label: "Total Products", value: products.length, color: "#2563eb", background: "#eff6ff" },
        { label: "In Stock", value: inStock, color: "#15803d", background: "#f0fdf4" },
        { label: "Out of Stock", value: outOfStock, color: "#b91c1c", background: "#fef2f2" },
    ];

    return (
        <section style={{ padding: 20 }}>
            <h2>Dashboard</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
                {metrics.map(metric => (
                    <div key={metric.label} style={{
                        flex: "1 1 160px",
                        padding: 16,
                        border: `1px solid ${metric.color}`,
                        borderRadius: 6,
                        backgroundColor: metric.background,
                        textAlign: "left",
                    }}>
                        <p style={{ color: metric.color }}>{metric.label}</p>
                        <p style={{ color: metric.color, fontSize: 28, fontWeight: "bold" }}>
                            {metric.value}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Dashboard;