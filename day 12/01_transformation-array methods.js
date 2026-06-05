let fruits=['apple','bananna','chiku','orange','mango']

fruits.forEach(function(element,i)
{
    console.log(i,element)

})

//ex 2 --print all the fruits name in uppercase

let fruits=['apple','bananna','chiku','orange','mango']

fruits.forEach((element)=>{
    console.log(element.toUpperCase())
})


///------------------
//map()

//Example 1-- find square of all element of all the numbers from an array 
let num=[1,2,3,4,5]
let square_arr=num.map((element)=>{
    return element*element
})
console.log(square_arr)

//Ex 2: double each number

let num=[1,2,3,4,5]
let double_arr=num.map((element)=>{
    return element+element
})
console.log(double_arr)

//3 filter()
//ex1- get even no and add into filter array
let num=[1,2,3,4,5,6,7,8,9,10]
/*let even_arr=num.filter((element)=>{
    if (element%2===0)
    return element})*/
 let even_arr=num.filter((element)=>element%2===0)
console.log(even_arr)

//ex 2 : get the only numbers greater than 3 from an arrya
let num=[1,2,3,4,5,6,7,8,9,10]
/*let no3gret_arr=num.filter((element)=>{
    if(element>3)
    return element
})*/

let no3gret_arr=num.filter((element)=>element>3)
console.log(no3gret_arr)


// 4 reduce() -- applies a function on every element of an array and returns a single value------------------------

//ex 1 -- get the total of all values from the array

//traditional for loop
let num=[1,2,3,4,5,6,7,8,9,10]
let total=0;
for(let i=0;i<num.length;i++)
{
    total=total+num[i]
}
console.log(total)

let num=[1,2,3,4,5,6,7,8,9,10]
let total=num.reduce((sum,element)=>{return sum+element},0)
console.log(total)

//5 some() -- checks if any element satisfies a condition
//return true if any element satisfies condition, else false

//ex 1 : check array contains negative value or not 
let num=[1,2,3,4,5,6,7,8,9,10]
let status=num.some((elemenmt)=>elemenmt<0)
console.log(status) //false

//ex2-- contains atleast one negative
let num=[1,2,3,4,5,6,7,8,-9,10]
let status=num.some((elemenmt)=>elemenmt<0)
console.log(status) //true

//ex3 -- contains at least one positve
let num=[-1,-2,-3,-4,-5,-6,-7,-8,-9,10]
let status=num.some((elemenmt)=>elemenmt>0)
console.log(status) //true

//6 every() -- check if all elements satisfy condition -- returns true else false
//ex 1:check if all are even no
let num=[1,2,3,4,5,6,7,8,9,10]
let status=num.every((element)=>element%2===0)
console.log(status)  //false