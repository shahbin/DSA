class Node{
    constructor(value){
        this.value = value
        this.left  = null
        this.right = null
    }
}

function isPerfectTree(root){
    function helper(node){
        if(!node) return 0

        if(!node.left && !node.right) return 1

        if(!node.left || !node.right) return false

        let leftDepth  = helper(node.left)
        let rightDepth = helper(node.right)

        if(leftDepth === false || rightDepth === false) return false

        if(leftDepth !== rightDepth) return false

        return leftDepth+1
    }
    return helper(root) !== false
}

let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);
root.right.left = new Node(6);


console.log("Perfect BT:", isPerfectTree(root)); 