
let users =[
    {Name: "John", Age: 30, Email: "john@example.com", Country: "New York" ,Skills: ["JavaScript", "React", "Node.js"]},
    {Name: "Jane", Age: 25, Email: "jane@example.com", Country: "Los Angeles" ,Skills: ["Python", "Django", "PostgreSQL"]},
    {Name: "Mike", Age: 35, Email: "mike@example.com", Country: "Chicago" ,Skills: ["Java", "Spring", "MySQL"]},
    {Name: "Emily", Age: 28, Email: "emily@example.com", Country: "San Francisco" ,Skills: ["C++", "Qt", "SQL"]},
    {Name: "David", Age: 32, Email: "david@example.com", Country: "Seattle" ,Skills: ["Go", "Docker", "Kubernetes"]},
    {Name: "Sarah", Age: 27, Email: "sarah@example.com", Country: "New York" ,Skills: ["Ruby", "Rails", "PostgreSQL"]},
    {Name: "Tom", Age: 29, Email: "tom@example.com", Country: "Denver" ,Skills: ["PHP", "Laravel", "MySQL"]}
]

console.table(users);

//Create an array of at least 5 user objects. 
let least5users = [];
for(let i= users.length-5; i<users.length; i++){
    least5users.push(users[i]);
}
console.log("........................................");
console.log(least5users);

//Find a user by name.  
console.log("........................................");
const userNames = 'Sarah';
for(let i=0; i<users.length; i++){
    if(users[i].Name === userNames){
        console.log("User found: ", users[i]);
    }
}

// Filter users by country. 
let FilterCountry = users.filter(function(user){
    return user.Country === 'New York';
});
console.log("........................................");
console.log("FilterCountry", FilterCountry);


//Sort users by age.
let compare = (a, b) => {
    if (a.Age < b.Age) {
        return -1;
    }
    if (a.Age > b.Age) {
        return 1;
    }
    return 0;
};

users.sort(compare);
console.log("........................................");
console.log("Users sorted by age:", users);

//Display all user names.
console.log("........................................");
let userNammes =users.map(function(user){
    return user.Name;
})

console.log("User Names:", userNammes);


//Calculate the average age of all users. 
console.log("........................................");
let totalAge = users.reduce(function(sum, user){
    return sum + user.Age;
},0);

let averageAge= totalAge/users.length;
console.log("Average Age of Users:", averageAge);


