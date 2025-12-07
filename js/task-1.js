const categories = document.querySelector("#categories");
const itemCounter = categories.querySelectorAll(".item").length;
console.log(`Number of categories: ${itemCounter}`);
const listOfCategories = categories.querySelectorAll('.item').forEach(item => {
    const categoryTitle = item.querySelector("h2").textContent;
    console.log(`Category: ${categoryTitle}`);
    const elCounter = item.querySelectorAll("li").length;
    console.log(`Elements: ${elCounter}`);
})