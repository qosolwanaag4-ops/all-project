// let student={
//   name: "amina",
//   age:20,
//   course: "data science",
// }
//   console.log(student)

//   //  2 create object using construction function
//   function Employe(name,salary,manager){
//     this.name=name;
//     this.salary=salary;
//   this.manager=manager;
//   }
//   empt1=new Employe('iqro',300,'owner')
//   console.log(empt1)
//   empt2=new Employe('nadar',400,'business')
//   console.log(empt2)
//   empt3=new Employe('nawal',1200,'nursing')
//   console.log(empt3)
function Book(titlle,outhor,page){
  this.title=titlle;
  this.outhor=outhor;
  this.page=page;

}
fun1=new Book('javascript basic', 'John Doe' ,250)
console.log(fun1)
// 3 create object using Es6 class
// class Teacher{
//   constructor(nama,sub,exprt){
//     this,nama=nama;
//     this.sub=sub;
//     this.exprt=exprt;
//   }
// }
// t1 =new Teacher('fatima','math',6)
// console.log(t1)

//  let car={
//  brand: "Toyota",
//  model: "corola",
//  year: 2020,
//  }  
//  console.log(car)  

// function Product= (productName,price,inStock);
// this.productname= productname;
// this .price= price;
// this .inst=  instock; 

// prdct1=new Product(Shoes,1200,ins)
// console.log(prdct1)
// prdct2=new Product(Shoes,1200,ins)
// console.log(prdct2)

class BankAcount{
constructor(accNo, ownerName, balance){
this.accNo=accNo;
this.ownerName=ownerName;
this.balance=balance;
this.deposit=function (){
    let money=parseInt(prompt("enter amount to deposit for", this.ownerName ));
    this.balance+=money; } 

this.withDrow=function (){
  let   money=parseInt(prompt("enter money to withdrow"))
  alert((money>this.balance)? "insuficent balance":this.balance-=money )
}} }
customer1=new BankAcount("AC111", "Omar Hassan", 300);
alert(customer1.balance);
customer1.deposit()
alert(customer1.balance,"after deposit");
customer1.withDrow()
alert(customer1.balance,"after withDrow")
customer2=new BankAcount("AC112", "roble hassan", 100);
alert(customer2.balance);
customer2.deposit()
alert(customer2);
customer2.withDrow()
alert(customer2)
// program animal
class animal{
  constructor(type,colur,age){
    this.type=type;
    this.colur=colur;
  this.age=age;
}
}
ana1=new animal('catch','white',2)
console.log(ana1)

// 4 Accessing & Updating Elements 

let laptop={
    brand:'Dell',
    Ram: '8GB',
    price: 700
}
console.log(laptop)
console.log(laptop.brand)
laptop.Ram = '16GB'
console.log(laptop)
  //  create program
let profile={
username: "Ali2025", email: "ali@example.com", age: 22
}
console.log(profile.email)
profile.email='ali.new@example.com'
console.log(profile)

// create program
let hotel={
  roomNumber:150,
  price:50,
  type:single,
}
console.log(hotel.roomNumber)
hotel.price= 40
// console.log(hotel) nb

// 5 creates a car object
let car={
   brand: "Honda",
    model: "Civic",
    year: 2019
}
car1owner='omar'
carMode['ast-service-date'] = '2025-01-01'
consol.log(car)
//  create program
 let studentN={
    name: 'Maryan',
    grade: 'A',
    school: 'AFbaro Academy'
}
studentN.age= 18
studentN['favourite subject']= 'physics'
console.log(studentN)

// create program
let shopItem={
    itemName: 'Milk',
    price: 2,
    category: 'food'
}
shopItem.quantity= 30
shopItem['discount percentage']= 10
console.log(shopItem)

// 6️⃣ Iterating Through Objects 
let Menu={
    burger: 5,
    pizza: 8,
    juice: 3
}
for(let key  in Menu){
    console.log(key + ':' + Menu[key])
}
// create Program

let cityInfo={
    population: 500000,
    major: 'hassan',
    area: '200 sq km'
}
for(let key  in cityInfo){
     console.log(key + ':' + cityInfo[key])
 }
// create program
let classroom={
    math: '8:00 AM',
    english: '10:00 AM',
    science: '1:00 PM'
}
for(let key  in classroom){
     console.log(key + ':' + classroom[key])
 }
//  7: converting object to JSON & JSON to object 
let movie={
    title: 'Inception',
    duration: '2h 30min',
    rating: 9
}
let jsonString2 = JSON.stringify(movie)
console.log(jsonString)


let jsonString1= '{"name": "sara", "age": 25, "country":"kenya"}';
let studentJ = JSON.parse(jsonString);
console.log(studentJ);


let weather={
    temp: 32,
    humidity: '70%',
    condition: 'sunny'
}
let jsonString= JSON.stringify(weather)
console.log(jsonString)
console.log(weather)
