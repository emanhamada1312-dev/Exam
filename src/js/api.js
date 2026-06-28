
// ---------------------api-------------------


export class Apies{

//get all Categories

async getCategories(){
  
       
        const response=await fetch("https://nutriplan-api.vercel.app/api/meals/categories");
          if (!response.ok) {
                throw new Error("Failed to fetch categories");
            }
            const data=await response.json()
           
            
            return data.results;
            
        
              



   
}


// get All Areas

async getAreas(){
    const response=await fetch("https://nutriplan-api.vercel.app/api/meals/areas")
     if (!response.ok) {
                throw new Error("Failed to fetch Areas");
            }
            const data=await response.json()
            
            return data.results;
            
            
}
// getMeals
async getMeals(){
const loader=document.querySelector(".loader")

// loader.classList.remove("hidden")
const response=await fetch("https://nutriplan-api.vercel.app/api/meals/search")
if(!response.ok){
   throw new Error("Failed to fetch Meals")
    
}
const data=await response.json()
// console.log(data.results[1]);

return data.results;

}

// get meals by filtring by categories or areas
async getMealsFiltring(type,value ){
try {
  const response=await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?${type}=${value}&limit=25
`)

const data=await response.json()
return data.results

} catch (error) {
    console.log(error);
    
}




}


// meal Details
async getMoreDetails(id){
    try {
       const response=await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`)

if(response.ok){
    const data =await response.json()
    return data.result;
} 
    } catch (error) {
        console.log(error);
        
    }




}

// search meal
async getSearchMeal(name){
    try{
const response=await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${name}&page=1&limit=25`)
if(response.ok){
    const data=await response.json()
    return data.results
}
    }
catch(error){
console.log(error);

}


}

// get product product Category
 async getProductCategory(){
    try {
        const response=await fetch(`https://nutriplan-api.vercel.app/api/products/categories?page=1&limit=10`)
    if(response.ok){
        const data=await response.json()
         return data.results
    } 
    } catch (error) {
      console.log(error);
        
    }
   


}

// getprodyctByCateg

async getprodyctByCateg(id){

try {
    const response=await fetch(`https://nutriplan-api.vercel.app/api/products/category/${id}?page=1&limit=24`)

if(response.ok){
    const data =await response.json()
    return data.results
}
} catch (error) {
    console.log(error);
    
}





}


// get search product
async getSearchProduct(searchProductValue ){
     try {
         const response=await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${searchProductValue}`)

     if(response.ok){
        const data=await response.json()
        return data.results
     }
     } catch (error) {
        console.log(error);
        
     }
   


}

async getByCode(code){
try {
        const response=await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${code}`)
        if(response.ok){
            const data=await response.json()
            return data.result;
        }
} catch (error) {
    console.log(error);
    
}}





// async  analyzeNutrition(recipeName, ingredients) {
//   try {
//     const response = await fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "x-api-key": "6NBwxCc6vuCsHtmD0LgxmWs9nawjw2cmiqXacwW0"
//       },
//       body: JSON.stringify({
//         recipeName,
//         ingredients
//       })
//     });
//     const data = await response.json();
//     console.log("Nutrition", data.data.totals);
//     return data;
//   } catch (error) {
//     console.error("API Error:", error);
//   }
// }

}



