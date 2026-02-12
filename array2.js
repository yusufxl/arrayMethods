let kiyimlar = [
    { id: 1, name: "Futbolka", price: 20, size: "M", color: "white" },
    { id: 2, name: "Kurtka", price: 150, size: "L", color: "black" },
    { id: 3, name: "Shtanlar", price: 60, size: "S", color: "gray" },
    { id: 4, name: "Krossovka", price: 120, size: "M", color: "white" },
    { id: 5, name: "Shapka", price: 15, size: "S", color: "black" }
  ];
  
  let oqKiyimlar = kiyimlar.filter(function(k) {
    if (k.color == "white") {
      return k;
    }
  });
  
  oqKiyimlar.sort(function(a, b) {
    return a.price - b.price;
  });
  
  let javob = oqKiyimlar.map(function(n) {
    return {
      id: n.id,
      description: "Mahsulot: " + n.name + ", Narxi: $" + n.price,
      short: n.color + "-" + n.size
    };
  });
  
  console.log(javob);