// Write a Function to Filter Employees Earning More Than a Certain Amount from an
// Array of Employee Objects. 
const Employee = [{
    name: 'Ram Shinhasn',
    post: 'Jr. Python Developer',
    salary: 200000
},
{
    name: 'Cristiano Rolando',
    post: 'Sr. DevOPS',
    salary: 1400000
},
{
    name: 'Leoni Messi',
    post: 'Sr. SDE-II',
    salary: 1300000
}]

// Recommended: use `filter` to get employees with salary > threshold
function FilterEmployee(employees, threshold) {
    if (!Array.isArray(employees)) throw new TypeError('employees must be an array');
    if (typeof threshold !== 'number' || isNaN(threshold)) throw new TypeError('threshold must be a number');
    return employees.filter(emp => emp.salary > threshold);
}

// Alternative: use only `map` (not recommended, shown per exercise constraint)
function FilterEmployeeMapOnly(employees, threshold) {
    if (!Array.isArray(employees)) throw new TypeError('employees must be an array');
    if (typeof threshold !== 'number' || isNaN(threshold)) throw new TypeError('threshold must be a number');
    const out = [];
    employees.map(emp => emp.salary > threshold ? out.push(emp) : null);
    return out;
}

// Example usage:
console.log('filter:', FilterEmployee(Employee, 500000));
console.log('map-only:', FilterEmployeeMapOnly(Employee, 500000));