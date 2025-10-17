function heapSort(arr){
    let n = arr.length

    for(let i= Math.floor(n/2)-1; i>=0; i--){
        heapIfy(arr,i,n)
    }

    return arr
}

function heapIfy(arr,index,size){
    let largest = index
    let left    = 2*index+1
    let right   = 2*index+2

    if(left < size && arr[largest] < arr[left]){
        largest = left
    }

    if(right < size && arr[largest] < arr[right]){
        largest = right
    }

    if(largest !== index){
        [arr[index],arr[largest]] = [arr[largest],arr[index]]
        heapIfy(arr,largest,size)
    }
}

let arr = [11, 2, 5, 7, 4, 33, 88];
console.log(heapSort(arr))
