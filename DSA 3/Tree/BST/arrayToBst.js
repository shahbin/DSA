class Node{
    constructor(value) {
        this.value = value
        this.left  = null
        this.right = null
    }
}

function sortedArr(arr){
    if(!arr.length)return null

    function buildingBst(left,right){
        if(left > right) return null

        let mid = Math.floor((left+right)/2)
        let node = new Node(arr[mid])

        node.left = buildingBst(left,mid-1)
        node.right = buildingBst(mid+1,right)
        return node
    }
    return buildingBst(0,arr.length-1)
}

let arr=[-10,-3,0,5,9]

let bstRoot = sortedArr(arr)
console.log(JSON.stringify(bstRoot,null,2))
