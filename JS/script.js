<<<<<<< HEAD
let restaurantName = "BiteBox";
alert("Welcome to " + restaurantName + "!");

let customerName = prompt(
    "Welcome to " + restaurantName + "!\n\nWhat is your name?"
);

alert("Hello " + customerName + "!\n\nWelcome to BiteBox." );

let exploreMenu = confirm("Would you like to explore our menu?");

if(exploreMenu === true) {
    alert("Great! Let's explore the BiteBox menu.");

    const menu = prompt(
        "1. Pizza \n 2.Burger \n 3.Veg \n 4.Non-Veg"
    );

    switch(menu){
        case "1":
            alert("1. Paneer Pizza - 450 \n2.Farmhouse Pizza - 550 \nMargerita Pizza - 220");
            break;
        case "2":
            alert("1. Maxican Burger - 149 \n2.Aloo Tikki - 59");
            break;
        case "3":
            alert("1. Paneer Masala -  450 \n2.Veg Biryani - 250 \nMomos - 120");
            break;
        case 4:
            alert("1. Chiken Handi - 500 \n2.Mutton Fry - 450 \nFish Fry - 220");
            break;
        default:
            alert("Please Choose a right menu...!");
    }

    for(let i = 1; i<=3; i++){
        let foodItem = prompt("Enter Food Item: ");
        let quantity = prompt("Enter Quantity: ");
        console.log(foodItem+" "+quantity);
    }

    

}else {
    alert("No problem! You can explore the menu anytime.");
}


=======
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
>>>>>>> bad85ddcf8d31a7b379d98b2643a07716a217f40
