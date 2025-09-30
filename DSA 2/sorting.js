// function bubbleSort(arr){
//     let swapped 
//     do{
//         swapped = false
//         for(let i=0; i<arr.length; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped)
//     return arr

// }

// let arr = [3,7,2,9,1]
// console.log(bubbleSort(arr))


// function bubbleSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         for(let j=0; j<n-i-1; j++){
//             if(arr[j] > arr[j+1]){
//                 let temp = arr[j]
//                 arr[j] = arr[j+1]
//                 arr[j+1] = temp
//             }
//         }
//     }
//     return arr
// }


// let arr = [3,7,2,9,1]
// console.log(bubbleSort(arr))



// function insertionSort(arr){
//     for(let i=0; i<arr.length; i++){
//         let numToInsert = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > numToInsert){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = numToInsert
//     }
//     return arr
// }


// let arr = [13,7,2,9,1]
// console.log(insertionSort(arr))



// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }


// let arr = [3,7,2,9,1]
// console.log(quickSort(arr))




// function quickSort(obj){
//     if(obj.length < 2){
//         return obj
//     }

//     let pivot = obj[obj.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<obj.length-1; i++){
//         if(obj[i].age < pivot.age){
//             left.push(obj[i])
//         }else{
//             right.push(obj[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }


// let obj = [
//     { id: 5, name: "Zara", age: 22 },
//     { id: 2, name: "Ali", age: 25 },
//     { id: 8, name: "Shahbin", age: 20 },
//     { id: 1, name: "Mona", age: 23 },
//     { id: 4, name: "Shabina", age: 19 }
// ]

// console.log(quickSort(obj))



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = mergeSort(arr.slice(0,mid))
//     let rightArr = mergeSort(arr.slice(mid))

//     return merge(leftArr,rightArr)
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] < rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr,...leftArr,...rightArr]
// }

// let arr = [3,7,2,9,1]
// console.log(mergeSort(arr))



// function mergeSort(arr1,arr2){
//     let i = 0
//     let j = 0
//     let result = []

//     while(i < arr1.length && j < arr2.length){
//         if(arr1[i] < arr2[j]){
//             result.push(arr1[i])
//             i++
//         }else{
//             result.push(arr2[j])
//             j++
//         }
//     }

//     while(i < arr1.length){
//         result.push(arr1[i])
//         i++
//     }

//     while(j < arr2.length){
//         result.push(arr2[j])
//         j++
//     }
//     return result
// }

// let arr1 = [1,3,5,7,9]
// let arr2 = [2,4,6,8,10]

// console.log(mergeSort(arr1,arr2))



// function selectionSort(arr){
//     for(let i=0; i<arr.length-1; i++){
//         let minIndex = i
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[j] < arr[minIndex]){
//                 minIndex = j
//             }
//         }

//         if(minIndex !== i){
//             [arr[i],arr[minIndex]] = [arr[minIndex],arr[i]]
//         }
//     }
//     return arr
// }


// console.log(selectionSort([2,4,5,6,7,8,9,-5,6]))
