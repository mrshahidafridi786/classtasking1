// task 1

const user = { 
name: "Alex", 
address: { 
city: "Berlin" 
} 
}; 

console.log(user.name ,user.address.city);
console.log(user.phonenumber??"Not provided");


// task 2

let islogin=true;

let login=islogin?'Welcome back!' :'Please log in';

console.log(login);


// task 3

const product = { 
name: "Notebook", 
price: 0 
}; 

console.log(product.price ?? "Price not available");



// task 4

let admin = new Promise((resolve , reject) => {
    const hasMoney = true; 
    if(hasMoney){
        resolve("Coffee bought ☕" )
    }else{
        reject("Not enough money ❌" )
    }
})
.then((msg)=>{
    console.log(msg);
    

})

.catch((money)=>{
    console.log(money);
    

})

