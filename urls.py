from django.urls import path
from .views import register, login, logout, me, send_otp_register, verify_otp_register, send_otp_forgot, reset_password

urlpatterns = [
    path("register/", register),
    path("login/", login),
    path("logout/", logout),
    path("me/", me),
    path("send-otp-register/", send_otp_register),
    path("verify-otp-register/", verify_otp_register),
    path("send-otp-forgot/", send_otp_forgot),
    path("reset-password/", reset_password),
]
