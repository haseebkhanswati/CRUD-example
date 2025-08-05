let data =[]

function readAll(){
    localStorage.setItem("object", JSON.stringify(data));
    var tabledata = document.querySelector("#data_table");
    var object = localStorage.getItem('object');
    var objectdata = JSON.parse(object);
    var elements = "";
    objectdata.map(record => {
        elements += `<tr>
           <td>${record.name}</td>
           <td>${record.email}</td>
           <td><button class="edit" onclick={edit(${record.id})}>Edit</button>
           <button class="delete" onclick={delet(${record.id})}>Delete</button></td>
        </tr>`
    });   
    tabledata.innerHTML = elements;
}
function create(){
    document.querySelector(".create_form").style.display = "block";
    document.querySelector(".add_div").style.display = "none";
    document.querySelector(".name").value = "";
    document.querySelector(".email").value = "";
}
function add(){
    var name = document.querySelector(".name").value;
    var email = document.querySelector(".email").value;
    var newId = data.length > 0 ? Math.max(...data.map(item => item.id)) + 1 : 1;
    var obj = {id:newId,name:name,email:email};
    data.push(obj);
    document.querySelector(".name").value = "";
    document.querySelector(".email").value = "";
    document.querySelector(".create_form").style.display = "none";
    document.querySelector(".add_div").style.display = "block";
    readAll();
}
function edit(id){
    document.querySelector(".update_form").style.display = "block";
    document.querySelector(".add_div").style.display = "none";
    var obj = data.find(rec => rec.id === id);
    document.querySelector(".uname").value = obj.name;
    document.querySelector(".uemail").value = obj.email;
    document.querySelector(".id").value = obj.id;
    
}
function update(){
    var id = parseInt(document.querySelector(".id").value);
    var name = document.querySelector(".uname").value;
    var email = document.querySelector(".uemail").value;
    var index = data.findIndex(rec => rec.id === id);
    data[index] = {id,name,email};
    document.querySelector(".update_form").style.display = "none";
    document.querySelector(".add_div").style.display = "block";
    readAll();
}
function delet(id){
    data = data.filter(rec => rec.id !== id);
    readAll();
}


console.log("simple CRUD app using local storage")
console.log("Hello world!")