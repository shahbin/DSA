class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

//left-leafNode

// function countLeft(root){
//     if(!root) return 0

//     let count = 0

//     if(root.left && (!root.left.left && !root.left.right)) count++

//     count += countLeft(root.left)
//     count += countLeft(root.right)

//     return count
// }


//right-leafNode

function countRight(root){
    if(!root) return 0

    let count = 0

    if(root.right && (!root.right.left && !root.right.right)) count += root.right.value

    count += countRight(root.left)
    count += countRight(root.right)

    return count
}


let root=new Node(10)
root.left=new Node(20)
root.right=new Node(30)
root.left.left=new Node(40)
root.left.right=new Node(50)
root.right.right=new Node(80)

console.log(countRight(root))