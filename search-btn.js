function toggleDropdown() {
    document.getElementById("dropdownContent").classList.toggle("show");
}

function filterFunction() {
    var input, filter, div, a, i, txtValue;
    input = document.getElementById("searchInput");
    filter = input.value.toUpperCase();
    div = document.getElementById("dropdownContent");
    a = div.getElementsByTagName("a");
    for (i = 0; i < a.length; i++) {
        txtValue = a[i].textContent || a[i].innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            a[i].style.display = "";
        } else {
            a[i].style.display = "none";
        }
    }
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function(event) {
    if (!event.target.matches('.fa-search')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

const data = [
    { name: 'Birthday Flowers', link: '#birthday' },
    { name: 'Anniversary Flowers', link: '#anniversary' },
    { name: 'Get Well Flowers', link: '#getwell' },
    { name: 'Sympathy Flowers', link: '#sympathy' },
    { name: 'Congratulations Flowers', link: '#congratulations' },
    // Add more items as needed
];

function toggleDropdown() {
    document.getElementById("dropdownContent").classList.toggle("show");
}

function filterFunction() {
    const input = document.getElementById("searchInput").value.toUpperCase();
    const dropdownItems = document.getElementById("dropdownItems");
    dropdownItems.innerHTML = '';

    const filteredData = data.filter(item => item.name.toUpperCase().includes(input));
    filteredData.forEach(item => {
        const a = document.createElement('a');
        a.href = item.link;
        a.textContent = item.name;
        dropdownItems.appendChild(a);
    });

    if (filteredData.length === 0) {
        const noResult = document.createElement('div');
        noResult.textContent = 'No results found';
        dropdownItems.appendChild(noResult);
    }
}

window.onclick = function(event) {
    if (!event.target.matches('.fa-search')) {
        const dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}
