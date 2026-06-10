function Products() {
    const products = [
        {
            name: "Running Shoes",
            price: "₹999",
            img: "https://picsum.photos/200?1"
        },
        {
            name: "Smart Watch",
            price: "₹2999",
            img: "https://picsum.photos/200?2"
        },
        {
            name: "Backpack",
            price: "₹1199",
            img: "https://picsum.photos/200?3"
        }
    ];

    return (
        <div className="product-grid">
            {products.map((p, i) => (
                <div className="card" key={i}>
                    <img src={p.img} alt="" />
                    <h4>{p.name}</h4>
                    <p>{p.price}</p>
                    <button>Add To Cart</button>
                </div>
            ))}
        </div>
    );
}

export default Products;