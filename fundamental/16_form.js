function submitForm(){
    var name = document.myform.name.value
    var address = document.myform.address.value

    console.log(name)
    console.log(address)

    document.getElementById("result").innerHTML = "name: " + name + "<br>address: " + address
}
