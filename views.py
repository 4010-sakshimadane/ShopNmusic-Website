import random
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Q
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt  # ⚡ important
from .serializers import RegisterSerializer, UserSerializer
from .models import Profile

# ================= Register =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"user": UserSerializer(user).data, "token": token.key}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ================= Login =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
    email_or_mobile = request.data.get("email")
    password = request.data.get("password")
    user = User.objects.filter(Q(email__iexact=email_or_mobile) | Q(profile__mobile=email_or_mobile)).first()
    if user and user.check_password(password):
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"user": UserSerializer(user).data, "token": token.key})
    return Response({"detail": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)


# ================= Logout =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def logout(request):
    Token.objects.filter(user=request.user).delete()
    return Response({"detail": "Logged out"})


# ================= Current User =================
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def me(request):
    return Response(UserSerializer(request.user).data)

# ================= Send OTP for Register =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def send_otp_register(request):
    email_or_mobile = request.data.get("email")
    otp = str(random.randint(100000, 999999))
    # For demo, save OTP to a temporary profile or something, but since no user yet, perhaps use a dict or save to session.
    # To keep simple, assume email, and save OTP in a global dict or something.
    # But for simplicity, return OTP in response.
    return Response({"otp": otp, "message": "OTP sent to your email/mobile"})

# ================= Verify OTP and Register =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def verify_otp_register(request):
    email = request.data.get("email")
    mobile = request.data.get("mobile", "")
    full_name = request.data.get("full_name", "")
    password = request.data.get("password")
    otp = request.data.get("otp")
    # For demo, assume OTP is correct if provided.
    if not otp:
        return Response({"detail": "OTP required"}, status=status.HTTP_400_BAD_REQUEST)
    # Create user
    first_name, last_name = "", ""
    if full_name:
        names = full_name.split(" ", 1)
        first_name = names[0]
        if len(names) > 1:
            last_name = names[1]
    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name,
    )
    Profile.objects.create(user=user, mobile=mobile)
    token, _ = Token.objects.get_or_create(user=user)
    return Response({"user": UserSerializer(user).data, "token": token.key}, status=status.HTTP_201_CREATED)

# ================= Send OTP for Forgot Password =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def send_otp_forgot(request):
    email_or_mobile = request.data.get("email")
    user = User.objects.filter(Q(email__iexact=email_or_mobile) | Q(profile__mobile=email_or_mobile)).first()
    if not user:
        return Response({"detail": "User not found"}, status=status.HTTP_400_BAD_REQUEST)
    otp = str(random.randint(100000, 999999))
    profile = user.profile
    profile.otp = otp
    profile.save()
    # In production, send OTP to email or mobile
    return Response({"message": "OTP sent to your email/mobile"})

# ================= Reset Password =================
@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
def reset_password(request):
    email_or_mobile = request.data.get("email")
    otp = request.data.get("otp")
    new_password = request.data.get("new_password")
    user = User.objects.filter(Q(email__iexact=email_or_mobile) | Q(profile__mobile=email_or_mobile)).first()
    if not user or user.profile.otp != otp:
        return Response({"detail": "Invalid OTP or user"}, status=status.HTTP_400_BAD_REQUEST)
    user.set_password(new_password)
    user.save()
    user.profile.otp = ""
    user.profile.save()
    return Response({"message": "Password reset successfully"})
