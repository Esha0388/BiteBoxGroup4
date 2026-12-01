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

    if(menu === 1) {

        alert("Types of Pizza. \n1.Farmhouse - 300 \n 2.Paneer Pizza - 250")

    }else if(menu == 2){

    }else if(menu === 3) {

    }else if(menu == 4) {

    }else {
        alert("Please choose right menu");
    }

}else {
    alert("No problem! You can explore the menu anytime.");
}


