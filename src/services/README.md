# DSF-Platform API Services

This directory contains the API service layer following the cartevo-frontend pattern, providing a clean and consistent way to interact with the backend APIs.

## Architecture Overview

### BaseMethods Class

The `BaseMethods` class provides centralized HTTP request handling with:

- JWT token management and automatic expiration checking
- Support for all HTTP methods (GET, POST, PUT, PATCH, DELETE)
- File upload support (`postFileRequest`, `putFileRequest`)
- Centralized authentication headers
- Automatic redirect on token expiration

### Service Classes

Each service class follows the static method pattern:

- Static methods for API calls
- Consistent error handling
- Proper parameter handling
- TypeScript support

## Available Services

### AuthService

Handles authentication-related operations:

```typescript
import { AuthService, useLogin } from "@/services";

// Static method approach (new pattern)
const login = async () => {
  const response = await AuthService.login({ email, password });
  const data = await response.json();
};

// React Query hooks (backward compatibility)
const { mutate: login } = useLogin();
```

### BusinessService

Manages business entities:

```typescript
import { BusinessService } from "@/services";

// Get businesses with pagination
const businesses = await BusinessService.getBusinesses({
  page: 1,
  limit: 10,
  search: "tech",
});

// Create new business
const newBusiness = await BusinessService.createBusiness({
  name: "Tech Corp",
  description: "Technology company",
});
```

### BalanceSheetService

Handles balance sheet operations:

```typescript
import { BalanceSheetService } from "@/services";

// Upload balance sheet file
const formData = new FormData();
formData.append("file", file);
const upload = await BalanceSheetService.uploadBalanceSheet(formData);

// Process balance sheet
const process = await BalanceSheetService.processBalanceSheet("sheet-id");
```

### DSFReportService

Manages DSF report generation:

```typescript
import { DSFReportService } from "@/services";

// Get reports with filtering
const reports = await DSFReportService.getDSFReports({
  businessId: "business-id",
  status: "completed",
});

// Start report processing
const start = await DSFReportService.startProcessing("report-id");

// Download report
const download = await DSFReportService.downloadReport("report-id");
```

### FileService

Handles file management:

```typescript
import { FileService } from "@/services";

// Upload file
const formData = new FormData();
formData.append("file", file);
const upload = await FileService.uploadFile(formData);

// Get files with pagination
const files = await FileService.getFiles({
  businessId: "business-id",
  fileType: "excel",
});
```

### UserService

Manages user operations:

```typescript
import { UserService } from "@/services";

// Get current user
const user = await UserService.getCurrentUser();

// Update user profile
const update = await UserService.updateCurrentUser({
  firstName: "John",
  lastName: "Doe",
});

// Change password
const changePassword = await UserService.changeUserPassword({
  currentPassword: "oldpass",
  newPassword: "newpass",
});
```

## Usage Patterns

### 1. Static Methods (Recommended)

```typescript
import { AuthService, BusinessService } from "@/services";

const handleLogin = async () => {
  try {
    const response = await AuthService.login({
      email: "user@example.com",
      password: "password",
    });

    if (response.ok) {
      const data = await response.json();
      // Handle success
    } else {
      const error = await response.json();
      // Handle error
    }
  } catch (error) {
    // Handle network error
  }
};
```

### 2. React Query Hooks (For Components)

```typescript
import { useLogin } from "@/services";

const LoginComponent = () => {
  const loginMutation = useLogin();

  const handleSubmit = (data) => {
    loginMutation.mutate(data, {
      onSuccess: (result) => {
        // Handle success
      },
      onError: (error) => {
        // Handle error
      },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button disabled={loginMutation.isPending}>
        {loginMutation.isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
};
```

### 3. Error Handling

```typescript
import { AuthService } from "@/services";

const handleApiCall = async () => {
  try {
    const response = await AuthService.login(credentials);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Request failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};
```

### 4. File Uploads

```typescript
import { FileService } from "@/services";

const handleFileUpload = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("businessId", "business-id");

  try {
    const response = await FileService.uploadFile(formData);

    if (response.ok) {
      const result = await response.json();
      return result;
    } else {
      throw new Error("Upload failed");
    }
  } catch (error) {
    console.error("Upload error:", error);
    throw error;
  }
};
```

## Benefits of This Pattern

1. **Consistency**: All services follow the same structure
2. **Type Safety**: Full TypeScript support
3. **Centralized Logic**: Authentication and error handling in one place
4. **Flexibility**: Support for both static methods and React Query
5. **Maintainability**: Easy to add new services or modify existing ones
6. **Testing**: Easy to mock and test API calls

## Migration Guide

### From RTK Query to Static Methods

```typescript
// Old way (RTK Query)
const { data, isLoading, error } = useGetBusinessesQuery(params);

// New way (Static Methods)
const [businesses, setBusinesses] = useState([]);
const [loading, setLoading] = useState(false);

useEffect(() => {
  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const response = await BusinessService.getBusinesses(params);
      const data = await response.json();
      setBusinesses(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchBusinesses();
}, [params]);
```

### Backward Compatibility

The existing RTK Query hooks are still available for gradual migration:

```typescript
// Still works - no breaking changes
import { useLoginMutation } from "@/services/apiSlice";
```

## Best Practices

1. **Always handle errors**: Check response.ok before parsing JSON
2. **Use TypeScript**: Define proper interfaces for request/response data
3. **Centralize imports**: Import from the index file
4. **Consistent naming**: Follow the ServiceName.methodName pattern
5. **Documentation**: Add JSDoc comments for complex methods

## File Structure

```
services/
├── baseMethods.ts      # Core HTTP utilities
├── urls.ts            # Centralized URL definitions
├── authService.ts     # Authentication service
├── businessService.ts # Business management
├── balanceSheetService.ts # Balance sheet operations
├── dsfReportService.ts # DSF report management
├── fileService.ts     # File management
├── userService.ts     # User management
├── index.ts          # Centralized exports
└── README.md         # This documentation
```
