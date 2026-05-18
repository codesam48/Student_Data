const resultlDiv = document.querySelector(".result")
const student = [
    {name: 'samuel john',age: 22, course: 'webdev'},
    {name: 'ben mark', age: 30, course: 'webdev'},
    {name: 'gift sunday', age: 23, course: 'data analysis'},
    {name: 'jason dave', age: 19, course: 'cyber security'},
    {name: 'chris promise', age: 24, course: 'digital marketing'},
    {name: 'levi monday', age: 24, course: 'Product designer'},
    {name: 'jonah blade', age: 24, course: 'digital marketing'},
    {name: 'favour nelson', age: 24, course: 'web dev'},
    {name: 'david cage', age: 24, course: 'digital marketing'},
    {name: 'dandi babe', age: 24, course: 'digital marketing'},
    {name: 'stella stallion', age: 24, course: 'game dev'},
    {name: 'sunday benedit', age: 24, course: 'digital marketing'},
    {name: 'jasmine george', age: 24, course: 'Animator'},
    {name: 'ray obed', age: 24, course: 'Survayor'},
    {name: 'theo joe', age: 24, course: 'digital marketing'},
    {name: 'shelly greg', age: 24, course: 'Graphics designer'},
    {name: 'jenifer burnly', age: 24, course: 'Product designer'},
    {name: 'tammi anthony', age: 24, course: 'Ethical hacker'},
    {name: 'prisca thomson', age: 24, course: 'digital marketing'},
    {name: 'marcel king', age: 24, course: 'Game dev'},
];

resultlDiv.innerHTML =""
function render(study) {
    resultlDiv.innerHTML = ""
    study.forEach(study => {
        let newDiv = document.createElement("div")
        newDiv.innerHTML = 
        `
        <h3>Name: ${study.name}</h3>
         <p style ="color: green;">Age: <span style ="color: var(--text);">${study.age}</span></p>
         <p style ="color: green;">Course: <span style ="color: var(--text);">${study.course}</span></p>
        `;
        resultlDiv.appendChild(newDiv)
    });
};
render(student)
const error = document.querySelector(".error")
const searchInput = document.querySelector('.input');
searchInput.addEventListener('input', (e)=> {  
    const query = searchInput.value;
    const filterd = student.filter((stud)=> 
      stud.name.toLowerCase().includes(query.toLowerCase())
    )
    console.log(filterd.length)
    error.innerHTML = ""
    if(filterd.length === 0){
        error.textContent = "Not Found"
    }
    render(filterd)
});
