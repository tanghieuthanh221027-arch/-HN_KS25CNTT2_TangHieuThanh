const searchInp = document.getElementById("searchInput");
const formTitle = document.getElementById("formTitle");
const editId = document.getElementById("editId");
const productName = document.getElementById("iName");
const productPrice = document.getElementById("iPrice");
const productStock = document.getElementById("iStock");
const submitBtn = document.getElementById("btnSubmit");
const productBody = document.getElementById("tbody");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");
const totalProduct = document.getElementById("totalBadge");
const sortPr = document.getElementById("sortSelect");
const empty = document.getElementById("emptyState");

let products = JSON.parse(localStorage.getItem('products')) || [];
let editingId = null;
function saveToLocal() {
    localStorage.setItem("products", JSON.stringify(products));
}
function resetForm() {
    productName.value = "";
    productPrice.value = "";
    productStock.value = "";
    editingId = null;
    formTitle.textContent = "Thêm sản phẩm mới";
    submitBtn.textContent = "Thêm sản phẩm";
}

function submitForm() {
    const namePr = productName.value.trim();
    const pricePr = parseFloat(productPrice.value.trim());
    const stockPr = parseInt(productStock.value.trim());
    if (!namePr) {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    }
    if (products.some(p => p.name.toLowerCase() === namePr.toLowerCase() && p.id !== editingId)) {
        alert("Tên sản phẩm đã tồn tại.");
        return;
    }
    if (!pricePr || pricePr <= 0) {
        alert("Giá phải là số dương lớn hơn 0.");
        return;
    }
    if (isNaN(stockPr) || stockPr < 0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
        return;
    }

    if (editingId !== null) {
        const product = products.find(pr => pr.id === editingId);
        product.name = namePr;
        product.price = +pricePr;
        product.stock = +stockPr;
        alert("Cập nhật sản phẩm thành công!");
    } else {
        const newId = products.length > 0 ? Math.max(...products.map(pr => pr.id)) + 1 : 1;
        const newProduct = {
            id: newId,
            name: namePr,
            price: +pricePr,
            stock: +stockPr
        };
        products.push(newProduct);
        alert("Thêm sản phẩm thành công!");
    }
    saveToLocal();
    resetForm();
    renderProducts();
}

function renderProducts(list = products) {
    tbody.innerHTML = "";
    if (list.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
        list.forEach((product, index) => {
            const trProduct = document.createElement("tr");
            trProduct.innerHTML = `
        <td>${index + 1}</td>
        <td class="td-name">${product.name}</td>
        <td class="td-price">${product.price} ₫</td>
        <td class="center" style="font-weight:700">${product.stock}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="editProduct(${product.id})">✏ Sửa</button>
            <button class="btn btn-sm btn-del" onclick="deleteProduct(${product.id})">✕ Xóa</button>
          </div>
        </td>
      `;
            tbody.appendChild(trProduct);
        });
    }
    totalBadge.textContent = `${products.length} sản phẩm`;
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    nameInput.value = product.name;
    priceInput.value = product.price;
    stockInput.value = product.stock;
    editingId = id;
    document.getElementById("formTitle").textContent = "Chỉnh sửa sản phẩm";
    document.getElementById("btnSubmit").textContent = "Lưu thay đổi";
}

function deleteProduct(id) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm không?")) {
        products = products.filter(p => p.id !== id);
        saveToLocal();
        renderProducts();
        alert("Xóa sản phẩm thành công!");
    }
}

function searchProducts() {
    const keyword = searchInp.value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
    if (filtered.length === 0) {
        tbody.innerHTML = "";
        emptyState.style.display = "block";
        emptyState.querySelector("p").textContent = "Không tìm thấy sản phẩm phù hợp.";
    } else {
        renderProducts(filtered);
    }
}
searchInp.addEventListener("input", searchProducts);
renderProducts();