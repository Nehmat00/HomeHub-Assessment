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

    id: 2,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",


    id: 3,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",

    id: 4,
    Title: "Paint",
    Category: "DIY",
    Subcategory: "Painting",
    Description: "painting",
    Materials: "paint",
    Steps: "paint",
    Cost: "67.",
    Time: "26",
 
 
   }


];


const Projects = document.getElementById("Projects");
function CreateCard(data){
 mockDATA.forEach((data){
   const card = document.createElement("article")
   card.className = "card-list";
   const title = document.createElement("h2");
   title.textContent = data.Title;

   const Category = document.createElement("p");

   const Subcategory = document.createElement("p");

   const Description = document.createElement("p");

   const Materials = document.createElement("p");

   const Steps = document.createElement("p");

   const Cost = document.createElement("p");

   const Time = document.createElement("p");

   });

   return card; 
 }
  mockDATA.forEach(function(data){
    Projects.appendChild(CreateCard(data));
});