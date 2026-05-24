/**

 * @param {string} category - Kategori yang dipilih (all, open, junior, internal)
 * @param {object} event - Objek event untuk mengatur status aktif tombol
 */
function filterSelection(category, event) {
    const items = document.getElementsByClassName("filter-item");
    const buttons = document.querySelectorAll(".btn-outline-primary");

    
    for (let i = 0; i < items.length; i++) {
        if (category === "all") {
            items[i].classList.remove("d-none");
        } else {
            if (items[i].classList.contains(category)) {
                items[i].classList.remove("d-none");
            } else {
                items[i].classList.add("d-none");
            }
        }
    }

   
    buttons.forEach(btn => {
        btn.classList.remove("active");
    });
    
   
    if (event) {
        event.currentTarget.classList.add("active");
    }
}

