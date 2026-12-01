const mockDATA = [
   
    {
        id: 1,
        Title: "Refit kitchen cupboards",
        Category: "Projects",
        Subcategory: "Kitchen",
        Description: "Replace old cupboard doors and handles",
        Materials: "Doors, handles, screws, screwdriver",
        Steps: "Remove old doors, measure, fit new hinges, attach doors",
        Cost: "120",
        Time: "180",
        Featured: true
    },
    {
        id: 2,
        Title: "Install a new kitchen light",
        Category: "Projects",
        Subcategory: "Kitchen",
        Description: "Swap an old ceiling light for an LED fitting",
        Materials: "LED light fitting, qualified electrician",
        Steps: "Choose the fitting, hire an electrician, agree the price, check the work is signed off",
        Cost: "85",
        Time: "60",
        Featured: false,
        warning: "Electrical"
    },
    {
        id: 3,
        Title: "Re-grout bathroom tiles",
        Category: "Projects",
        Subcategory: "Bathroom",
        Description: "Remove old grout and refresh tile joints",
        Materials: "Grout, grout rake, sponge, sealant",
        Steps: "Rake out old grout, clean, apply new grout, wipe and seal",
        Cost: "25",
        Time: "120",
        Featured: true
    },
    {
        id: 4,
        Title: "Replace a bathroom tap",
        Category: "Projects",
        Subcategory: "Bathroom",
        Description: "Fit a new mixer tap on the basin",
        Materials: "Mixer tap, adjustable spanner, PTFE tape",
        Steps: "Turn off water, remove old tap, fit new tap, test for leaks",
        Cost: "45",
        Time: "90",
        Featured: false
    },
    {
        id: 5,
        Title: "Build a living room shelf unit",
        Category: "Projects",
        Subcategory: "Living Room",
        Description: "Wall-mounted shelving for books and ornaments",
        Materials: "Planks, brackets, wall plugs, drill, spirit level",
        Steps: "Mark positions, drill holes, fix brackets, mount shelves",
        Cost: "60",
        Time: "120",
        Featured: false
    },
    {
        id: 6,
        Title: "Gas fire service and clean",
        Category: "Projects",
        Subcategory: "Living Room",
        Description: "Annual service of a gas fire",
        Materials: "Gas Safe registered engineer",
        Steps: "Book a Gas Safe engineer, agree the price, get the certificate",
        Cost: "90",
        Time: "45",
        Featured: false,
        warning: "Gas"
    },
    {
        id: 7,
        Title: "Build a raised garden bed",
        Category: "Projects",
        Subcategory: "Garden",
        Description: "Wooden raised bed for vegetables",
        Materials: "Timber boards, screws, soil, drill",
        Steps: "Cut boards, assemble frame, position, fill with soil",
        Cost: "75",
        Time: "150",
        Featured: true
    },
    {
        id: 8,
        Title: "Lay a garden path",
        Category: "Projects",
        Subcategory: "Garden",
        Description: "Stepping stone path across the lawn",
        Materials: "Paving slabs, sand, spade, rubber mallet",
        Steps: "Mark the route, dig, add sand, lay slabs, level",
        Cost: "9",
        Time: "240",
        Featured: false
    },


    {
        id: 9,
        Title: "Paint a bedroom wall",
        Category: "DIY",
        Subcategory: "Painting",
        Description: "Refresh a feature wall with emulsion",
        Materials: "Paint, roller, tray, masking tape, dust sheet",
        Steps: "Cover floor, tape edges, apply two coats, remove tape",
        Cost: "35",
        Time: "120",
        Featured: true
    },
    {
        id: 10,
        Title: "Paint a garden fence",
        Category: "DIY",
        Subcategory: "Painting",
        Description: "Weatherproof fence paint",
        Materials: "Fence paint, brush, sandpaper",
        Steps: "Brush off dirt, sand, apply two coats",
        Cost: "28",
        Time: "180",
        Featured: false
    },
    {
        id: 11,
        Title: "Fix a squeaky door hinge",
        Category: "DIY",
        Subcategory: "Repairs",
        Description: "Stop a door squeaking",
        Materials: "Lubricant spray, cloth, screwdriver",
        Steps: "Remove the hinge pin, clean, lubricate, refit",
        Cost: "5",
        Time: "15",
        Featured: false
    },
    {
        id: 12,
        Title: "Repair a hole in plasterboard",
        Category: "DIY",
        Subcategory: "Repairs",
        Description: "Patch a small hole in a wall",
        Materials: "Filler, filling knife, sandpaper, primer",
        Steps: "Clean the hole, apply filler, sand smooth, prime and paint",
        Cost: "12",
        Time: "60",
        Featured: false
    },
    {
        id: 13,
        Title: "Make a wooden step stool",
        Category: "DIY",
        Subcategory: "Carpentry",
        Description: "Simple two-step stool from pine",
        Materials: "Pine boards, wood glue, screws, saw",
        Steps: "Cut pieces, sand, glue and screw together, finish with varnish",
        Cost: "150",
        Time: "300",
        Featured: true
    },

 
    {
        id: 14,
        Title: "Use shoe organisers for storage",
        Category: "LifeHacks",
        Subcategory: "Storage",
        Description: "Over-the-door organiser for cleaning supplies",
        Materials: "Over-the-door shoe organiser",
        Steps: "Hang on the door, sort items into pockets",
        Cost: "8",
        Time: "10",
        Featured: false
    },
    {
        id: 15,
        Title: "Vinegar spray for glass",
        Category: "LifeHacks",
        Subcategory: "Cleaning",
        Description: "Streak-free window and mirror cleaner",
        Materials: "White vinegar, water, spray bottle",
        Steps: "Mix equal parts, spray, wipe with a microfibre cloth",
        Cost: "2",
        Time: "5",
        Featured: true
    },
    {
        id: 16,
        Title: "Label your fuse box",
        Category: "LifeHacks",
        Subcategory: "Other",
        Description: "Make it easy to find the right switch in an emergency",
        Materials: "Label maker or masking tape, pen",
        Steps: "Switch each fuse off one at a time, note what stops, label it",
        Cost: "3",
        Time: "30",
        Featured: false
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
    

  const like = document.createElement('button');
    let likedCounter = 0;
    let liked = false;
    like.textContent = `🩶 ${likedCounter} (DEMO) `;
    like.addEventListener('click',() => {
    if(liked){
        liked = false;
        likedCounter -= 1;
    like.textContent = `🩶 ${likedCounter} (DEMO)`;
    }
    else{
        liked = true;
        likedCounter += 1;
        like.textContent = `❤️ ${likedCounter} (DEMO)`;
    }
     
})

    card.appendChild(like);
    return card; 

   }



 
  

   
  mockDATA.forEach(function(data){
     if (data.Category === "Projects"){
    Projects.appendChild(CreateCard(data));
  }
  
});

const SearchResults = document.getElementById("SearchResults");
const Searchbar =  document.getElementById("Search");
const SearchRegex = /^[a-zA-Z0-9\s\-']+$/;



function SearchCards(){
    const term = Searchbar.value.toLowerCase()
        if (term === ""){
    SearchResults.textContent = "";
    return;
 }
     if(!SearchRegex.test(term)){
    SearchResults.textContent = "Invalid search item";
    return;

 

 }
 const matches = mockDATA.filter(function(data){
    return data.Title.toLowerCase().includes(term) ||   data.Category.toLowerCase().includes(term) || 
    data.Subcategory.toLowerCase().includes(term) || data.Description.toLowerCase().includes(term) || 
    String(data.Cost).includes(term) || String(data.Time).includes(term);

  
 });
  Section("SearchResults", matches);
 

};


 Searchbar.addEventListener("input", SearchCards);


const order = document.getElementById("Sort-Cost")

function SortCosts(){
    const list = [...mockDATA];
    if (order.value === "ascending"){
          list.sort(function(a, b) {return a.Cost - b.Cost;});
          Section("SortResults", list)
    } else if (order.value === "descending"){
         list.sort(function(a, b) {return  b.Cost - a.Cost;});
         Section("SortResults", list)

    } else if(order.value === "No-filter"){
        SortResults.textContent = '';
       
    }

    return list;

}
order.addEventListener("change",  SortCosts);

function Section(id, items){

 const container = document.getElementById(id);
 container.textContent = "";
 items.forEach(function(data) {
  
   container.appendChild(CreateCard(data));
   });

}

const MobileToggle = document.getElementById ("mobile-menu");
const MainLinks =  document.querySelector(".MainLinks");

 MobileToggle.addEventListener("click", function(){

       MainLinks.classList.toggle("open");

    });


    document.querySelectorAll(".navMenu").forEach(function(option){
         const subMenu = option.querySelector("a")
          subMenu.addEventListener("click", function(e){
        if (window.innerWidth <= 800){
           e.preventDefault();
           option.classList.toggle("open") 
        }
    
        });
    });
 
    
    

const CategorySelect  = document.getElementById("CategorySelect");
const SubCategorySelect  = document.getElementById("SubCategorySelect");
const submitForm = document.getElementById("SubmitForm");
const PromptText = document.getElementById('PromptText');
const PromptText2 = document.getElementById('PromptText2');

const SortedSubcategories = {
        Projects: ["Living Room", "Bathroom", "Garden", "Kitchen"],
        DIY: ["Painting ", "Carpentry", "Repairs",],
        LifeHacks:  ["Carpentry", "Storage", "Other"],
        };

      function SubcategoryForm(category){
        SubCategorySelect.textContent = "";
           
         const selection = SortedSubcategories[category] || [];
         selection.forEach(function(name){
           const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            SubCategorySelect.appendChild(option);
         });

         }

         CategorySelect.addEventListener("change", () =>{
               SubcategoryForm(CategorySelect.value)
         });


submitForm.addEventListener('submit', (e) =>{
        e.preventDefault();
        const Title = document.getElementById('TipName').value;
        const category = CategorySelect.value;
        const subcategory = SubCategorySelect.value;
        const Description = document.getElementById('Desc').value;
        const Materials = document.getElementById('Materials').value;
        const Steps = document.getElementById('Steps').value;
        const Cost = Number(document.getElementById('Cost').value);
        const Time = Number(document.getElementById('Time').value);
        const warning = document.getElementById('DisclaimerSelect').value;
        
       
      


         if (Title === ' '|| subcategory === ' '||category === ' '||Description === ' '||Materials === ' '||Steps === ' '||Cost <= 0 || Time <= 0 || isNaN(Time) || isNaN(Cost)){
             PromptText.textContent = 'Please fill in relevant fields or check time and cost values'
             PromptText2.textContent = 'Time and cost must be numbers above 0'
             return; 
         };

    
          
            const newProject = {
            id: mockDATA.length + 1,
            Title: Title,
            Category: category,
            Subcategory: subcategory,
            Description:  Description,
            Materials: Materials,
            Steps: Steps,
            Cost: Cost,
            Time : Time,
            Featured : false
        
            

        };

            if (warning !== ""){
             newProject.warning = warning;
        };
        
     
        mockDATA.push(newProject);
        document.getElementById(category).appendChild(CreateCard(newProject));
        PromptText.textContent = 'Project successfully submitted (DEMO ONLY no data is stored)';
        PromptText2.textContent = '';
        submitForm.reset();
        SubcategoryForm("");
});



const form = document.getElementById("UserContact");
const ContactFormPrompt = document.getElementById("ContactFormPrompt");
const EmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NameRegex = /^[a-zA-Z\s\']+$/;

form.addEventListener("submit", (e) =>{
   e.preventDefault();
    const name = document.getElementById("Name").value;
    const email = document.getElementById("Email").value;
    const other = document.getElementById("other").value;
    const reasons = document.getElementById("ContactOptions").value;

     other.textContent = "";


  if (name.length < 2 || !NameRegex.test(name)){
      ContactFormPrompt.textContent = "Name must be 2 characters or longer";
      return;
  }

  if (email.length < 2 || !EmailRegex.test(email)){
      ContactFormPrompt.textContent = "Invalid email address";
      return;
  }   

  if (other.length === 0 && reasons  === ""){
    ContactFormPrompt.textContent = "Either enter a reason or select one";
     return;
  }
 
  ContactFormPrompt.textContent = "Thank you for contacting us! we will get back to you shortly (DEMO ONLY no data is stored)";
  form.reset();
});


