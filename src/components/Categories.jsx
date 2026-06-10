function Categories() {
  const data = [
    "Shoes",
    "Watches",
    "Mobiles",
    "Clothing",
    "Bags"
  ];

  return (
    <div className="categories">
      {data.map((item) => (
        <div className="category" key={item}>
          <div className="circle"></div>
          <p>{item}</p>
        </div>
      ))}
    </div>
  );
}

export default Categories;