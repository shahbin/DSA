// class Node{
//     constructor(value){
//         this.value = value
//         this.left  = null
//         this.right = null
//     }
// }

// function findDepth(node,level,targetLevel){
//     if(node === null){
//         return false
//     }

//     if(level === targetLevel){
//         return true
//     }

//     return findDepth(node.left,level+1,targetLevel) ||
//         findDepth(node.right,level+1,targetLevel)

// }

// const root = new Node(1)
// root.left = new Node(2)
// root.right = new Node(3)
// root.left.left = new Node(4)
// root.left.right = new Node(5)
// root.right.right = new Node(6)
// root.left.left.left = new Node(7)


// console.log( findDepth(root,0,4))



// minimum-depth

// class Node{
//     constructor(value){
//         this.value = value
//         this.left  = null
//         this.right = null
//     }
// }

// function findMinDepth(node){
//     if(node === null){
//         return 0
//     }

//     if(node.left === null){
//         return findMinDepth(node.right)+1
//     }

//     if(node.right === null){
//         return findMinDepth(node.left)+1
//     }

//     return Math.min(findMinDepth(node.left) && findMinDepth(node.right))+1
// }

// const root = new Node(1)
// root.left = new Node(2)
// root.right = new Node(3)
// root.left.left = new Node(4)
// root.left.right = new Node(5)

// console.log( findMinDepth(root))



//maximum-depth

class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function maxDepth(node,level,targetLevel){
    if(node === null){
        return []
    }

    if(level === targetLevel){
        return [node.value]
    }

    return [...maxDepth(node.left,level+1,targetLevel),...maxDepth(node.right,level+1,targetLevel)]
}

let root=new Node(50)
 root.left=new Node(40)
 root.right=new Node(30)
 root.left.left=new Node(20)
 root.right.right=new Node(10)
 console.log(maxDepth(root,0,1))