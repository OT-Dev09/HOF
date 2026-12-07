const workers = [
    { firstName: "Soji", lastName: "Ade", email: "Adesoji@gmail.com", age: 32, salary: 13000 },
    { firstName: "Bolu", lastName: "ROla", email: "Adesoji@gmail.com", age: 32, salary: 18000 },
    { firstName: "Vivian", lastName: "Pelu", email: "Adesoji@gmail.com", age: 32, salary: 15000 },
    { firstName: "Quadri", lastName: "Uche", email: "Adesoji@gmail.com", age: 32, salary: 11000 },
    { firstName: "Tope", lastName: "Lola", email: "Adesoji@gmail.com", age: 32, salary: 19000 },
    { firstName: "Ope", lastName: "Deji", email: "Adesoji@gmail.com", age: 32, salary: 2000 },
    { firstName: "Tobi", lastName: "Bola", email: "Adesoji@gmail.com", age: 32, salary: 4000 },
]

// for (let index = 0; index < workers.length; index++) {
//     const staffs = workers[index];
//     let displayArea = document.getElementById('display')
//     displayArea.innerHTML += `<tr>
//                             <th scope="row">${index}</th>
//                             <th>${staffs.firstName}</th>
//                             <th>${staffs.lastName}</th>
//                             <th>${staffs.email}</th>
//                             <th>${staffs.age}</th>
//                             <th>${staffs.salary}</th>
//                         </tr>`

// }

const displayWorkers = () => {
    workers.map((item, i) => {
        let displayArea = document.getElementById('display')
        displayArea.innerHTML += `<tr>
                            <th scope="row">${i}</th>
                            <th>${item.firstName}</th>
                            <th>${item.lastName}</th>
                            <th>${item.email}</th>
                            <th>${item.age}</th>
                            <th>${item.salary}</th>
                        </tr>`
    })
}

displayWorkers()

const filterWorkers = () => {
    let lessThanOther = workers.filter((item, i)=> {
        return item.salary <= 11000
    })

    console.log(lessThanOther);
    
}

filterWorkers()

const sumSalary = () => {
    let totalSalary = workers.reduce(((accumulation, item) => item.salary + accumulation), 0)

    console.log(totalSalary);
    
}

sumSalary()