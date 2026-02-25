function handleApiResponse(response) {
    if (response.success) {
        console.log('Data: ', response.data);
    }
    else if (response.success === false) {
        console.error('Error: ', response.error.message);
    }
}
function getUser(id) {
    if (id === 1) {
        return {
            success: true,
            data: {
                id: 1,
                name: 'John Doe',
                isActive: true
            }
        };
    }
    return {
        success: false,
        error: {
            code: 404,
            message: 'User not found'
        }
    };
}
function getOrders() {
    var orders = [
        { orderId: 1, userId: 1, amount: 100, status: 'pending' },
        { orderId: 2, userId: 1, amount: 200, status: 'completed' }
    ];
    return {
        success: true,
        data: {
            items: orders,
            totalItems: 2,
            totalPages: 1,
            currentPage: 1
        }
    };
}
function setLocation(latitude, second) {
    if (typeof second === 'number') {
        return {
            latitude: latitude,
            longitude: second,
            address: ''
        };
    }
    else {
        return {
            latitude: latitude,
            longitude: 0,
            address: second
        };
    }
}
function describeUser(user) {
    if ("role" in user) {
        return "Admin: ".concat(user.role);
    }
    return "Customer points: ".concat(user.loyaltyPoints);
}
