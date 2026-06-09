//Q1: sum all transactions per user
const transactions = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 50 }
];
const result = transactions.reduce((acc, trans) => {
    const {user, amount} = trans;
    if(acc[user]){
        acc[user] += amount;
    }
    else {
        acc[user] = amount;
    }
    return acc;}, {});

console.log(result);

//Q2: transform api response to object(id->name)
const apiResponse = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }, ];

const transform = apiResponse.reduce((acc, item) => {
    const {id, name} = item;
    acc[id] = name;
    return acc;
}, {});
console.log(transform);

//Q3: remove falsy values from the object
const obj = { a: 0, b: null, c: "hello", d:undefined, e:5 };

const cleaned = Object.entries(obj).reduce((acc, [key, value]) => {
    if(value){
        acc[key] = value;
    }
    return acc;}, {});
console.log(cleaned);

//Q4: Check for permissions from given roles
const roles = { admin: ["read", "write"], user: ["read"], staff: ["write"] };
const checkRole = "user";
const action = "write"; 
const hasPermission = roles[checkRole] && roles[checkRole].includes(action);
console.log(hasPermission);

//Q5: Transform array of orders into revenue per category
const orders =[
    {id:1, category: "electronics", price:100},
    {id:2, category: "clothes", price:50},
    {id:3, category: "electronics", price:200}
];
const revenue = orders.reduce((acc, order) => {
    const {category, price} = order;
    if(acc[category]){
        acc[category] += price;
    }
    else {
        acc[category] = price;
    }
    return acc;
}, {});
console.log(revenue);

//Q6: remove duplicate objects by id
const objects = [
    {id: 1, names: "A"},
    {id: 2, names: "B"},
    {id: 1, names: "C"}
];
const unique = objects.reduce((acc, obj) => {
    if(!acc.some(item => item.id === obj.id)){
        acc.push(obj);
    }
    return acc;
}, []);
console.log(unique);

//Q7: Convert the object where languages are the top-level keys, and inside each are translation strings by key 
//     into an object where translation keys are the top-level keys, and inside each you store values per language

const translations = {
    en: { hello: "Hello", bye: "Goodbye" },
    fr: { hello: "Bonjour", bye: "Au revoir" },
    es: { hello: "Hola" }
};
const transformed = Object.entries(translations).reduce((acc, [lang, trans]) => {
    Object.entries(trans).forEach(([key, value]) => {
        if(!acc[key]){
            acc[key] = {};
        }
        acc[key][lang] = value;
    });
    return acc;
}, {});
console.log(transformed);


