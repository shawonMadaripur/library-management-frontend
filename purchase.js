const purchaseBook = (event) => {
    event.preventDefault();
    const bookName = document.getElementById('book_name').value;
    const studentId = document.getElementById('student_roll').value;
    const deliveryDate = document.getElementById('delivery_date').value;
    const pickupDate = document.getElementById('pickup_date').value;

    fetch("https://library-management-backend-f7vq.onrender.com/purchase/purchase_info_submit/",{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({"book_name": bookName, "student_id": studentId, picup_time: pickupDate, "delivery_time": deliveryDate}),
    })
    .then((response) => response.json())
    .then((data) => {
        // console.log("Success:", data);
        alert("Purchase information submitted successfully!");
        // Optionally, reset the form here
        window.location.reload();
    })
    .catch((error) => {
        console.error("Error:", error);
    });

}



// student all purchase search

const studentAllPurchaseSearch = (event) => {
    event.preventDefault();
    const roll = document.getElementById('roll_search').value;
    
    fetch(`https://library-management-backend-f7vq.onrender.com/purchase/purchase_info/?student_id=${roll}`)
    .then(response => response.json())
    .then (data => {displayStudentPurchase(data)})
    .catch(error => console.error('Error fetching purchase data:', error));
}

const displayStudentPurchase = (books) => {
    
    const parent = document.getElementById('total_hireing_book');
    parent.innerHTML = '';

    for (let book of books) {
        const div = document.createElement('div');
        div.classList.add('card');
        div.style.width = '18rem';   
        div.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">Book Name : ${book.book_name}</h5>
                <p class="card-text p-1 m-0">Student Roll : ${book.student_id}</p>
                <p class="card-text p-1 m-0">Purchase Date: ${book.picup_time}</p>
                <p class="card-text p-1 m-0">Delivery Date: ${book.delivery_time}</p>
                <a class="btn btn-danger" onclick="deletePurchase(event, ${book.id})">Delete</a>
            </div>
        `;
        parent.appendChild(div);
    }
}

// delete purchase record
// const deletePurchase = (event, id) => {
//     // event.preventDefault();

//     fetch(`https://library-management-backend-f7vq.onrender.com/purchase/purchase_info_delete/${id}/`,{
//         method: 'DELETE',
//         headers: {'Content-Type': 'application/json'}
//     })
//     .then(response => response.json())
//     .then(data => {
//         alert('Purchase record deleted successfully!');
//         window.location.reload();
//     })
//     .catch(error => console.error('Error deleting purchase record:', error));
// }

const deletePurchase = (event, id) => {
    event.preventDefault();

    fetch(`https://library-management-backend-f7vq.onrender.com/purchase/purchase_info_delete/${id}/`, {
        method: 'DELETE',
        headers: {'Content-Type': 'application/json'}
    })
    .then(response => {
        if (response.status === 204 || response.ok) {
            alert('Purchase record deleted successfully!');
            window.location.reload();
        } else {
            throw new Error('Delete failed');
        }
    })
    .catch(error => {
        console.error('Error deleting purchase record:', error);
    });
}