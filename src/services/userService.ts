import BaseMethods from "./baseMethods";
import { userManagementUrls } from "./urls";

export class UserService {
  static getCurrentUser = () =>
    BaseMethods.getRequest(userManagementUrls.CURRENT_USER, true);

  static updateCurrentUser = (userData: any) =>
    BaseMethods.putRequest(userManagementUrls.UPDATE_USER, userData, true);

  static getUsers = (params?: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
  }) => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.search) queryParams.search = params.search;
    if (params?.role) queryParams.role = params.role;
    return BaseMethods.getRequest(
      userManagementUrls.GET_USERS,
      true,
      queryParams
    );
  };

  static getUser = (id: string) =>
    BaseMethods.getRequest(userManagementUrls.GET_USER(id), true);

  static updateUser = (id: string, userData: any) =>
    BaseMethods.putRequest(
      userManagementUrls.UPDATE_USER_INFOS(id),
      userData,
      true
    );

  static blockUser = (id: string) =>
    BaseMethods.putRequest(userManagementUrls.BLOCK_USER(id), {}, true);

  static unblockUser = (id: string) =>
    BaseMethods.putRequest(userManagementUrls.UNBLOCK_USER(id), {}, true);

  static activateUser = (id: string) =>
    BaseMethods.putRequest(userManagementUrls.ACTIVATE_USER(id), {}, true);

  static updateUserPassword = (
    id: string,
    passwordData: { password: string }
  ) =>
    BaseMethods.putRequest(
      userManagementUrls.UPDATE_USER_PASSWORD(id),
      passwordData,
      true
    );

  static updateUserPhoto = (id: string, formData: FormData) =>
    BaseMethods.putFileRequest(
      userManagementUrls.UPDATE_USER_PHOTO(id),
      formData,
      true
    );

  static updateUserSelfie = (id: string, formData: FormData) =>
    BaseMethods.putFileRequest(
      userManagementUrls.UPDATE_USER_SELFIE(id),
      formData,
      true
    );

  static updateUserPaperImages = (id: string, formData: FormData) =>
    BaseMethods.putFileRequest(
      userManagementUrls.UPDATE_USER_PAPER_IMAGES(id),
      formData,
      true
    );

  static updateUserVerificationStatus = (
    id: string,
    statusData: { status: string }
  ) =>
    BaseMethods.putRequest(
      userManagementUrls.UPDATE_USER_VERIFICATION_STATUS(id),
      statusData,
      true
    );

  static getUserOrders = () =>
    BaseMethods.getRequest(userManagementUrls.GET_USER_ORDERS, true);

  static changeUserPassword = (passwordData: {
    currentPassword: string;
    newPassword: string;
  }) =>
    BaseMethods.postRequest(
      userManagementUrls.CHANGE_USER_PASSWORD,
      passwordData,
      true
    );

  static updateUserAddress = (id: string, addressData: any) =>
    BaseMethods.putRequest(
      userManagementUrls.UPDATE_USER_ADDRESS(id),
      addressData,
      true
    );

  static addUserAddress = (addressData: any) =>
    BaseMethods.postRequest(
      userManagementUrls.ADD_USER_ADDRESS,
      addressData,
      true
    );
}
