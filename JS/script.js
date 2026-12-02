let restaurantName="BiteBox";
alert("Welcome to "+restaurantName+ "!");

let customerName=prompt("Welcome to "+restaurantName+"!\n\n enter your name:");

alert("Hello" + customerName + " \n Welcome to Bitebox");

let exploreMenu=confirm("Would you like to explore our menu");

if(exploreMenu)
{
    alert("Great ! Let's ecplore Bitebox Menu")

    const menu = prompt(
        "1. Pizza \n 2. Burgur \n 3.Veg \n 4,Non-veg"
    );
    if(menu === "1")
    {
        alert("Types of Pizza. \n 1.Farmhouse - 300 \n 2.Paneer Pizza - 250");
    }
    else if(menu === "2")
    {
        alert("Types of Burger. \n 1.Veg Burger - 150 \n 2.Non-Veg Burger - 200");
    }
    else if(menu === "3")
    {
        alert("Types of Veg. \n 1. Veg Thali - 250 \n 2. veg biryani-250")
    }
    else if(menu === "4")
    {
        alert("Types of Non-Veg. \n 1. Chicken Burger - 200 \n 2. Butter Chicken Pizza - 300")
    }
        
}
else
{
    alert("No worries! You can explore our menu later.")
}