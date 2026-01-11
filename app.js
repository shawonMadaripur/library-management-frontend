// hello my name is shawon


const loadBook = () => {
    fetch("https://library-management-backend-f7vq.onrender.com/book_info/books/")
    .then(response => response.json())
    .then(data => displayBooks(data))
    .catch(error => console.error('Error fetching book data:', error));
    
}


const displayBooks = (books) => {
    const parent = document.getElementById('book_section');
    
    for (let book of books) {
        
        const div = document.createElement('div');
        div.classList.add('card');
        div.style.width = '18rem';
        div.innerHTML = `
            <img src="${book.image}"
                    class="card-img-top" alt="image 1">
            <div class="card-body">
                <h5 class="card-title">Book Name: ${book.name}</h5>
                <p class="card-text">Author: ${book.author}</p>
                <p class="card-text">Description: ${book.description}</p>
            </div>`;
        parent.appendChild(div);

    }
    
}

loadBook();


// Search Book Functionality
const displaySearchBooks = () => {
    search = document.getElementById('book_search').value.toLowerCase();

    fetch(`https://library-management-backend-f7vq.onrender.com/book_info/books/?name=${search}`)
    .then(response => response.json())
    .then(data => {
        const parent = document.getElementById('book_section');
        parent.innerHTML = '';

        for (let book of data) {
            
            const div = document.createElement('div');
            div.classList.add('card');
            div.style.width = '18rem';
            div.innerHTML = `
                <img src="${book.image}"
                        class="card-img-top" alt="image 1">
                <div class="card-body">
                    <h5 class="card-title">Book Name: ${book.name}</h5>
                    <p class="card-text">Author: ${book.author}</p>
                    <p class="card-text">Description: ${book.description}</p>
                </div>`;
            parent.appendChild(div);
        }
    })
    .catch(error => console.error('Error fetching book data:', error));
}


// student registration section
const studentRegister = () => {
    const name = document.getElementById('name').value;
    const roll = document.getElementById('roll').value;
    const session = document.getElementById('session').value;

    if(name === '' || roll === '' || session === '') {
        alert('Please fill all the fields');
        return;
    }

    fetch('https://library-management-backend-f7vq.onrender.com/student/student_account/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name, student_id: roll, session: session})
    })
    .then(response => {
        console.log('Status Code:', response.status);
        return response.json().then(data => ({status: response.status, data: data}));
    })
    .then(result => {
        console.log(result.data);

        if(result.status === 201 || result.status === 200) {
             alert('Student registered successfully!');
             document.getElementById('name').value = '';
             document.getElementById('roll').value = '';
             document.getElementById('session').value = '';
        } else if(result.status === 400) {
             alert('Student with this roll number already exists.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Failed to register student. Please try again.');
    });
}





