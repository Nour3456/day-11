// console.log("first")
// console.log("second")

// setTimeout(()=> {
//     console.log("third")
// },0);

// console.log("forth")

// setTimeout(()=>{
//     console.log("fifth")
// },0)
// setInterval(()=>{
//     console.log("fifth")

// },2000)

// .........................................
//methods: get,post
//get send data insecure in url
// AJAX -> asynchronous javascript and XML
// 1-define request
// 2-open request: method,asynchronous, synchronous,url,bolean
// 3-btakhod callback function msh ka parameter onload function-->what happens when we get data,respond
// 4- send request

//-----------------------------------------------------
//readystate
//0-just defined
//1-open-->connection established
//2-request/header recieved
//3-processing
//4-response recieved

//status
//404 error
//200 ready


// -----------------------------products code--------------------------------

function getData(url) {
  let r = new XMLHttpRequest();
  r.open("GET", url, true);

  r.onload = () => {
    if (r.readyState == 4 && r.status == 200) {
      let data = JSON.parse(r.response);

      let allproducts = data.products;
      let productsSection = document.getElementById("productsSection");

      
      productsSection.innerHTML = "";

      allproducts.map((p) => {
        productsSection.innerHTML += `
          <div class="product">
            <img src="${p.thumbnail}">
            <h2>${p.title}</h2>
            <p class="description">${p.description}</p>
            <p class="price"><span>${p.price}</span>$</p>
            <button><i class="fa-solid fa-cart-shopping"></i> Add to cart</button>
          </div>
        `;
      });
    }
  };
  r.send();
}


getData("https://dummyjson.com/products/");

let categoriesLink = "https://dummyjson.com/products/categories";
let categoriesSection = document.querySelector(".categories");


function formatCategoryName(name) {
  return name
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function getCategories() {
  let cr = new XMLHttpRequest();
  cr.open("GET", categoriesLink, true);

  cr.onload = () => {
    if (cr.readyState == 4 && cr.status == 200) {
      let data = JSON.parse(cr.responseText);

      categoriesSection.innerHTML = ""; 
      data.map((c) => {
        
        let categoryName = typeof c === "string" ? c : (c.name || c.slug);

        categoriesSection.innerHTML += `
          <span class="category" onclick="getData('https://dummyjson.com/products/category/${categoryName}')">
            ${formatCategoryName(categoryName)}
          </span>
        `;
      });
    } else {
      console.log("error");
    }
  };
  cr.send();
}

getCategories();


let searchInput = document.querySelector("form input");
let searchForm = document.querySelector("form");

searchInput.addEventListener("input", () => {
  

  let query = searchInput.value.trim().toLowerCase();

  if (query) {
   
    let newLink = `https://dummyjson.com/products/search?q=${query}`;
    getData(newLink);

  }
});
//  ------------------------------------------recipes code-------------------------------------------------


// function getData(url) {
//   let r = new XMLHttpRequest();
//   r.open("GET", url, true);

//   r.onload = () => {
//     if (r.readyState == 4 && r.status == 200) {
//       let data = JSON.parse(r.response);
//       let allRecipes = data.recipes; 
//       let productsSection = document.getElementById("productsSection");

      
//       productsSection.innerHTML = "";

//       allRecipes.map((recipe) => {
//         productsSection.innerHTML += `
//           <div class="product">
//             <img src="${recipe.image}">
//             <h2>${recipe.name}</h2>
//             <p class="description"><strong>Ingredients:</strong> ${recipe.ingredients.join(", ")}</p>
//             <p class="price"><span>${recipe.prepTimeMinutes}</span> min</p>
//             <button><i class="fa-solid fa-utensils"></i> Cook Now</button>
//           </div>
//         `;
//       });
//     }
//   };
//   r.send();
// }


// getData("https://dummyjson.com/recipes?sortBy=name&order=asc");


// function formatCategoryName(name) {
//   return name
//     .replace(/-/g, " ")                  
//     .replace(/\b\w/g, (c) => c.toUpperCase());
// }

// let categoriesLink = "https://dummyjson.com/recipes/tags"; 
// let categoriesSection = document.querySelector(".categories");

// function getCategories() {
//   let cr = new XMLHttpRequest();
//   cr.open("GET", categoriesLink, true);

//   cr.onload = () => {
//     if (cr.readyState == 4 && cr.status == 200) {
//       let data = JSON.parse(cr.responseText);

//       categoriesSection.innerHTML = ""; 
//       data.map((tag) => {
//         categoriesSection.innerHTML += `
//           <span class="category" onclick="getData('https://dummyjson.com/recipes/tag/${tag}')">
//             ${formatCategoryName(tag)}
//           </span>
//         `;
//       });
//     } else {
//       console.log("error");
//     }
//   };
//   cr.send();
// }

// getCategories();


// let searchInput = document.querySelector("form input");
// let searchForm = document.querySelector("form");

// searchForm.addEventListener("submit", (e) => {
//   e.preventDefault(); 
//   let newLink = 'https://dummyjson.com/recipes/search?q=${searchInput.value}';
//   getData(newLink);
// });