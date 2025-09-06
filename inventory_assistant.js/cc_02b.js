// Coding Challenge 00

// Code goes here
itemName = "Water bottle" 
unitCost = 15 
currentStock = 12 
reorderLevel = 30 
targetStock = 200 
weeklyDemand = 15 
supplierLeadTimeWeeks = 2 

let weeksOfCover = weeklyDemand > 0? currentStock / weeklyDemand : Infinity 
let stockDeficit = Math.max (0, targetStock - currentStock) 
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0 
let estimatedReorderCost = reorderQuantity * unitCost 
let reorderNow = currentStock <= reorderLevel || weeksOfCover <supplierLeadTimeWeeks 

console.log("Item name:",itemName) 
console.log("Weeks of cover (round to 2 decimals):",weeksOfCover) 
console.log("reorder now? (True/False):",reorderNow) 
console.log("Recommended reorder quantity (integer):",reorderQuantity) 
console.log("Estimated reorder cost : $",estimatedReorderCost.toFixed(2)) 