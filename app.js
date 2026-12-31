function greet1  (name)  {
    console.log("Welcome " + name);
}
greet1("Hassan");
greet1();
function greet  (name = "Guest")  {
    console.log(`Welcome ${name}`);
};
greet("Ali");
greet();

function createEmployee(name = "Unknown", department = "IT", salary = 30000) {
    console.log(`Name: ${name}`);
    console.log(`Department: ${department}`);
    console.log(`Salary: ${salary}`);
}

createEmployee("vijdan", "HR", 50000);
createEmployee("Ali");
createEmployee(); 
