export const BASE_URL = 'https://tirangacab.com';

export const APIS = {
  AUTH: {
    LOGIN: BASE_URL + '/api/auth/login',
    SIGNUP: BASE_URL + '/api/auth/registration',
    UPDATE_PROFILE: BASE_URL + '/api/user/update_profile',
    UPDATE_PASSWORD: BASE_URL + '/api/user/password_update',
    UPDATE_PROFILE_IMAGE: BASE_URL + '/api/user/update_image',
    SEND_OTP: BASE_URL + '/api/Forgetpassword/verify_mobile_number',
    VERIFY_OTP: BASE_URL + '/api/Forgetpassword/verify_otp_number',
    FORGOT_PASSWORD: BASE_URL + '/api/Forgetpassword/update_password',
  },
  BOOKING: {
    CREATE: BASE_URL + '/api/booking/save',
    GETCAR: BASE_URL + '/api/user/showcarmaster',
    CONFIRM_BOOKING: BASE_URL + '/api/booking/confirm_booking',
    USER_BOOKING: BASE_URL + '/api/user/userbooking',
  },
  DRIVER_BOOKING: {
    NEW_BOOKING: BASE_URL + '/api/driver/newbookinglist',
    ACTIVE_BOOKING: BASE_URL + '/api/driver/activebookinglist',
    ACCEPT_BOOKING: BASE_URL + '/api/driver/accept_booking',
    REJECT_BOOKING: BASE_URL + '/api/driver/reject_booking',
  },
};
