const mockDATA = [
    {
        id: 1,
        Title: "Paint a room",
        Category: "LifeHacks",
        Subcategory: "Storage",
        Description: "painting",
        Materials: "paint",
        Steps: "paint",
        Cost: "67",
        Time: "26",
        Featured: false
    },
    {
        id: 2,
        Title: "Paint a fence",
        Category: "Projects",
        Subcategory: "Kitchen",
        Description: "painting",
        Materials: "paint",
        Steps: "paint",
        Cost: "67",
        Time: "26",
        Featured: true
    },

       {
        id: 2,
        Title: "Paint a fence",
        Category: "Projects",
        Subcategory: "Bathroom",
        Description: "painting",
        Materials: "paint",
        Steps: "paint",
        Cost: "67",
        Time: "26",
        Featured: true
    },

       {
        id: 2,
        Title: "Paint a fence",
        Category: "Projects",
        Subcategory: "Kitchen",
        Description: "painting",
        Materials: "paint",
        Steps: "paint",
        Cost: "67",
        Time: "26",
        Featured: true
    },
    {
        id: 3,
        Title: "Paint a door",
        Category: "DIY",
        Subcategory: "Repairs",
        Description: "painting",
        Materials: "paint",
        Steps: "paint",
        Cost: "67",
        Time: "26",
        Featured: false,
        warning: "Gas",
    }
   
];

const Featured = document.getElementById("Featured");
 mockDATA.forEach(function(data){
  if (data.Featured === true){
    Featured.appendChild(CreateCard(data));
  }

  });

  const DIY = document.getElementById("DIY");
 mockDATA.forEach(function(data){
  if (data.Category === "DIY"){
    DIY.appendChild(CreateCard(data));
  }

  });

  const LifeHacks = document.getElementById("LifeHacks");
 mockDATA.forEach(function(data){
  if (data.Category === "LifeHacks"){
    LifeHacks.appendChild(CreateCard(data));
  }

  });


document.addEventListener('click', (e) => {
  const link = e.target.closest("[data-category]");
  if (!link) return;
  const SelectedSubCategory = link.dataset.subcategory
  const SelectedCategory =  link.dataset.category
  const matches = mockDATA.filter(function(data) {
    return data.Category === SelectedCategory &&
     (!SelectedSubCategory || data.Subcategory === SelectedSubCategory);
});

 const container = document.getElementById(SelectedCategory);
 container.textContent = "";
 matches.forEach(function(data) {
  
   container.appendChild(CreateCard(data));
   });

});
  

function Subcategories(data){
 if(data.Subcategory in ["Painting", "Repairs", "Carpentry"]){
    return "DIY";
 } else if(data.Subcategory in ["Kitchen", "Bathroom", "Living Room", "Garden"]){
     return "Projects";
 }else if (data.Subcategory in ["Storage", "Cleaning", "Other"]){
    return "LifeHacks";
 } 
  return null;
} 

const Projects = document.getElementById("Projects");
function CreateCard(data){
  

   const card = document.createElement("article")
   card.className = "card-list";
   const title = document.createElement("h2");
   title.textContent = data.Title;
   card.appendChild(title);
   const Category = document.createElement("p");
   Category.textContent = "Category: " + data.Category;
   card.appendChild(Category);
   const Subcategory = document.createElement("p");
   Subcategory.textContent = "Sub-Category: " +  data.Subcategory;
   card.appendChild(Subcategory);
   const Description = document.createElement("p");
   Description.textContent =  "Description: " +  data.Description;
   card.appendChild(Description);
   const Materials = document.createElement("p");
   Materials.textContent = "Materials: " +  data.Materials;
   card.appendChild(Materials);
   const Steps = document.createElement("p");
   Steps.textContent =  "Instructions: " +  data.Steps;
   card.appendChild(Steps);
   const Cost = document.createElement("p");
   Cost.textContent = "Cost (£): " +  data.Cost;
   card.appendChild(Cost);
   const Time = document.createElement("p");
   Time.textContent = "Time: " + data.Time;
   card.appendChild(Time);
  
  if (data.warning){
    const warning = document.createElement('p')
    warning.textContent = '⚠️ DO NOT ATTEMPT PROJECT YOURSELF: ' + data.warning
    card.appendChild(warning);
  }
     return card; 

   }

   
  mockDATA.forEach(function(data){
     if (data.Category === "Projects"){
    Projects.appendChild(CreateCard(data));
  }
  
});