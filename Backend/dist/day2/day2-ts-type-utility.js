"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orderStatusLabels = {
    pending: "Order is pending",
    completed: "Order completed successfully",
    canceled: "Order was canceled"
};
function handleApiResponse(response) {
    if (response.success) {
        console.log("Data: ", response.data);
    }
    else if (response.success === false) {
        console.error("Error: ", response.error.message);
    }
}
function getUser(id) {
    if (id === 1) {
        return {
            success: true,
            data: {
                id: 1,
                name: "John Doe",
                email: "test@email.com",
                isActive: true,
            },
        };
    }
    return {
        success: false,
        error: {
            code: 404,
            message: "User not found",
        },
    };
}
function getOrders() {
    const orders = [
        { orderId: 1, userId: 1, amount: 100, status: "pending" },
        { orderId: 2, userId: 1, amount: 200, status: "completed" },
    ];
    return {
        success: true,
        data: {
            items: orders,
            totalItems: 2,
            totalPages: 1,
            currentPage: 1,
        },
    };
}
function setLocation(latitude, second) {
    if (typeof second === "number") {
        return {
            latitude,
            longitude: second,
            address: "",
        };
    }
    else {
        return {
            latitude,
            longitude: 0,
            address: second,
        };
    }
}
function describeUser(user) {
    if ("role" in user) {
        return `Admin: ${user.role}`;
    }
    return `Customer points: ${user.loyaltyPoints}`;
}
function mapCreateDtoToUser(dto, generatedId) {
    return {
        id: generatedId,
        name: dto.name,
        email: dto.email,
        isActive: true,
    };
}
function mapUserToResponseDto(user) {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        isActive: user.isActive,
    };
}
async function fetchUserById(id) {
    if (id !== 1) {
        return {
            success: false,
            error: {
                code: 404,
                message: "User not found",
            },
        };
    }
    const user = {
        id: 1,
        name: "John doe",
        email: "test@email.com",
        isActive: true,
    };
    const dto = mapUserToResponseDto(user);
    return {
        success: true,
        data: dto,
    };
}
function getOrderStatusLabel(status) {
    return orderStatusLabels[status];
}
//# sourceMappingURL=day2-ts-type-utility.js.map