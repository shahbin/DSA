class Node{
    constructor(value) {
        this.value = value
        this.left  = null
        this.right = null
    }
}

function isCompleteTree(root){
    if(!root) return false

    let queue = [root]
    let end = false

    while(queue.length > 0){
        let node = queue.shift()

        if(node.left){
            if(end) return false
            queue.push(node.left)
        }else{
            end = true
        }

        if(node.right){
            if(end) return false
            queue.push(node.right)
        }else{
            end = true
        }
    }
    return true
}

let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);
root.right.right = new Node(6);

console.log(isCompleteTree(root))