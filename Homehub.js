const mockDATA = [

   {
    id: 1,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",
    Featured: false,

    id: 2,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",
    Featured: true,

    id: 3,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",
    Featured: false,

    id: 4,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",
    Featured: true
 
 
   }


];

const Featured = document.getElementById("Featured");
 mockDATA.forEach(function(data){
  if (data.Featured === true){
    Featured.appendChild(CreateCard(data));
  }

  });

const Projects = document.getElementById("Projects");
function CreateCard(data){

   const card = document.createElement("article")
   card.className = "card-list";
   const title = document.createElement("h2");
   title.textContent = data.Title;
   card.appendChild(title);

   const Category = document.createElement("p");
   Category.textContent = "Category: " + data.Category;
   const Subcategory = document.createElement("p");
   Subcategory.textContent = "Sub-Category: " +  data.Subcategory;
   const Description = document.createElement("p");
   Description.textContent =  "Description: " +  data.Description;
   const Materials = document.createElement("p");
   Materials.textContent = "Materials: " +  data.Materials;
   const Steps = document.createElement("p");
   Steps.textContent =  "Instructions: " +  data.Steps;
   const Cost = document.createElement("p");
   Cost.textContent = "£: " +  data.Cost;
   const Time = document.createElement("p");
   Time.textContent = "Time: " + data.Time;
   
     return card; 

   }

   
  mockDATA.forEach(function(data){
    Projects.appendChild(CreateCard(data));
});