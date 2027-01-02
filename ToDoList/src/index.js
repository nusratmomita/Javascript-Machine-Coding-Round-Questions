const inputField = document.querySelector(".input_field");

const handleAddToTask = () => {
    // console.log("Hi")
    if(inputField.value == ""){
        alert("You must add a task!");
    }
}