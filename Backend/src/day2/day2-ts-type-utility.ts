interface User {
  readonly id: number;
  name: string;
  isActive: boolean;
  email: string;
}

interface Order {
  orderId: number;
  userId: number;
  amount: number;
  status: OrderStatus;
}

interface GeoLocation {
  latitude: number;
  longitude: number;
  address: string;
}

interface ApiError {
  code: number;
  message: string;
  details?: string;
}

interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
}

type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError };

type CreateUserDto = Omit<User, "id" | "isActive">;

type UpdateUserDto = { id: number } & Partial<Omit<User, "id">>;

type UserResponseDto = Pick<User, "id" | "name" | "email" | "isActive">;

type OrderStatus = 'pending' | 'completed' | 'canceled';

const orderStatusLabels: Record<OrderStatus, string> = {
    pending: "Order is pending",
    completed: "Order completed successfully",
    canceled: "Order was canceled"
}

function handleApiResponse<T>(response: ApiResponse<T>) {
  if (response.success) {
    console.log("Data: ", response.data);
  } else if (response.success === false) {
    console.error("Error: ", response.error.message);
  }
}

function getUser(id: number): ApiResponse<User> {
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

function getOrders(): ApiResponse<PaginatedResult<Order>> {
  const orders: Order[] = [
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

function setLocation(latitude: number, second: number | string): GeoLocation {
  if (typeof second === "number") {
    return {
      latitude,
      longitude: second,
      address: "",
    };
  } else {
    return {
      latitude,
      longitude: 0,
      address: second,
    };
  }
}

type Admin = { role: string };
type Customer = { loyaltyPoints: number };

function describeUser(user: Admin | Customer): string {
  if ("role" in user) {
    return `Admin: ${user.role}`;
  }
  return `Customer points: ${user.loyaltyPoints}`;
}

function mapCreateDtoToUser(dto: CreateUserDto, generatedId: number): User {
  return {
    id: generatedId,
    name: dto.name,
    email: dto.email,
    isActive: true,
  };
}

function mapUserToResponseDto(user: User): UserResponseDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    isActive: user.isActive,
  };
}

async function fetchUserById(
  id: number
): Promise<ApiResponse<UserResponseDto>> {
  if (id !== 1) {
    return {
      success: false,
      error: {
        code: 404,
        message: "User not found",
      },
    };
  }

  const user: User = {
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

function getOrderStatusLabel(status: OrderStatus): string {
    return orderStatusLabels[status];
}
