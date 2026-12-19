
const foods = [
 {
    id:1,name:"Party Jollof Rice",
    price:4500,
    category:"Nigerian",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnVsrfsdhs6Q9mumP61fgLhgu6TDBGWwyAaLd01L51IQ&s=10"
},
 {
    id:2,
    name:"Grilled Chicken",
    price:7000,
    category:"Grill",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyMsGuPPJOC7OFUqjqMDqgPVVBzToTgLfoHrDP2LmHoA&s=10"
},
 {
    id:3,
    name:"Beef Burger",
    price:5500,
    category:"Fast Food",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuNHyZlEUaAFyNZ6DTuRtcex1tdOnyx5XLZliCKW58eg&s=10"
},
 {
    id:4,
    name:"Chicken Pizza",
    price:12000,
    category:"Pizza",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeEj2k99QhgvsDEY_mW9N7cmLPUJsEkHyvPqR4cg4fTw&s=10"
},
 {
    id:5,
    name:"Fried Rice & Turkey",
    price:6500,
    category:"Nigerian",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE4ftTySwa42bkdPEGmM-4jw2e3mb3NOX8P5bJWM6zcw&s=10"
},
 {
    id:6,
    name:"Shawarma",
    price:4000,
    category:"Fast Food",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjHn_4uN-KDImJx3HCllklzH9S40vo7HKQsb9plAFI4G9Jod8h99hdyudv43dAWitKcuNhIuBDV_2cXq7wKyX6Yj8DZj4rGKHjntqJb_ZKLg&s=10"
},
 {
    id:7,name:"Pepper Soup",
    price:5000,
    category:"Nigerian",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcToAWmfcdhLNVpJldu0HNMTX0kC-vN8duxg5NG0wgSswZSSCWlt1-XcFPaECqN72nAkhPYAl-WSb-WGEfgzM32zBKJU8Q_Ucj5OMO3Hqb&s=10"
},
 {
    id:8,
    name:"Fruit Smoothie",
    price:3000,
    category:"Drinks",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2QQWs245MK4ELX9MUkW7KekWaVVzMPVyxBONGSv5BSlU1FJ6YEnDjK6NQheJCKT3E7guxL_JgZ55Y1n8JX9tCBqZYinfBhvfPUGHJbVYp&s=10"
}

];
let cart = [];
document.querySelectorAll(".count").forEach(el=>{
  let target = +el.dataset.target;
  let current = 0;
  let step = Math.ceil(target / 60);
  let timer = setInterval(()=>{
    current += step;
    if(current >= target){ current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString();
  }, 30);
});
let box = document.getElementById("menuList");
function renderMenu(items) {
  box.innerHTML = "";
  if(items.length === 0){
    box.innerHTML = '<p class="no-results">No food found. Try another search.</p>';
    return;
  }
  items.forEach(food=>{
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${food.image}" alt="${food.name}">
      <p class="category">${food.category}</p>
      <h3>${food.name}</h3>
      <p>⭐⭐⭐⭐⭐</p>
      <p class="price">₦${food.price.toLocaleString()}</p>
    `;
    let btn = document.createElement("button");
    btn.textContent = "Add to Order";
    btn.addEventListener("click", function(){
      cart.push(food);
      document.getElementById("cartCount").textContent = cart.length;
      document.getElementById("msg").textContent = "✅ " + food.name + " added to your order!";
    });
    card.appendChild(btn);
    box.appendChild(card);
  });
}
renderMenu(foods);
document.getElementById("foodSearch").addEventListener("input", function(){
  let query = this.value.trim().toLowerCase();
  let matches = foods.filter(food =>
    food.name.toLowerCase().includes(query) ||
    food.category.toLowerCase().includes(query)
  );
  renderMenu(matches);
});
document.getElementById("orderBtn").addEventListener("click", function(){
  if(cart.length===0){
    document.getElementById("msg").textContent = "Your order is empty";
  }else{
    let total = cart.reduce((s,i)=>s+i.price,0);
    document.getElementById("msg").textContent =
      "Your Order: " + cart.map(i=>i.name).join(", ") + " | Total: ₦" + total.toLocaleString();
  }
});