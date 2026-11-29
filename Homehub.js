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


function CreateCard(data){
 mockDATA.forEach((data){
   const card = document.createElement("article")
   card.classList = "card-list";
   const cardContent = `<article class = "card>
   <div class = "card-list">
    <h2>{data.Title}</h2>
    <p>{data.Category}<p>
    <p>{data.Category} <p>
    <p>{data.SubCategory} <p>
    <p>{data.Description} <p>
    <p>{data.Materials} <p>
    <p>{data.Steps} <p>
    <p>{data.Cost} <p>
    <p>{data.Time} <p>
    </div>
   </article>`
   ;
   Container.textContent += card;
 }
});