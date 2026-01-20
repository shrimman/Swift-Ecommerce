
export function DeleteProduct(id: number) {
    const currentItems = localStorage.getItem('products');
    if (!currentItems) return;
    const parsedItems = JSON.parse(currentItems);
    const filteredItems = parsedItems.filter((item: { id: number }) => item.id !== id);
    localStorage.setItem('products', JSON.stringify(filteredItems));
}

export function AddNewProduct(items) {
    const currentItems = localStorage.getItem('products');
    const parsedItems = currentItems ? JSON.parse(currentItems) : [];

    const nextId = parsedItems.length > 0
        ? Math.max(...parsedItems.map(item => item.id)) + 1 : 0;

    const existingProduct = parsedItems.find(item => item.name === items.name);
    if (existingProduct) {
        existingProduct.quantity += items.quantity;
    }
    else {
        parsedItems.push({
            ...items,
            id: nextId
        });
    }
    localStorage.setItem('products', JSON.stringify(parsedItems));
    console.log("Pressed");
}

// Editing Product details

export function EditProduct(id: number, updatedData) {
    const currentItems = localStorage.getItem('products');
    if (!currentItems) return;
    const parsedItems = JSON.parse(currentItems);
    const itemIndex = parsedItems.findIndex((item: { id: number }) => item.id === id);
    if (itemIndex === -1) return;
    parsedItems[itemIndex] = { ...parsedItems[itemIndex], ...updatedData };
    localStorage.setItem('products', JSON.stringify(parsedItems));
}