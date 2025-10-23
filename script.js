const groceryList = [
  { name: "Bread", price: 1500 },
  { name: "Rice", price: 12000 },
  { name: "Spaghetti", price: 2200 },
  { name: "Cereal", price: 5200 },
  { name: "Groundnut Oil (1L)", price: 4500 },
  { name: "Tomato Paste", price: 1000 },
  { name: "Cookies", price: 5000 },
  { name: "Instant Noodles (Pack)", price: 3800 },
  { name: "Salt", price: 500 },
  { name: "Sugar", price: 800 },
  { name: "Bathing Soap", price: 2500 },
  { name: "Toothpaste", price: 1800 },
  { name: "Toothbrush", price: 1200 },
  { name: "Body Lotion", price: 3500 },
  { name: "Tissue Roll (Pack)", price: 1800 },
  { name: "Deodorant", price: 2700 },
  { name: "Shampoo", price: 4000 },
  { name: "Detergent", price: 3000 },
  { name: "Bleach", price: 2000 },
  { name: "Air Freshener", price: 1800 },
  { name: "Dishwashing Liquid", price: 1500 },
  { name: "Mop", price: 2500 },
  { name: "Broom", price: 1000 },
]

let myItems = []
const userInput = document.getElementById("itemName")
const itemList = document.getElementById("resultList")
const itemSelected = document.getElementById("selectedItem")
const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const suggestionBox = document.getElementById("suggestions");
function displayItems(items) {
itemList.innerHTML = "";
items.forEach((grocery) => {
const li = document.createElement("li");
li.textContent = `${grocery.name} - ₦${grocery.price}`;
itemList.appendChild(li)
});
}
displayItems(groceryList)

function displaySelectedItems() {
    itemSelected.innerHTML = "";
    myItems.forEach((grocery, index) => {
    const span = document.createElement("span")
    span.className = "selected-item"
    span.textContent = `${grocery.name} - ₦${grocery.price}`;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";

    deleteBtn.addEventListener("click", () => {
      myItems.splice(index, 1);
      displaySelectedItems();   
        });
    itemSelected.appendChild(span)
    itemSelected.appendChild(deleteBtn)
    });
}
function selectItem(grocery){
    if(!myItems.includes(grocery)) {
        myItems.push(grocery);
        displaySelectedItems()
    }
}


displayItems(groceryList);
addBtn.addEventListener("click", () => {
  const nameInput = document.getElementById("itemName");
  const name = nameInput.value.trim();
  const grocery = groceryList.find(
    (item) => item.name.toLowerCase() === name.toLowerCase()
  );
 

   if (grocery) {
    selectItem(grocery);
    displaySelectedItems();
    message.textContent = "";
    nameInput.value = "";
  } else {
    message.textContent = "Item not found in grocery list";
    userInput.value = "";
  }
})




const totalBtn = document.getElementById("totalBtn");
const totalDisplay = document.getElementById("totalDisplay");

// When the "Total Price" button is clicked
totalBtn.addEventListener("click", () => {
  // If user hasn't selected any items
  if (myItems.length === 0) {
    totalDisplay.textContent = "No items selected yet.";
    totalDisplay.style.color = "red";
    return;
  }
  const total = myItems.reduce((accumulator, grocery) => accumulator + grocery.price, 0);
  totalDisplay.textContent = `Total Price: ₦${total}`;
  totalDisplay.style.fontWeight = "bold";
  totalDisplay.style.color = "green";
  totalBtn.value =""
});

userInput.addEventListener("input", () => {
  const inputValue = userInput.value.toLowerCase();
  suggestionBox.innerHTML = ""; 

  if (inputValue === "") return;

  const matches = groceryList.filter(item =>
    item.name.toLowerCase().includes(inputValue)
  );

  matches.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.name;
    li.style.cursor = "pointer";
    li.addEventListener("click", () => {
      userInput.value = item.name;
      suggestionBox.innerHTML = ""; 
    });

    suggestionBox.appendChild(li);
  });
});
