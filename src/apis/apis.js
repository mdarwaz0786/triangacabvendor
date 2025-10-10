export const BASE_URL = 'https://digitalnamo.com/azmal/2025/october/tirangacab';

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
    BOOKING_DETAIL: BASE_URL + '/api/driver/get_booking_detail',
  },
  DRIVER_BOOKING: {
    NEW_BOOKING: BASE_URL + '/api/driver/newbookinglist',
    ACTIVE_BOOKING: BASE_URL + '/api/driver/activebookinglist',
    ACCEPT_BOOKING: BASE_URL + '/api/driver/accept_booking',
    REJECT_BOOKING: BASE_URL + '/api/driver/reject_booking',
    VERIFY_BOOKING_SEND_OTP: BASE_URL + '/api/driver/send_verify_otp',
    VERIFY_BOOKING_VERIFY_OTP: BASE_URL + '/api/driver/verify_booking_otp',
    CANCEL_BOOKING_SEND_OTP: BASE_URL + '/api/driver/send_cancel_otp',
    CANCEL_BOOKING_VERIFY_OTP: BASE_URL + '/api/driver/verify_cancel_otp',
    COMPLETE_BOOKING_SEND_OTP: BASE_URL + '/api/driver/send_complete_otp',
    COMPLETE_BOOKING_VERIFY_OTP: BASE_URL + '/api/driver/verify_complete_otp',
    BOOKING_PAYMENT: BASE_URL + '/api/booking/payment',
  },
};
