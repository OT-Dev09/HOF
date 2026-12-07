const staffs = [
    {
        firstName: 'naimo',
        lastName: "sadia",
        email: 'naimosadia@gmail.com',
        age: 40,
        salary: 5000,
    },
    {
        firstName: 'tope',
        lastName: "alabi",
        email: 'topealabi@gmail.com',
        age: 60,
        salary: 12000,
    },
    {
        firstName: 'kola',
        lastName: "jeyo",
        email: 'jeyokola@gmail.com',
        age: 35,
        salary: 10000,
    },
    {
        firstName: 'bola',
        lastName: "koliton",
        email: 'kolitonbola@gmail.com',
        age: 20,
        salary: 7000,
    }

]



// const workers = () => {
//     for (let index = 0; index < staffs.length; index++) {
//         const element = staffs[index];
//         let displayArea = document.getElementById('display')
//         displayArea.innerHTML += `<tr>
//                         <th scope="row">${index}</th>
//                         <td>${element.firstName}</td>
//                         <td>${element.lastName}</td>
//                         <td>${element.email}</td>
//                         <td>${element.age}</td>
//                         <td>${element.salary}</td>
//                     </tr>`

//     }

// }

// workers()

const workers = () => {
    staffs.map((item, index) => {
        let displayArea = document.getElementById('display')
        displayArea.innerHTML += `<tr>
                        <th scope="row">${index}</th>
                        <td>${item.firstName}</td>
                        <td>${item.lastName}</td>
                        <td>${item.email}</td>
                        <td>${item.age}</td>
                        <td>${item.salary}</td>
                    </tr>`
    })
}

workers()

const filterSalary = () => {
    let filtered = staffs.filter((item, index) => {
        return item.salary <= 10000
    })
    console.log(filtered);

}

filterSalary()

const sumSalary = () => {
    let total = staffs.reduce(((a, item) => item.salary + a), 0)
    console.log(total);
    
}

sumSalary()