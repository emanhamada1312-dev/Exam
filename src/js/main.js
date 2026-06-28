/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import { Apies } from "./api.js";
import { ui } from "./ui/components.js";



// =====
const navLink=document.querySelectorAll(".nav-link");
const secSearch=document.getElementById("search-filters-section");
const secMeal=document.getElementById("meal-categories-section");
const secAllRecapies=document.getElementById("all-recipes-section");
const secProd=document.getElementById("products-section")
const secfoodlog=document.getElementById("foodlog-section")
export const detail=document.getElementById("meal-details")

const searchInput=document.getElementById("search-input")
const model=document.getElementById("log-meal-modal")
const confirm=document.getElementById("confirm-log-meal")
const canclBtn=document.getElementById("cancel-log-meal")
const meal_servings=document.getElementById("meal-servings")
const searchProduct=document.getElementById("product-search-input")
const searchProductBtn=document.getElementById("search-product-btn")
const barcodeInput=document.getElementById("barcode-input")
const lookup_barcode_btn=document.getElementById("lookup-barcode-btn")

// /////////////////////////////////////////////////////
navLink[0].addEventListener("click",function(){
    secSearch.classList.remove("hidden")
    secMeal.classList.remove("hidden")
    secAllRecapies.classList.remove("hidden")
    
    secProd.classList.add("hidden")
    secfoodlog.classList.add("hidden")
})

navLink[1].addEventListener("click",function(){
    secSearch.classList.add("hidden")
    secMeal.classList.add("hidden")
    secAllRecapies.classList.add("hidden")
    // secMealDet.classList.add("hidden")
    secProd.classList.remove("hidden")
    secfoodlog.classList.add("hidden")
})


navLink[2].addEventListener("click",function(){
    secSearch.classList.add("hidden")
    secMeal.classList.add("hidden")
    secAllRecapies.classList.add("hidden")
    // secMealDet.classList.add("hidden")
    secProd.classList.add("hidden")
    secfoodlog.classList.remove("hidden")
})




// ------

const apies=new Apies()

// --------------------

// ---------------------
const uies=new ui();

// ====================



async function start() {
    const categories = await apies.getCategories();
    uies.displayCategotry(categories);

// ========================

const areas=await apies.getAreas();
 uies.displayArea(areas)

//  ===========================
const meals=await apies.getMeals();
uies.displayMeals(meals)



// ==========================



uies.category_card.forEach(element => {
    element.addEventListener("click",async function(){
    const category=this.dataset.category
   const info=await apies.getMealsFiltring("category",category)
   
    uies.displayMeals(info)
    })
});



uies.areaCard.forEach(element => {
    element.addEventListener("click",async function(){
    const area=this.dataset.area
   const info=await apies.getMealsFiltring("area",area)
  
    uies.displayMeals(info)
    })





});




// meal Details



uies.recipesGrid.addEventListener("click", async function (e) {

    const card = e.target.closest(".recipe-card");

    if (!card) return;

    const id = card.dataset.mealId;

    const detailsApi = await apies.getMoreDetails(id);

    uies.displayMealDetails(detailsApi);

    secSearch.classList.add("hidden");
    secMeal.classList.add("hidden");
    secAllRecapies.classList.add("hidden");
    detail.classList.remove("hidden");

const logBtn=document.getElementById("log-meal-btn")

 
const getBack=document.getElementById("back-to-meals-btn")

getBack.addEventListener("click",function(){
     secSearch.classList.remove("hidden")
    secMeal.classList.remove("hidden")
    secAllRecapies.classList.remove("hidden")
    
    secProd.classList.add("hidden")
    secfoodlog.classList.add("hidden")
    detail.classList.add("hidden")
})


// -------log-meal-------
logBtn.addEventListener("click",function(){
    model.classList.remove("hidden")

})
confirm.addEventListener("click",function(){
 let meals=JSON.parse(localStorage.getItem("foodlog"))  || []


   
meals.push(detailsApi)

localStorage.setItem("foodlog",JSON.stringify(meals))

uies.displayFoodLog(meals)
 model.classList.add("hidden")
})
canclBtn.addEventListener("click",function(){
     model.classList.add("hidden")
})




const pre=document.querySelector("#increase-servings")
const decrease=document.getElementById("decrease-servings")



pre.addEventListener("click",function(){
  meal_servings.value=+(meal_servings.value)+.5;
})
decrease.addEventListener("click",function(){
   meal_servings.value=+(meal_servings.value)-.5; 
})

// 

});




searchInput.addEventListener("input" ,async function(){
let searchInpuValue=searchInput.value;

if(searchInpuValue.trim()===""){
    const meals=await apies.getMeals()
    uies.displayMeals(meals)
}

    
    const mealSearch=await apies.getSearchMeal(searchInpuValue)
    uies.displayMeals(mealSearch)
})



// product category
const productCateg=await apies.getProductCategory()


uies.displayProductCategory(productCateg)
const product_category_btn=document.querySelectorAll(".product-category-btn")




product_category_btn.forEach(item=>{
item.addEventListener("click",async function(){
  const id=this.dataset.id
  const productBycategory=await apies.getprodyctByCateg(id)
  uies.displayByCateg(productBycategory)
})
})
// searchProduct.addEventListener("input",function(){
    searchProductBtn.addEventListener("click",async function(){
        let searchProductValue=searchProduct.value
        const product=await apies.getSearchProduct(searchProductValue)
        uies.displayByCateg(product)
    
    
    
    
    
    
    })

// --------

lookup_barcode_btn.addEventListener("click",async function(){


    const code=barcodeInput.value.trim()
    
    const getcode=await apies.getByCode(code)
    console.log(getcode);
    
    uies.displayByCateg([getcode])


})



// })


// (productByCateg)

uies.products_grid.addEventListener("click", async function (e) {

    const card = e.target.closest(".product-card");

    if (!card) return;

    const barcode = card.dataset.barcode;

    const detailsProd = await apies.getByCode(barcode);

    uies.displayProductDetailes([detailsProd]);








// -------log-meal-------







// 

});






}

start();

