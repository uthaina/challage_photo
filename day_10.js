// let callback = function () {
//     console.log("welcome")
// }
// callback();
// let arrow=> console.log("welcom from arrow")
// arrrow();
// let products = [
//     {
        
//     }
// ]

// task1

// let products=[
//     {
//         name:"t-shirt",
//         price:100,
//         quantity:10,
//         category:"clothes"
//     },
//     {
//         name:"tv",
//         price:15000,
//         quantity:15,
//         category:"electronics"
//     },
//     {
//         name:"jeans",
//         price:200,
//         quantity:20,
//         category:"clothes"
//     },
//     {
//         name:"laptop",
//         price:25000,
//         quantity:25,
//         category:"electronics"
//     },
//     {
//         name:"shoes",
//         price:300,
//         quantity:30,
//         category:"shoes"
//     }
// ]
// products.map((p)=> {
//     console.log(p.name)
// })
// let filteroutput = products.filter((clothes)=>{
//     return clothes.category == "clothes";
// });
// filteroutput.map((b)=> {
//     console.log(b.name);
// });

// task2

// let product=[
//     {
//         name:"t-shirt",
//         price:100,
//         quantity:10,
//         category:"clothes"
//     },
//     {
//         name:"tv",
//         price:15000,
//         quantity:15,
//         category:"electronics"
//     },
//     {
//         name:"taplet",
//         price:3000,
//         quantity:30,
//         category:"electronics"
//     },
//     {
//         name:"jeans",
//         price:200,
//         quantity:20,
//         category:"clothes"
//     },
//     {
//         name:"dress",
//         price:970,
//         quantity:30,
//         category:"clothes"
//     },
//     {
//         name:"laptop",
//         price:25000,
//         quantity:25,
//         category:"electronics"
//     },
//     {
//         name:"shoes",
//         price:300,
//         quantity:30,
//         category:"shoes"
//     },{
//         name:"boots",
//         price:300,
//         quantity:30,
//         category:"shoes"
//     }
// ]
// let filterout = product.filter((clothes)=>{
//     return clothes.category == "clothes";
// });
// filterout.map((b)=> {
//     console.log(b.name);
// });
// let reduceout = filterout.reduce((total, p) => {
//   return total += p.quantity;
// },0)
// console.log(reduceout)

// let filtero = product.filter((electric)=>{
//     return electric.category == "electronics";
// },0);
// filtero.map((p)=> {
//     console.log(p.name)  ;
// });
// let reduc = filtero.reduce((total,p) => {
//     return total += p.quantity;
// }, 0)
// console.log(reduc)

// let filter = product.filter((electric)=>{
//     return electric.category == "shoes";
// },0);
// filter.map((p)=> {
//     console.log(p.name)  ;
// });
// let redu =filter.reduce((total,p) => {
//     return total += p.quantity;
// }, 0)
// console.log(redu)

// task3

function getusrinfo() {
    const name = prompt("enter you name");
    const age = prompt("enter your age");
    if (name && age) {
        const massage = `welcome ${name} \n my age ${age} years old`;
        document.getElementById("welcome_massage").innerText = massage;
    }
    else {
        document.getElementById("welcome_massage").innerText = "name and age are required";
    }
}
function change() {
    let a = document.querySelector("a")
    a.textContent = "facebook"
    a.href="https://www.facebook.com"
}

let img = document.querySelector("img")
let sad_img = "images.png"
let happy_img = "images.jpg"
function happy() {
    img.src=happy_img
}
function sad() {
    img.src=sad_img
}