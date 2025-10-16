class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
function thirdLargest(root){
    let count=0
    let res=null
    function reversing(node){
        if(!node ||count>=3)return 
        reversing(node.right)
        count++
        
        if(count===3){
            res=node.value
            return 
        }
        reversing(node.left)
        
    }
    reversing(root)
    return res
}

const root = new Node(20);
root.left = new Node(10);
root.right = new Node(30);
root.left.left = new Node(5);
root.left.right = new Node(15);
root.right.left = new Node(25);
root.right.right = new Node(40);
root.right.right.left = new Node(35);
root.right.right.right = new Node(50);
root.right.right.right.left = new Node(45);

console.log(thirdLargest(root))