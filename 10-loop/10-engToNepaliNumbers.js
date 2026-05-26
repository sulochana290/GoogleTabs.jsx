
let dashboard = {
    total: 100,
    expired: 24,
    out_of_stock: 20
};

let nepali_digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function toNepaliNumber(num) {
    return num
        .toString()
        .split("")
        .map(digit => nepali_digits[parseInt(digit)])
        .join("");
}

for (let key in dashboard) {
    dashboard[key] = toNepaliNumber(dashboard[key]);
}

console.log(dashboard);
/*




TODO: CONVERT THE  VALUES OF ABOVE OBJECT TO NEPALI 

__________________________________________________________________________________________________


let nepali_digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];


You may need these concepts
    number.toString()
    string.trim()
    string.split()
    loop
    function


__________________________________________________________________________________________________

OUTPUT SHOULD BE AS BELOW

    dashboard = {
        total: "१००"
        expired: "२४",
        out_of_stock: "२०"
    }

    
*/

